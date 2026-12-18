import { get, put } from '@vercel/blob';
import crypto from 'node:crypto';

export const STORE_BLOB_PATH = 'cham-store/config-v2.json';
export const ORDERS_BLOB_PATH = 'nienie-store/orders.json';
export const MEDIA_BLOB_PREFIX = 'nienie-media/';

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || 'nienie2026';
}

export function createAuthToken() {
  return crypto
    .createHmac('sha256', getAdminPassword())
    .update('nienie-admin-session-v1')
    .digest('hex');
}

function safeEqualText(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyPassword(input) {
  return safeEqualText(String(input ?? ''), getAdminPassword());
}

export function isAuthorized(request) {
  const headerToken = request.headers.get('x-admin-token');
  const authHeader = request.headers.get('authorization') || '';
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const token = (headerToken || bearerToken || '').trim();
  if (!token) return false;
  return safeEqualText(token, createAuthToken());
}

export async function readBlobJson(pathname) {
  try {
    const result = await get(pathname, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200) return null;
    const text = await new Response(result.stream).text();
    if (!text) return null;
    return JSON.parse(text);
  } catch (err) {
    if (err?.status === 404 || err?.code === 'blob_not_found' || /not found/i.test(err?.message || '')) {
      return null;
    }
    throw err;
  }
}

export async function writeBlobJson(pathname, data) {
  return put(pathname, JSON.stringify(data), {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json; charset=utf-8'
  });
}

export async function writeBlobBinary(pathname, buffer, contentType) {
  return put(pathname, buffer, {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: contentType || 'application/octet-stream'
  });
}

export async function readBlobStream(pathname) {
  try {
    const result = await get(pathname, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200) return null;
    return result;
  } catch (err) {
    if (err?.status === 404 || err?.code === 'blob_not_found' || /not found/i.test(err?.message || '')) {
      return null;
    }
    throw err;
  }
}
