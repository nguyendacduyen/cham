import { isAuthorized } from '../lib/server-store.js';
import { getNotificationConfig, sendNewOrderEmail } from '../lib/order-notify.js';

function getRequestOrigin(request) {
  try {
    return new URL(request.url).origin;
  } catch {
    return '';
  }
}

export async function GET(request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }
  const config = getNotificationConfig(getRequestOrigin(request));
  return Response.json({ ok: true, ...config });
}

export async function POST(request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }

  const origin = getRequestOrigin(request);
  const sampleOrder = {
    id: 'CH-TEST01',
    createdAt: new Date().toISOString(),
    status: 'new',
    customer: {
      name: 'Nguyễn Văn Minh (Đơn kiểm tra)',
      phone: '0901 234 567',
      address: '44 Trần Bình Trọng, P.5, Q.Bình Thạnh, TP.HCM',
      note: 'Đây là email kiểm tra cấu hình thông báo đơn hàng qua Resend.'
    },
    items: [
      {
        productId: 'kho-bo-tang',
        name: 'Khô Bò Tảng Nâu Thượng Hạng',
        weight: '500g',
        price: 380000,
        qty: 1
      },
      {
        productId: 'kho-ga-la-chanh',
        name: 'Khô Gà Lá Chanh Truyền Thống',
        weight: '250g',
        price: 120000,
        qty: 2
      }
    ],
    subtotal: 620000,
    discount: 62000,
    promoCode: 'CHAM10',
    shipping: 0,
    total: 558000,
    paymentMethod: 'COD'
  };

  const result = await sendNewOrderEmail(sampleOrder, { isTest: true, origin });
  if (result.sent) {
    return Response.json({ ok: true, ...result });
  }
  return Response.json({ ok: false, ...result }, { status: result.skipped ? 400 : 502 });
}
