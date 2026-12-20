import { metric } from '@vercel/functions';

const DEFAULT_FROM = 'Chạm — Đơn hàng mới <onboarding@resend.dev>';
const DEFAULT_SITE_URL = 'https://cham-food.vercel.app';
const RESEND_API_URL = 'https://api.resend.com/emails';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatVND(val) {
  return Number(val || 0).toLocaleString('vi-VN') + 'đ';
}

function formatVietnamTime(isoString) {
  try {
    const date = isoString ? new Date(isoString) : new Date();
    return new Intl.DateTimeFormat('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      dateStyle: 'short',
      timeStyle: 'medium'
    }).format(Number.isNaN(date.getTime()) ? new Date() : date);
  } catch {
    return new Date().toISOString();
  }
}

function getRawApiKey() {
  return String(process.env.RESEND_API_KEY || '').trim();
}

export function getNotificationConfig(origin = '') {
  const apiKey = getRawApiKey();
  const recipients = String(process.env.ORDER_NOTIFY_EMAIL || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const from = String(process.env.ORDER_FROM_EMAIL || '').trim() || DEFAULT_FROM;
  const rawSiteUrl = String(process.env.SITE_URL || origin || DEFAULT_SITE_URL).trim();
  const siteUrl = (rawSiteUrl || DEFAULT_SITE_URL).replace(/\/+$/, '');

  return {
    configured: Boolean(apiKey && recipients.length > 0),
    hasApiKey: Boolean(apiKey),
    hasRecipient: recipients.length > 0,
    recipients,
    from,
    siteUrl
  };
}

export function buildOrderEmail(order = {}, { isTest = false, siteUrl = DEFAULT_SITE_URL } = {}) {
  const cleanSiteUrl = String(siteUrl || DEFAULT_SITE_URL).replace(/\/+$/, '');
  const orderId = String(order.id || 'CH-000000');
  const customer = order.customer || {};
  const customerName = String(customer.name || 'Khách hàng');
  const customerPhone = String(customer.phone || '');
  const telHref = customerPhone.replace(/[^\d+]/g, '');
  const customerAddress = String(customer.address || '');
  const customerNote = String(customer.note || '').trim();
  const paymentMethod = order.paymentMethod === 'BANK'
    ? 'Chuyển khoản ngân hàng (QR)'
    : 'Thanh toán khi nhận hàng (COD)';
  const items = Array.isArray(order.items) ? order.items : [];
  const subtotal = Number(order.subtotal ?? order.total ?? 0);
  const discount = Number(order.discount || 0);
  const promoCode = String(order.promoCode || '').trim();
  const shipping = Number(order.shipping || 0);
  const total = Number(order.total || 0);
  const createdAtText = formatVietnamTime(order.createdAt);
  const adminUrl = `${cleanSiteUrl}/admin`;

  const subject = isTest
    ? '[TEST] Thông báo đơn hàng Chạm hoạt động bình thường'
    : `[ĐƠN MỚI #${orderId}] ${customerName} — ${formatVND(total)}`;

  const badgeText = isTest ? 'EMAIL KIỂM TRA' : 'ĐƠN HÀNG MỚI';
  const badgeBg = isTest ? '#D9942A' : '#B93122';
  const headingText = isTest
    ? 'Kết nối email Resend thành công!'
    : `Có đơn hàng mới #${escapeHtml(orderId)}`;
  const subHeadingText = isTest
    ? 'Đây là đơn hàng mẫu để kiểm tra. Từ giờ mỗi khi có khách đặt hàng trên web Chạm, hệ thống sẽ tự động gửi email giống mẫu này.'
    : `Vừa tiếp nhận lúc ${escapeHtml(createdAtText)} (giờ Việt Nam).`;

  const itemRowsHtml = items.map((it) => {
    const qty = Math.max(1, Number(it.qty || 1));
    const unitPrice = Number(it.price || 0);
    const lineTotal = unitPrice * qty;
    return `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE5DA;color:#1C1410;font-size:14px;">
          <strong>${escapeHtml(it.name || 'Sản phẩm')}</strong>
          ${it.weight ? `<div style="color:#7A6658;font-size:12px;margin-top:2px;">Phân loại: ${escapeHtml(it.weight)}</div>` : ''}
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE5DA;color:#1C1410;font-size:14px;text-align:center;white-space:nowrap;">×${qty}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE5DA;color:#1C1410;font-size:14px;text-align:right;white-space:nowrap;font-weight:600;">${escapeHtml(formatVND(lineTotal))}</td>
      </tr>
    `;
  }).join('');

  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#FBF7F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#1C1410;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FBF7F2;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #EAE0D5;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="background-color:#1C1410;padding:22px 24px;">
              <div style="display:inline-block;background-color:${badgeBg};color:#FFFFFF;font-size:11px;font-weight:700;letter-spacing:0.08em;padding:4px 10px;border-radius:999px;margin-bottom:10px;">
                ${escapeHtml(badgeText)}
              </div>
              <h1 style="margin:0;font-size:21px;line-height:1.3;color:#FBF7F2;font-weight:700;">
                ${headingText}
              </h1>
              <p style="margin:6px 0 0;font-size:13px;line-height:1.5;color:#DFD1C4;">
                ${subHeadingText}
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:22px 24px;">
              <h2 style="margin:0 0 12px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#B93122;">
                Thông tin khách hàng
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FBF7F2;border:1px solid #EFE5DA;border-radius:12px;padding:12px 16px;">
                <tr>
                  <td style="padding:5px 0;font-size:14px;color:#7A6658;width:130px;vertical-align:top;">Khách hàng</td>
                  <td style="padding:5px 0;font-size:14px;color:#1C1410;font-weight:600;">${escapeHtml(customerName)}</td>
                </tr>
                <tr>
                  <td style="padding:5px 0;font-size:14px;color:#7A6658;vertical-align:top;">Số điện thoại</td>
                  <td style="padding:5px 0;font-size:14px;font-weight:700;">
                    <a href="tel:${escapeHtml(telHref)}" style="color:#B93122;text-decoration:none;">${escapeHtml(customerPhone)}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:5px 0;font-size:14px;color:#7A6658;vertical-align:top;">Địa chỉ giao</td>
                  <td style="padding:5px 0;font-size:14px;color:#1C1410;">${escapeHtml(customerAddress)}</td>
                </tr>
                <tr>
                  <td style="padding:5px 0;font-size:14px;color:#7A6658;vertical-align:top;">Thanh toán</td>
                  <td style="padding:5px 0;font-size:14px;color:#1C1410;font-weight:600;">${escapeHtml(paymentMethod)}</td>
                </tr>
                ${customerNote ? `
                <tr>
                  <td style="padding:5px 0;font-size:14px;color:#7A6658;vertical-align:top;">Ghi chú</td>
                  <td style="padding:5px 0;font-size:14px;color:#1C1410;font-style:italic;">${escapeHtml(customerNote)}</td>
                </tr>
                ` : ''}
              </table>

              <h2 style="margin:22px 0 10px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#B93122;">
                Chi tiết sản phẩm
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                <thead>
                  <tr>
                    <th align="left" style="padding:8px;border-bottom:2px solid #1C1410;font-size:12px;color:#7A6658;text-transform:uppercase;">Sản phẩm</th>
                    <th align="center" style="padding:8px;border-bottom:2px solid #1C1410;font-size:12px;color:#7A6658;text-transform:uppercase;">SL</th>
                    <th align="right" style="padding:8px;border-bottom:2px solid #1C1410;font-size:12px;color:#7A6658;text-transform:uppercase;">Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemRowsHtml}
                </tbody>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:14px;">
                <tr>
                  <td style="padding:4px 8px;font-size:14px;color:#7A6658;">Tạm tính</td>
                  <td align="right" style="padding:4px 8px;font-size:14px;color:#1C1410;">${escapeHtml(formatVND(subtotal))}</td>
                </tr>
                ${discount > 0 ? `
                <tr>
                  <td style="padding:4px 8px;font-size:14px;color:#7A6658;">Giảm giá${promoCode ? ` (${escapeHtml(promoCode)})` : ''}</td>
                  <td align="right" style="padding:4px 8px;font-size:14px;color:#15803D;font-weight:600;">-${escapeHtml(formatVND(discount))}</td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding:4px 8px;font-size:14px;color:#7A6658;">Phí vận chuyển</td>
                  <td align="right" style="padding:4px 8px;font-size:14px;color:#1C1410;">${shipping === 0 ? 'Miễn phí' : escapeHtml(formatVND(shipping))}</td>
                </tr>
                <tr>
                  <td style="padding:12px 8px 4px;font-size:16px;font-weight:700;color:#1C1410;border-top:2px solid #EAE0D5;">Tổng thanh toán</td>
                  <td align="right" style="padding:12px 8px 4px;font-size:20px;font-weight:800;color:#B93122;border-top:2px solid #EAE0D5;">${escapeHtml(formatVND(total))}</td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;">
                <tr>
                  <td align="center">
                    ${telHref ? `<a href="tel:${escapeHtml(telHref)}" style="display:inline-block;background-color:#B93122;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:700;padding:12px 20px;border-radius:999px;margin:4px 6px;">Gọi khách ngay</a>` : ''}
                    <a href="${escapeHtml(adminUrl)}" style="display:inline-block;background-color:#1C1410;color:#FBF7F2;text-decoration:none;font-size:14px;font-weight:700;padding:12px 20px;border-radius:999px;margin:4px 6px;">Mở trang quản trị đơn hàng</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="background-color:#F6EFE6;padding:14px 24px;text-align:center;font-size:12px;color:#7A6658;">
              Email tự động từ cửa hàng <strong>Chạm — Food &amp; Gifting</strong> &bull;
              <a href="${escapeHtml(cleanSiteUrl)}" style="color:#B93122;text-decoration:none;">${escapeHtml(cleanSiteUrl)}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const itemsText = items.map((it) => {
    const qty = Math.max(1, Number(it.qty || 1));
    const lineTotal = Number(it.price || 0) * qty;
    const weight = it.weight ? ` (${it.weight})` : '';
    return `- ${it.name || 'Sản phẩm'}${weight} x${qty}: ${formatVND(lineTotal)}`;
  }).join('\n');

  const textLines = [
    isTest ? '[EMAIL KIỂM TRA] Thông báo đơn hàng Chạm hoạt động bình thường' : `ĐƠN HÀNG MỚI #${orderId}`,
    `Thời gian: ${createdAtText} (giờ Việt Nam)`,
    '',
    'THÔNG TIN KHÁCH HÀNG:',
    `- Họ tên: ${customerName}`,
    `- Số điện thoại: ${customerPhone}`,
    `- Địa chỉ: ${customerAddress}`,
    `- Thanh toán: ${paymentMethod}`,
    ...(customerNote ? [`- Ghi chú: ${customerNote}`] : []),
    '',
    'CHI TIẾT SẢN PHẨM:',
    itemsText,
    '',
    `Tạm tính: ${formatVND(subtotal)}`,
    ...(discount > 0 ? [`Giảm giá${promoCode ? ` (${promoCode})` : ''}: -${formatVND(discount)}`] : []),
    `Phí vận chuyển: ${shipping === 0 ? 'Miễn phí' : formatVND(shipping)}`,
    `TỔNG THANH TOÁN: ${formatVND(total)}`,
    '',
    `Mở trang quản trị đơn hàng: ${adminUrl}`
  ];

  return { subject, html, text: textLines.join('\n') };
}

export async function sendNewOrderEmail(order, { isTest = false, origin = '' } = {}) {
  const mode = isTest ? 'test' : 'order';
  const config = getNotificationConfig(origin);
  if (!config.configured) {
    metric('orders.notify_email', 1, { outcome: 'skipped', mode });
    return {
      sent: false,
      skipped: true,
      error: !config.hasApiKey
        ? 'Chưa cấu hình biến môi trường RESEND_API_KEY trên Vercel.'
        : 'Chưa cấu hình biến môi trường ORDER_NOTIFY_EMAIL trên Vercel.'
    };
  }

  const apiKey = getRawApiKey();
  const { subject, html, text } = buildOrderEmail(order, { isTest, siteUrl: config.siteUrl });
  const startedAt = performance.now();

  try {
    const res = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: config.from,
        to: config.recipients,
        subject,
        html,
        text
      }),
      signal: AbortSignal.timeout(8000)
    });

    const durationMs = Math.round(performance.now() - startedAt);
    const payload = await res.json().catch(() => null);

    if (!res.ok) {
      console.error('Resend order email failed:', res.status, payload);
      metric('orders.notify_email', 1, { outcome: 'error', mode });
      metric('orders.notify_email_duration_ms', durationMs, { outcome: 'error' });

      const rawMessage = String(payload?.message || payload?.error || `HTTP ${res.status}`);
      let error = `Gửi email thất bại (HTTP ${res.status}).`;
      if (/only send testing emails to your own email address/i.test(rawMessage)) {
        error =
          'Với địa chỉ mặc định onboarding@resend.dev, biến ORDER_NOTIFY_EMAIL phải trùng với email anh dùng đăng ký tài khoản Resend (hoặc hãy xác minh tên miền riêng trên Resend rồi đặt ORDER_FROM_EMAIL).';
      }

      return { sent: false, error, detail: rawMessage };
    }

    metric('orders.notify_email', 1, { outcome: 'success', mode });
    metric('orders.notify_email_duration_ms', durationMs, { outcome: 'success' });
    return {
      sent: true,
      id: payload?.id || null,
      recipients: config.recipients
    };
  } catch (err) {
    const durationMs = Math.round(performance.now() - startedAt);
    console.error('Resend order email exception:', err);
    metric('orders.notify_email', 1, { outcome: 'error', mode });
    metric('orders.notify_email_duration_ms', durationMs, { outcome: 'error' });
    return {
      sent: false,
      error: 'Không kết nối được tới dịch vụ email Resend (hết thời gian chờ hoặc lỗi mạng).',
      detail: String(err?.message || err)
    };
  }
}
