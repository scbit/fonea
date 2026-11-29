import { NextResponse } from 'next/server';
import { db, userFromRequest } from '@/lib/server';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  const user = await userFromRequest(request);
  if (!user) return NextResponse.json({ error: 'Necesitás una sesión activa.' }, { status: 401 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 }); }
  const { goal, confidence } = body as { goal?: unknown; confidence?: unknown };
  if (!['travel','work','daily','exam'].includes(String(goal)) || !['starting','understand','speak'].includes(String(confidence))) return NextResponse.json({ error: 'Elegí tu objetivo y tu nivel de confianza.' }, { status: 400 });
  const profile = { goal, confidence, updatedAt: Date.now() };
  await db().doc(`profiles/${user.uid}`).set(profile, { merge: true });
  return NextResponse.json(profile);
}
