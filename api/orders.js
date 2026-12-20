import { metric, waitUntil } from '@vercel/functions';
import { isAuthorized, ORDERS_BLOB_PATH, readBlobJson, writeBlobJson } from '../lib/server-store.js';
import { sendNewOrderEmail } from '../lib/order-notify.js';

const VALID_STATUSES = new Set(['new', 'confirmed', 'shipping', 'completed', 'cancelled']);

async function getOrdersList() {
  const list = await readBlobJson(ORDERS_BLOB_PATH);
  return Array.isArray(list) ? list : [];
}

export async function GET(request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }
  try {
    const orders = await getOrdersList();
    return Response.json({ ok: true, orders });
  } catch (err) {
    console.error('Orders GET error:', err);
    return Response.json({ ok: false, error: 'Không tải được danh sách đơn hàng.' }, { status: 500 });
  }
}

export async function POST(request) {
  const startedAt = performance.now();
  try {
    const body = await request.json();
    const customer = body?.customer || {};
    const items = Array.isArray(body?.items) ? body.items : [];
    const total = Number(body?.total || 0);

    if (!customer.name || !customer.phone || !customer.address || items.length === 0) {
      metric('orders.created', 1, { outcome: 'invalid', payment_method: 'unknown' });
      return Response.json({ ok: false, error: 'Thiếu thông tin khách hàng hoặc giỏ hàng trống.' }, { status: 400 });
    }

    const paymentMethod = body?.paymentMethod === 'BANK' ? 'BANK' : 'COD';
    const order = {
      id: 'CH-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      status: 'new',
      adminNote: '',
      customer: {
        name: String(customer.name).trim(),
        phone: String(customer.phone).trim(),
        address: String(customer.address).trim(),
        note: String(customer.note || '').trim()
      },
      items: items.map((it) => ({
        productId: String(it.productId || ''),
        name: String(it.name || ''),
        weight: String(it.weight || ''),
        price: Number(it.price || 0),
        qty: Math.max(1, Number(it.qty || 1))
      })),
      subtotal: Number(body?.subtotal || total),
      discount: Number(body?.discount || 0),
      promoCode: String(body?.promoCode || '').trim(),
      shipping: Number(body?.shipping || 0),
      total,
      paymentMethod
    };

    const orders = await getOrdersList();
    orders.unshift(order);
    await writeBlobJson(ORDERS_BLOB_PATH, orders);

    let origin = '';
    try {
      origin = new URL(request.url).origin;
    } catch {
      origin = '';
    }
    waitUntil(
      sendNewOrderEmail(order, { origin }).catch((err) => {
        console.error('Order email notification error:', err);
      })
    );

    metric('orders.created', 1, {
      outcome: 'success',
      payment_method: paymentMethod,
      duration_ms: Math.round(performance.now() - startedAt)
    });
    return Response.json({ ok: true, order }, { status: 201 });
  } catch (err) {
    console.error('Orders POST error:', err);
    metric('orders.created', 1, { outcome: 'error', payment_method: 'unknown' });
    return Response.json({ ok: false, error: 'Không tạo được đơn hàng.' }, { status: 500 });
  }
}

export async function PATCH(request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const id = String(body?.id || '').trim();
    if (!id) {
      return Response.json({ ok: false, error: 'Thiếu mã đơn hàng.' }, { status: 400 });
    }

    const orders = await getOrdersList();
    const idx = orders.findIndex((o) => o.id === id);
    if (idx === -1) {
      return Response.json({ ok: false, error: 'Không tìm thấy đơn hàng.' }, { status: 404 });
    }

    if (typeof body.status === 'string') {
      if (!VALID_STATUSES.has(body.status)) {
        return Response.json({ ok: false, error: 'Trạng thái đơn hàng không hợp lệ.' }, { status: 400 });
      }
      orders[idx].status = body.status;
    }

    if (typeof body.adminNote === 'string') {
      orders[idx].adminNote = body.adminNote.trim();
    }

    orders[idx].updatedAt = new Date().toISOString();
    await writeBlobJson(ORDERS_BLOB_PATH, orders);
    metric('orders.updated', 1, { outcome: 'success' });
    return Response.json({ ok: true, order: orders[idx] });
  } catch (err) {
    console.error('Orders PATCH error:', err);
    metric('orders.updated', 1, { outcome: 'error' });
    return Response.json({ ok: false, error: 'Không cập nhật được đơn hàng.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }
  try {
    const id = (new URL(request.url).searchParams.get('id') || '').trim();
    if (!id) {
      return Response.json({ ok: false, error: 'Thiếu mã đơn hàng.' }, { status: 400 });
    }

    const orders = await getOrdersList();
    const nextOrders = orders.filter((o) => o.id !== id);
    if (nextOrders.length === orders.length) {
      return Response.json({ ok: false, error: 'Không tìm thấy đơn hàng.' }, { status: 404 });
    }

    await writeBlobJson(ORDERS_BLOB_PATH, nextOrders);
    metric('orders.deleted', 1, { outcome: 'success' });
    return Response.json({ ok: true, id });
  } catch (err) {
    console.error('Orders DELETE error:', err);
    metric('orders.deleted', 1, { outcome: 'error' });
    return Response.json({ ok: false, error: 'Không xóa được đơn hàng.' }, { status: 500 });
  }
}
