import { metric } from '@vercel/functions';
import { createAuthToken, isAuthorized, verifyPassword } from '../lib/server-store.js';

export async function GET(request) {
  return Response.json({ authenticated: isAuthorized(request) });
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!verifyPassword(body?.password)) {
      metric('admin.auth', 1, { outcome: 'denied' });
      return Response.json({ ok: false, error: 'Mật khẩu quản trị chưa đúng.' }, { status: 401 });
    }
    metric('admin.auth', 1, { outcome: 'success' });
    return Response.json({ ok: true, token: createAuthToken() });
  } catch (err) {
    console.error('Auth error:', err);
    metric('admin.auth', 1, { outcome: 'error' });
    return Response.json({ ok: false, error: 'Dữ liệu đăng nhập không hợp lệ.' }, { status: 400 });
  }
}