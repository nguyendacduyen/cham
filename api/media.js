import { metric } from '@vercel/functions';
import { MEDIA_BLOB_PREFIX, readBlobStream } from '../lib/server-store.js';

const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;

export async function GET(request) {
  try {
    const file = new URL(request.url).searchParams.get('file') || '';
    if (!file || !SAFE_FILENAME_RE.test(file) || file.includes('..')) {
      return new Response('Bad Request', { status: 400 });
    }

    const result = await readBlobStream(MEDIA_BLOB_PREFIX + file);
    if (!result || !result.stream) {
      metric('media.served', 1, { outcome: 'not_found' });
      return new Response('Not Found', { status: 404 });
    }

    metric('media.served', 1, { outcome: 'success' });
    return new Response(result.stream, {
      status: 200,
      headers: {
        'Content-Type': result.blob?.contentType || 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  } catch (err) {
    console.error('Media GET error:', err);
    metric('media.served', 1, { outcome: 'error' });
    return new Response('Internal Server Error', { status: 500 });
  }
}