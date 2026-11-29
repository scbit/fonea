import { NextResponse } from 'next/server';
import { courseData, createDemoSession, demoCookie, db, isPremium, userFromRequest } from '@/lib/server';
export const runtime = 'nodejs';
export async function GET(request: Request) {
  try {
    const { lessons, exercises } = await courseData();
    let user = await userFromRequest(request);
    let newDemoToken: string | null = null;
    if (!user) { newDemoToken = await createDemoSession(); user = await userFromRequest(new Request(request.url, { headers: { cookie: `fonea_demo=${newDemoToken}` } })); }
    const premium = user ? (user.demo ? user.demoPremium : await isPremium(user.uid)) : false;
    const [history, profile] = user ? await Promise.all([
      db().collection('attempts').where('userId', '==', user.uid).select('exerciseId','correct').get(),
      db().doc(`profiles/${user.uid}`).get(),
    ]) : [null, null];
    const completed = [...new Set(history?.docs.filter(doc => doc.get('correct')).map(doc => doc.get('exerciseId') as string) || [])];
    const mistakes = history?.docs.filter(doc => !doc.get('correct')).reduce<Record<string,number>>((acc,doc) => { const id = doc.get('exerciseId') as string; acc[id] = (acc[id] || 0) + 1; return acc; }, {}) || {};
    const month = new Date().toISOString().slice(0, 7);
    const tutorUsed = user && premium ? (await db().doc(`tutorUsage/${user.uid}-${month}`).get()).get('count') || 0 : 0;
    const response = NextResponse.json({ user: user ? { name: user.name || user.email || 'Estudiante' } : null, premium, demo: !!user?.demo, profile: profile?.data() || null, mistakes, lessons,
      exercises: exercises.filter(e => premium || lessons.find(l => l.id === e.lessonId)?.tier === 'free').map(({ answer, ...e }) => ({ ...e, masked: e.english.replace(new RegExp(answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), answer.split(' ').map(() => '____').join(' ')) })),
      completed, tutor: { includedMonthly: 30, used: tutorUsed, available: premium && !!process.env.OPENAI_API_KEY } });
    if (newDemoToken) response.cookies.set(demoCookie.name, newDemoToken, demoCookie);
    return response;
  } catch (error) { console.error('Course failed', error); return NextResponse.json({ error: 'No se pudo cargar el curso. Revisá la configuración de Firestore.' }, { status: 500 }); }
}
