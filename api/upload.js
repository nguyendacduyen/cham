import crypto from 'node:crypto';
import { metric } from '@vercel/functions';
import { isAuthorized, MEDIA_BLOB_PREFIX, writeBlobBinary } from '../lib/server-store.js';

const ALLOWED_TYPES = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif'
};

const MAX_BYTES = 4 * 1024 * 1024;

function detectImageTypeFromBytes(buf) {
  if (!buf || buf.byteLength < 12) return '';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) {
    return 'image/webp';
  }
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) return 'image/gif';
  return '';
}

export async function POST(request) {
  const startedAt = performance.now();
  if (!isAuthorized(request)) {
    metric('media.uploaded', 1, { outcome: 'unauthorized' });
    return Response.json({ ok: false, error: 'Phiên đăng nhập quản trị đã hết hạn.' }, { status: 401 });
  }

  try {
    const reqContentType = (request.headers.get('content-type') || '').toLowerCase();
    let buffer = null;
    let rawType = '';

    if (reqContentType.includes('multipart/form-data')) {
      const form = await request.formData();
      const file = form.get('file');
      if (!file || typeof file.arrayBuffer !== 'function') {
        metric('media.uploaded', 1, { outcome: 'invalid' });
        return Response.json({ ok: false, error: 'Không tìm thấy tệp ảnh tải lên.' }, { status: 400 });
      }
      rawType = String(file.type || '').toLowerCase();
      buffer = Buffer.from(await file.arrayBuffer());
    } else if (reqContentType.includes('application/json')) {
      const body = await request.json();
      const dataUrl = String(body?.dataUrl || '');
      const match = dataUrl.match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
      if (!match) {
        metric('media.uploaded', 1, { outcome: 'invalid' });
        return Response.json({ ok: false, error: 'Định dạng ảnh không hợp lệ.' }, { status: 400 });
      }
      rawType = match[1].toLowerCase();
      buffer = Buffer.from(match[2], 'base64');
    } else {
      rawType = reqContentType.split(';')[0].trim();
      buffer = Buffer.from(await request.arrayBuffer());
    }

    if (!buffer || buffer.byteLength === 0) {
      metric('media.uploaded', 1, { outcome: 'empty' });
      return Response.json({ ok: false, error: 'Tệp ảnh rỗng.' }, { status: 400 });
    }

    if (buffer.byteLength > MAX_BYTES) {
      metric('media.uploaded', 1, { outcome: 'too_large' });
      return Response.json({ ok: false, error: 'Ảnh vượt quá giới hạn 4 MB.' }, { status: 413 });
    }

    const detectedType = detectImageTypeFromBytes(buffer);
    const contentType = ALLOWED_TYPES[detectedType] ? detectedType : (ALLOWED_TYPES[rawType] ? rawType : '');
    const ext = ALLOWED_TYPES[contentType];
    if (!ext) {
      metric('media.uploaded', 1, { outcome: 'unsupported_type' });
      return Response.json({ ok: false, error: 'Chỉ hỗ trợ ảnh JPG, PNG, WebP, GIF hoặc AVIF.' }, { status: 415 });
    }

    const filename = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
    await writeBlobBinary(MEDIA_BLOB_PREFIX + filename, buffer, contentType);

    metric('media.uploaded', 1, { outcome: 'success', duration_ms: Math.round(performance.now() - startedAt) });
    return Response.json({
      ok: true,
      filename,
      url: `/media/${filename}`,
      size: buffer.byteLength,
      contentType
    });
  } catch (err) {
    console.error('Upload POST error:', err);
    metric('media.uploaded', 1, { outcome: 'error' });
    return Response.json({ ok: false, error: 'Không tải được ảnh lên máy chủ.' }, { status: 500 });
  }
}
