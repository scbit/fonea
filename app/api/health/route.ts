import { NextResponse } from 'next/server';
import { db } from '@/lib/server';
import { mediaBucket } from '@/lib/storage';
export const runtime = 'nodejs';
export async function GET() {
  const [database, bucket] = await Promise.allSettled([
    db().doc('courseMeta/v3').get().then(x => x.exists),
    mediaBucket().exists().then(([exists]) => exists),
  ]);
  const result = { firestore: database.status === 'fulfilled' && database.value, bucket: bucket.status === 'fulfilled' && bucket.value };
  return NextResponse.json(result, { status: result.firestore && result.bucket ? 200 : 503 });
}
