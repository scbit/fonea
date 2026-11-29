import { NextResponse } from 'next/server';
import { db, userFromRequest } from '@/lib/server';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  const user = await userFromRequest(request);
  if (!user?.demo) return NextResponse.json({ error: 'El modo de prueba usa una sesión demo.' }, { status: 403 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 }); }
  const premium = (body as { premium?: unknown })?.premium;
  if (typeof premium !== 'boolean') return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  await db().doc(`demoSessions/${user.uid.slice(5)}`).update({ premium });
  return NextResponse.json({ premium, demo: true });
}
