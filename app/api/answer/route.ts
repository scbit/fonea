import { NextResponse } from 'next/server';
import { db, isPremium, normalize, userFromRequest } from '@/lib/server';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  const user = await userFromRequest(request);
  if (!user) return NextResponse.json({ error: 'Ingresá para guardar tu progreso.' }, { status: 401 });
  let payload: unknown;
  try { payload = await request.json(); } catch { return NextResponse.json({ error: 'Respuesta inválida.' }, { status: 400 }); }
  const { id, answer } = (payload && typeof payload === 'object' ? payload : {}) as { id?: unknown; answer?: unknown };
  if (typeof id !== 'string' || !/^[a-z0-9-]{2,70}$/.test(id) || typeof answer !== 'string' || answer.length > 200) return NextResponse.json({ error: 'Respuesta inválida.' }, { status: 400 });
  const database = db();
  const snapshot = await database.doc(`exercises/${id}`).get();
  if (!snapshot.exists) return NextResponse.json({ error: 'Ejercicio inexistente.' }, { status: 404 });
  const exercise = snapshot.data()!;
  const lesson = (await database.doc(`lessons/${exercise.lessonId}`).get()).data();
  if (lesson?.tier === 'premium' && !(user.demo ? user.demoPremium : await isPremium(user.uid))) return NextResponse.json({ error: 'Esta lección requiere Premium.' }, { status: 403 });
  const correct = normalize(answer) === normalize(exercise.answer);
  await database.collection('attempts').add({ userId: user.uid, exerciseId: id, submitted: answer, correct, createdAt: Date.now() });
  return NextResponse.json({ correct, answer: exercise.answer, ipa: exercise.ipa, phonetic: exercise.phonetic, hint: exercise.hint });
}
