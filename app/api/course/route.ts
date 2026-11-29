import { NextResponse } from 'next/server';
import { courseData, db, isPremium, userFromRequest } from '@/lib/server';
export const runtime = 'nodejs';
export async function GET(request: Request) {
  try {
    const { lessons, exercises } = await courseData();
    const user = await userFromRequest(request);
    const premium = user ? await isPremium(user.uid) : false;
    const history = user ? await db().collection('attempts').where('userId', '==', user.uid).select('exerciseId','correct').get() : null;
    const completed = [...new Set(history?.docs.filter(doc => doc.get('correct')).map(doc => doc.get('exerciseId') as string) || [])];
    return NextResponse.json({ user: user ? { name: user.name || user.email || 'Estudiante' } : null, premium, lessons,
      exercises: exercises.filter(e => premium || lessons.find(l => l.id === e.lessonId)?.tier === 'free').map(({ answer, ...e }) => ({ ...e, masked: e.english.replace(new RegExp(answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), answer.split(' ').map(() => '____').join(' ')) })),
      completed, tutor: { includedMonthly: 30, used: 0, available: false } });
  } catch (error) { console.error('Course failed', error); return NextResponse.json({ error: 'No se pudo cargar el curso. Revisá la configuración de Firestore.' }, { status: 500 }); }
}
