import { Firestore, FieldValue } from '@google-cloud/firestore';
import { initializeApp, getApps, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { modules, normalize } from './content';

export type Lesson = { id: string; level: string; title: string; subtitle: string; tier: 'free' | 'premium'; sort: number; count: number };
export type Exercise = { id: string; lessonId: string; sort: number; stage: number; prompt: string; english: string; spanish: string; ipa: string; phonetic: string; answer: string; hint: string; options: string[] };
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
  if (!token) return null;
  try { return await auth().verifyIdToken(token, true); } catch { return null; }
}
export async function seedCourse() {
  if (seeding) return seeding;
  seeding = (async () => {
    const database = db();
    const marker = database.doc('courseMeta/v1');
    if ((await marker.get()).exists) return;
    const batch = database.batch();
    modules.forEach(([id, level, title, subtitle, tier, items], sort) => {
      batch.set(database.doc(`lessons/${id}`), { id, level, title, subtitle, tier, sort, count: items.length });
      items.forEach(([key, prompt, english, spanish, ipa, phonetic, answer, hint, options], exerciseSort) => {
        batch.set(database.doc(`exercises/${id}-${key}`), { id: `${id}-${key}`, lessonId: id, sort: exerciseSort, stage: options.length ? 1 : answer.includes(' ') ? 3 : 2, prompt, english, spanish, ipa, phonetic, answer, hint, options });
      });
    });
    batch.set(marker, { version: 1, seededAt: FieldValue.serverTimestamp() });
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
