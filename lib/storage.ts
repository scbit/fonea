import { Storage } from '@google-cloud/storage';
let storage: Storage | null = null;
export function mediaBucket() {
  if (!storage) storage = new Storage({ projectId: process.env.GOOGLE_CLOUD_PROJECT });
  return storage.bucket(process.env.FONEA_BUCKET || 'fonea-bucket');
}
