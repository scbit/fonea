import { Firestore, FieldValue } from '@google-cloud/firestore';
import { initializeApp, getApps, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { randomBytes, createHash } from 'node:crypto';
import { modules, normalize } from './content';
import { wordCards, type WordCard } from './lexicon';

export type Lesson = { id: string; level: string; title: string; subtitle: string; tier: 'free' | 'premium'; sort: number; count: number };
export type Exercise = { id: string; lessonId: string; sort: number; stage: number; prompt: string; english: string; spanish: string; ipa: string; phonetic: string; answer: string; hint: string; options: string[]; vocabulary?: WordCard[] };
let firestore: Firestore | undefined;
let seeding: Promise<void> | undefined;
export function db() {
  if (!firestore) firestore = new Firestore({ projectId: process.env.GOOGLE_CLOUD_PROJECT, databaseId: process.env.FIRESTORE_DATABASE_ID || 'fonea' });
  return firestore;
}
function auth() {
  if (!getApps().length) initializeApp({ credential: applicationDefault(), projectId: process.env.GOOGLE_CLOUD_PROJECT });
  return getAuth();
}
export async function userFromRequest(request: Request) {
  const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/)?.[1];
  if (token) try { const verified = await auth().verifyIdToken(token, true); return { uid: verified.uid, email: verified.email, name: verified.name, demo: false, demoPremium: false }; } catch { /* Try the demo session. */ }
  const cookie = request.headers.get('cookie')?.match(/(?:^|;\s*)fonea_demo=([a-f0-9]{64})(?:;|$)/)?.[1];
  if (!cookie) return null;
  const hash = createHash('sha256').update(cookie).digest('hex');
  const session = (await db().doc(`demoSessions/${hash}`).get()).data();
  if (!session || session.expiresAt < Date.now()) return null;
  return { uid: `demo-${hash}`, name: 'Estudiante demo', email: undefined, demo: true, demoPremium: !!session.premium };
}
export async function createDemoSession() {
  const token = randomBytes(32).toString('hex');
  const hash = createHash('sha256').update(token).digest('hex');
  await db().doc(`demoSessions/${hash}`).set({ premium: false, expiresAt: Date.now() + 30 * 86400_000, createdAt: Date.now() });
  return token;
}
export const demoCookie = { name: 'fonea_demo', httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/', maxAge: 30 * 86400 };
export async function seedCourse() {
  if (seeding) return seeding;
  seeding = (async () => {
    const database = db();
    const marker = database.doc('courseMeta/v3');
    if ((await marker.get()).exists) return;
    const batch = database.batch();
    modules.forEach(([id, level, title, subtitle, tier, items], sort) => {
      batch.set(database.doc(`lessons/${id}`), { id, level, title, subtitle, tier, sort, count: items.length });
      items.forEach(([key, prompt, english, spanish, ipa, phonetic, answer, hint, options], exerciseSort) => {
        batch.set(database.doc(`exercises/${id}-${key}`), { id: `${id}-${key}`, lessonId: id, sort: exerciseSort, stage: options.length ? 1 : answer.includes(' ') ? 3 : 2, prompt, english, spanish, ipa, phonetic, answer, hint, options, vocabulary: wordCards(english) });
      });
    });
    batch.delete(database.doc('lessons/c2-persuasión'));
    for (const key of ['compelling', 'ultimately', 'what-it-comes-down-to']) batch.delete(database.doc(`exercises/c2-persuasión-${key}`));
    batch.set(marker, { version: 3, seededAt: FieldValue.serverTimestamp() });
    await batch.commit();
  })();
  try { await seeding; } catch (e) { seeding = undefined; throw e; }
}
export async function courseData() {
  await seedCourse();
  const database = db();
  const [l, e] = await Promise.all([database.collection('lessons').get(), database.collection('exercises').get()]);
  return { lessons: l.docs.map(d => d.data() as Lesson).sort((a,b) => a.sort - b.sort), exercises: e.docs.map(d => d.data() as Exercise).sort((a,b) => a.sort - b.sort) };
}
export async function isPremium(uid: string) {
  const sub = (await db().doc(`subscriptions/${uid}`).get()).data();
  return sub?.status === 'active' && (!sub.periodEnd || sub.periodEnd.toMillis() > Date.now());
}
export { normalize };
