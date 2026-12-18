import { metric } from '@vercel/functions';
import { isAuthorized, readBlobJson, STORE_BLOB_PATH, writeBlobJson } from '../lib/server-store.js';

export async function GET() {
  try {
    const data = await readBlobJson(STORE_BLOB_PATH);
    metric('store.read', 1, { outcome: data ? 'success' : 'uninitialized' });
    if (!data || !Array.isArray(data.products)) {
      return Response.json({ initialized: false, data: null });
    }
    return Response.json({ initialized: true, data });
  } catch (err) {
    console.error('Store GET error:', err);
    metric('store.read', 1, { outcome: 'error' });
    return Response.json({ initialized: false, data: null, error: 'Không đọc được cấu hình cửa hàng.' }, { status: 500 });
  }
}

export async function PUT(request) {
  const startedAt = performance.now();
  if (!isAuthorized(request)) {
    metric('store.updated', 1, { outcome: 'unauthorized' });
    return Response.json({ ok: false, error: 'Phiên đăng nhập quản trị đã hết hạn.' }, { status: 401 });
  }

  try {
    const payload = await request.json();
    if (!payload || !Array.isArray(payload.products) || payload.products.length === 0) {
      metric('store.updated', 1, { outcome: 'invalid' });
      return Response.json({ ok: false, error: 'Dữ liệu sản phẩm không hợp lệ.' }, { status: 400 });
    }

    const updatedAt = new Date().toISOString();
    const toSave = { ...payload, updatedAt };
    await writeBlobJson(STORE_BLOB_PATH, toSave);
    metric('store.updated', 1, { outcome: 'success', duration_ms: Math.round(performance.now() - startedAt) });
    return Response.json({ ok: true, updatedAt, data: toSave });
  } catch (err) {
    console.error('Store PUT error:', err);
    metric('store.updated', 1, { outcome: 'error' });
    return Response.json({ ok: false, error: 'Không lưu được cấu hình cửa hàng.' }, { status: 500 });
  }
}
