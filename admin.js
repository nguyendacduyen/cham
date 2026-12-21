(() => {
  'use strict';

  const TOKEN_KEY = 'nienie_admin_token_v1';
  const LOCAL_ORDERS_KEY = 'nienie_artist_orders_local_v1';
  const STATUS_LABELS = {
    new: { text: 'Đơn mới', cls: 'st-new' },
    confirmed: { text: 'Đã xác nhận', cls: 'st-confirmed' },
    shipping: { text: 'Đang giao', cls: 'st-shipping' },
    completed: { text: 'Hoàn thành', cls: 'st-completed' },
    cancelled: { text: 'Đã hủy', cls: 'st-cancelled' }
  };
  const CAT_LABELS = { 'kho-bo': 'Khô Bò', 'kho-ga': 'Khô Gà', 'kho-heo': 'Khô Heo', combo: 'Combo Quà Tặng', 'gio-qua-tet': 'Giỏ Quà Tết' };
  const DEFAULT_MENU = {
    kicker: 'Thực đơn tinh tuyển',
    title: 'Tuyệt phẩm Khô Bò & Khô Gà Thủ Công',
    subtitle: 'Chọn trọng lượng phù hợp cho nhu cầu nhâm nhi, đãi tiệc hoặc biếu tặng. Mua càng nhiều, ưu đãi càng sâu.'
  };
  const MAX_STORY_IMAGES = 8;
  const MAX_PRODUCT_IMAGES = 8;
  const VIETQR_BANKS = {
    MB: 'MB Bank',
    VCB: 'Vietcombank',
    TCB: 'Techcombank',
    ACB: 'ACB',
    BIDV: 'BIDV',
    ICB: 'VietinBank',
    VPB: 'VPBank',
    TPB: 'TPBank',
    STB: 'Sacombank',
    VIB: 'VIB',
    SHB: 'SHB',
    OCB: 'OCB',
    HDB: 'HDBank',
    MSB: 'MSB',
    VBA: 'Agribank',
    EIB: 'Eximbank',
    LPB: 'LPBank',
    SEAB: 'SeABank',
    CAKE: 'CAKE by VPBank',
    TIMO: 'Timo'
  };
  const TAB_TITLES = {
    dashboard: 'Tổng quan',
    products: 'Sản phẩm & Giá',
    orders: 'Quản lý Đơn hàng',
    'cart-promo': 'Giỏ hàng & Khuyến mãi',
    content: 'Nội dung & Bài viết',
    'reviews-settings': 'Đánh giá & Cài đặt'
  };

  const state = {
    token: '',
    storeData: null,
    orders: [],
    dirty: false,
    activeTab: 'dashboard',
    orderStatusFilter: 'all',
    editingProductId: null,
    editingProductImages: [],
    editingReviewId: null,
    notifyStatus: null
  };

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatVND(val) {
    return Number(val || 0).toLocaleString('vi-VN') + 'đ';
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'sp-' + Date.now();
  }

  function toast(msg) {
    const wrap = $('adminToastContainer');
    wrap.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = '✦ ' + msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function setDirty(isDirty) {
    state.dirty = isDirty;
    const dot = $('unsavedDot');
    if (dot) dot.classList.toggle('hidden', !isDirty);
    const statusEl = $('saveStatus');
    if (isDirty) {
      statusEl.textContent = 'Có thay đổi chưa xuất bản lên web';
      statusEl.classList.add('dirty');
    } else {
      statusEl.textContent = 'Đã đồng bộ dữ liệu đám mây';
      statusEl.classList.remove('dirty');
    }
  }

  async function apiFetch(url, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (state.token) headers['x-admin-token'] = state.token;
    return fetch(url, { ...options, headers, cache: 'no-store' });
  }

  // Auth
  async function checkExistingSession() {
    try {
      state.token = localStorage.getItem(TOKEN_KEY) || '';
    } catch {
      state.token = '';
    }
    if (!state.token) return false;
    try {
      const res = await apiFetch('/api/auth');
      if (res.ok) {
        const json = await res.json();
        return Boolean(json.authenticated);
      }
    } catch {
      return false;
    }
    return false;
  }

  async function enterAdmin() {
    $('loginGate').classList.add('hidden');
    $('adminShell').classList.remove('hidden');
    await loadAllData();
  }

  function logout() {
    state.token = '';
    try { localStorage.removeItem(TOKEN_KEY); } catch {}
    $('adminShell').classList.add('hidden');
    $('loginGate').classList.remove('hidden');
    $('adminPasswordInput').value = '';
  }

  // Load Store + Orders
  async function loadAllData() {
    try {
      const [storeRes, ordersRes] = await Promise.all([
        apiFetch('/api/store'),
        apiFetch('/api/orders')
      ]);

      let loadedStore = null;
      if (storeRes.ok) {
        const storeJson = await storeRes.json();
        if (storeJson.initialized && storeJson.data) loadedStore = storeJson.data;
      }
      if (!loadedStore) {
        const fallbackRes = await fetch('/products-data.json', { cache: 'no-store' });
        if (fallbackRes.ok) loadedStore = await fallbackRes.json();
      }
      state.storeData = loadedStore;

      if (ordersRes.ok) {
        const ordersJson = await ordersRes.json();
        state.orders = Array.isArray(ordersJson.orders) ? ordersJson.orders : [];
      } else {
        state.orders = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
      }

      setDirty(false);
      renderAllTabs();
      loadNotifyStatus();
    } catch (err) {
      console.error(err);
      toast('Không tải được dữ liệu từ máy chủ');
    }
  }

  async function saveStoreToCloud() {
    collectFormTabsIntoState();
    const btn = $('savePublishBtn');
    const label = $('savePublishLabel');
    btn.disabled = true;
    if (label) label.textContent = 'Đang lưu...';
    try {
      const res = await apiFetch('/api/store', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.storeData)
      });
      if (res.status === 401) {
        toast('Phiên đăng nhập hết hạn, vui lòng đăng nhập lại');
        logout();
        return;
      }
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Lỗi lưu dữ liệu (HTTP ' + res.status + ')');
      }
      setDirty(false);
      toast('Đã lưu & xuất bản thay đổi lên trang bán hàng!');
      renderDashboard();
    } catch (err) {
      console.error('Save error:', err);
      toast(err?.message || 'Lỗi lưu dữ liệu lên máy chủ');
    } finally {
      btn.disabled = false;
      if (label) label.textContent = 'Lưu & Xuất bản lên web';
    }
  }

  // Render All
  function renderAllTabs() {
    if (!state.storeData) return;
    renderDashboard();
    renderProductsTab();
    renderOrdersTab();
    renderCartPromoTab();
    renderContentTab();
    renderReviewsSettingsTab();
  }

  function renderDashboard() {
    const orders = state.orders || [];
    const products = state.storeData.products || [];
    const reviews = state.storeData.reviews || [];
    const validOrders = orders.filter((o) => o.status !== 'cancelled');
    const revenue = validOrders.reduce((s, o) => s + Number(o.total || 0), 0);
    const newCount = orders.filter((o) => o.status === 'new').length;
    const avgRating = reviews.length
      ? (reviews.reduce((s, r) => s + Number(r.rating || 5), 0) / reviews.length).toFixed(1)
      : '4.9';

    const pill = $('newOrdersBadge');
    pill.textContent = newCount;
    pill.classList.toggle('hidden', newCount === 0);

    $('kpiGrid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Doanh thu (không tính hủy)</div>
        <div class="kpi-value">${formatVND(revenue)}</div>
        <div class="kpi-sub">${validOrders.length} đơn hợp lệ</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Đơn hàng mới chờ xử lý</div>
        <div class="kpi-value">${newCount}</div>
        <div class="kpi-sub">Tổng ${orders.length} đơn đã ghi nhận</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Sản phẩm đang bán</div>
        <div class="kpi-value">${products.filter((p) => p.inStock !== false).length}/${products.length}</div>
        <div class="kpi-sub">Khô bò, khô gà, khô heo &amp; quà tặng</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Đánh giá khách hàng</div>
        <div class="kpi-value">${avgRating}★</div>
        <div class="kpi-sub">${reviews.length} đánh giá hiển thị</div>
      </div>
    `;

    const recent = orders.slice(0, 5);
    $('recentOrdersWrap').innerHTML = recent.length
      ? `
        <table class="simple-table">
          <thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Tổng tiền</th><th>Trạng thái</th></tr></thead>
          <tbody>
            ${recent.map((o) => {
              const st = STATUS_LABELS[o.status] || STATUS_LABELS.new;
              return `
                <tr>
                  <td><strong>${esc(o.id)}</strong></td>
                  <td>${esc(o.customer?.name)} (${esc(o.customer?.phone)})</td>
                  <td><strong>${formatVND(o.total)}</strong></td>
                  <td><span class="status-badge ${st.cls}">${st.text}</span></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `
      : '<p class="card-sub" style="margin-bottom:0;">Chưa có đơn hàng nào. Đơn khách đặt từ trang chủ sẽ xuất hiện tại đây.</p>';
  }

  function renderProductsTab() {
    const q = $('productSearchInput').value.trim().toLowerCase();
    const cat = $('productCategoryFilter').value;
    const catOrder = { 'kho-bo': 1, 'kho-ga': 2, 'kho-heo': 3, combo: 4, 'gio-qua-tet': 5 };
    const list = (state.storeData.products || [])
      .filter((p) => {
        const matchCat = cat === 'all' || p.category === cat;
        const matchQ = !q || p.name.toLowerCase().includes(q);
        return matchCat && matchQ;
      })
      .sort((a, b) => (catOrder[a.category] ?? 99) - (catOrder[b.category] ?? 99));

    $('adminProductsGrid').innerHTML = list.map((p) => {
      const inStock = p.inStock !== false;
      const imgCount = getProductImages(p).length;
      const variantsHtml = (p.variants || [])
        .map((v) => `<span class="variant-chip">${esc(v.weight)}: <strong>${formatVND(v.price)}</strong></span>`)
        .join('');
      return `
        <article class="admin-prod-card">
          <div class="admin-prod-top">
            <img src="${esc(p.image)}" alt="${esc(p.name)}" class="admin-prod-img" />
            <div class="admin-prod-info">
              <span class="badge-chip">${esc(CAT_LABELS[p.category] || p.category)}</span>
              ${imgCount > 1 ? `<span class="prod-img-count-pill">📷 ${imgCount} ảnh</span>` : ''}
              ${inStock ? '' : '<span class="badge-chip off">Tạm hết hàng</span>'}
              <h4>${esc(p.name)}</h4>
              <div class="variant-summary">${variantsHtml}</div>
            </div>
          </div>
          <div class="admin-prod-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-prod-edit="${esc(p.id)}">Sửa món &amp; giá</button>
            <button type="button" class="btn btn-secondary btn-sm" data-prod-copy-link="${esc(p.id)}" title="Sao chép link chia sẻ riêng món này">Copy link</button>
            <button type="button" class="btn btn-danger-outline btn-sm" data-prod-del="${esc(p.id)}">Xóa</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderOrdersTab() {
    const q = $('orderSearchInput').value.trim().toLowerCase();
    const list = (state.orders || []).filter((o) => {
      const matchSt = state.orderStatusFilter === 'all' || o.status === state.orderStatusFilter;
      const hay = `${o.id} ${o.customer?.name || ''} ${o.customer?.phone || ''}`.toLowerCase();
      return matchSt && (!q || hay.includes(q));
    });

    $('ordersList').innerHTML = list.length
      ? list.map((o) => {
          const st = STATUS_LABELS[o.status] || STATUS_LABELS.new;
          const dateStr = o.createdAt ? new Date(o.createdAt).toLocaleString('vi-VN') : '';
          const itemsHtml = (o.items || [])
            .map((it) => `<div>${esc(it.name)} (${esc(it.weight)}) &times; ${it.qty} — <strong>${formatVND(it.price * it.qty)}</strong></div>`)
            .join('');
          return `
            <article class="order-card" data-order-id="${esc(o.id)}">
              <div class="order-head">
                <div>
                  <span class="order-id">${esc(o.id)}</span>
                  <span class="order-date">${esc(dateStr)}</span>
                </div>
                <div>
                  <span class="status-badge ${st.cls}">${st.text}</span>
                  <strong style="margin-left:10px;color:var(--chili);">${formatVND(o.total)}</strong>
                </div>
              </div>
              <div class="order-body">
                <div>
                  <p><strong>Khách:</strong> ${esc(o.customer?.name)} &bull; <a href="tel:${esc(o.customer?.phone)}">${esc(o.customer?.phone)}</a></p>
                  <p><strong>Địa chỉ:</strong> ${esc(o.customer?.address)}</p>
                  <p><strong>Thanh toán:</strong> ${o.paymentMethod === 'BANK' ? 'Chuyển khoản QR' : 'COD'}${o.promoCode ? ` &bull; Mã: ${esc(o.promoCode)} (-${formatVND(o.discount)})` : ''}</p>
                  ${o.customer?.note ? `<p><strong>Ghi chú khách:</strong> ${esc(o.customer.note)}</p>` : ''}
                </div>
                <div class="order-items-mini">${itemsHtml}</div>
              </div>
              <div class="order-foot">
                <div class="order-controls">
                  <select class="input select-sm" data-order-status="${esc(o.id)}">
                    <option value="new" ${o.status === 'new' ? 'selected' : ''}>Đơn mới</option>
                    <option value="confirmed" ${o.status === 'confirmed' ? 'selected' : ''}>Đã xác nhận</option>
                    <option value="shipping" ${o.status === 'shipping' ? 'selected' : ''}>Đang giao</option>
                    <option value="completed" ${o.status === 'completed' ? 'selected' : ''}>Hoàn thành</option>
                    <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Đã hủy</option>
                  </select>
                  <input type="text" class="input" data-order-note="${esc(o.id)}" value="${esc(o.adminNote || '')}" placeholder="Ghi chú nội bộ shop..." />
                  <button type="button" class="btn btn-secondary btn-sm" data-order-save-note="${esc(o.id)}">Lưu ghi chú</button>
                </div>
                <button type="button" class="btn btn-danger-outline btn-sm" data-order-del="${esc(o.id)}">Xóa đơn</button>
              </div>
            </article>
          `;
        }).join('')
      : '<div class="card"><p class="card-sub" style="margin:0;">Không có đơn hàng phù hợp bộ lọc.</p></div>';
  }

  function populateComboVariantOptions(prodId, selectedIdx = 0) {
    const prod = (state.storeData.products || []).find((p) => p.id === prodId);
    const sel = $('cfgFeaturedVariant');
    const variants = prod?.variants || [];
    sel.innerHTML = variants.map((v, i) => `<option value="${i}" ${i === Number(selectedIdx) ? 'selected' : ''}>${esc(v.weight)} — ${formatVND(v.price)}</option>`).join('');
  }

  function renderCartPromoTab() {
    const s = state.storeData.settings || {};
    $('cfgFreeship').value = s.freeshipThreshold ?? 300000;
    $('cfgShipFee').value = s.shippingFee ?? 30000;
    $('cfgPromoCode').value = s.promoCode || 'CHAM10';
    $('cfgPromoPercent').value = s.promoDiscountPercent ?? 10;
    $('cfgAnnBadge').value = s.announcementBadge || 'Ưu đãi hôm nay';

    const prods = state.storeData.products || [];
    const featuredId = s.featuredComboId || prods[0]?.id || '';
    $('cfgFeaturedCombo').innerHTML = prods
      .map((p) => `<option value="${esc(p.id)}" ${p.id === featuredId ? 'selected' : ''}>${esc(p.name)}</option>`)
      .join('');
    populateComboVariantOptions(featuredId, s.featuredComboVariantIdx ?? 1);
    $('cfgComboHighlights').value = (s.comboHighlights || []).join('\n');
  }

  function renderContentTab() {
    const hero = state.storeData.hero || {};
    $('heroEyebrowInput').value = hero.eyebrow || '';
    const heroImg = hero.image || state.storeData.heroImage || '';
    $('heroImageInput').value = heroImg;
    setUploaderPreview($('heroImagePreview'), heroImg);
    $('heroImageUploadStatus').textContent = '';
    $('heroImageUploadStatus').className = 'upload-status';
    $('heroImageUrlDetails').open = false;
    $('heroTitleInput').value = hero.titleHtml || '';
    $('heroDescInput').value = hero.desc || '';

    const menu = state.storeData.menu || {};
    $('menuKickerInput').value = menu.kicker ?? DEFAULT_MENU.kicker;
    $('menuTitleInput').value = menu.title ?? DEFAULT_MENU.title;
    $('menuSubtitleInput').value = menu.subtitle ?? DEFAULT_MENU.subtitle;

    const story = state.storeData.story || {};
    $('storyTitleInput').value = story.title || '';
    ensureStoryImages();
    renderStoryImagesEditor();
    $('storyImagesUploadStatus').textContent = '';
    $('storyImagesUploadStatus').className = 'upload-status';
    $('storyImageUrlDetails').open = false;
    if ($('storyImageUrlAddInput')) $('storyImageUrlAddInput').value = '';
    $('storyLeadInput').value = story.lead || '';
    $('storyQuoteInput').value = story.quote || '';
    $('storyQuoteAuthorInput').value = story.quoteAuthor || '';

    $('storyStepsEditor').innerHTML = (story.steps || []).map((st, idx) => `
      <div class="sub-box">
        <strong>Bước ${esc(st.num || '0' + (idx + 1))}</strong>
        <input type="text" class="input" data-step-title="${idx}" value="${esc(st.title)}" placeholder="Tiêu đề bước" />
        <textarea class="input" rows="2" data-step-desc="${idx}" placeholder="Mô tả bước">${esc(st.desc)}</textarea>
      </div>
    `).join('');

    renderFaqEditor();
  }

  function renderFaqEditor() {
    const faq = state.storeData.faq || [];
    $('faqEditorList').innerHTML = faq.map((item, idx) => `
      <div class="sub-box">
        <div class="card-head" style="margin-bottom:4px;">
          <strong>Câu hỏi #${idx + 1}</strong>
          <button type="button" class="btn btn-danger-outline btn-sm" data-faq-del="${idx}">Xóa</button>
        </div>
        <input type="text" class="input" data-faq-q="${idx}" value="${esc(item.q)}" placeholder="Câu hỏi" />
        <textarea class="input" rows="2" data-faq-a="${idx}" placeholder="Câu trả lời">${esc(item.a)}</textarea>
      </div>
    `).join('');
  }

  function renderReviewsSettingsTab() {
    const reviews = state.storeData.reviews || [];
    $('reviewsAdminList').innerHTML = reviews.map((r) => `
      <div class="review-admin-card">
        <div style="flex:1;min-width:220px;">
          <strong>${esc(r.author)}</strong> <span style="color:var(--honey);">${'★'.repeat(r.rating || 5)}</span>
          <div style="font-size:0.8rem;color:var(--muted);">${esc(r.location)} &bull; ${esc(r.date)} &bull; ${esc(r.product)}</div>
          <p style="font-size:0.88rem;margin-top:6px;">“${esc(r.comment)}”</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" data-rev-edit="${esc(r.id)}">Sửa</button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-rev-del="${esc(r.id)}">Xóa</button>
        </div>
      </div>
    `).join('');

    const s = state.storeData.settings || {};
    $('setBrandName').value = s.brandName || 'Chạm';
    $('setTagline').value = s.tagline || 'Khô Bò & Khô Gà Thủ Công';
    $('setHotlineDisplay').value = s.hotlineDisplay || '0325 331 020';
    $('setZalo').value = s.zalo || '';
    $('setEmail').value = s.email || 'hello@chamfood.vn';
    $('setAddress').value = s.address || '';
    $('setHours').value = s.hours || '';

    const bank = s.bank || {};
    if ($('setBankId')) $('setBankId').value = bank.bankId || '';
    if ($('setBankAccountNo')) $('setBankAccountNo').value = bank.accountNo || '';
    if ($('setBankAccountName')) $('setBankAccountName').value = bank.accountName || '';
    if ($('setBankNote')) $('setBankNote').value = bank.note || '';
    renderAdminVietQrPreview();

    renderNotifyStatus();
  }

  function stripDiacriticsUpper(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[^A-Za-z0-9 ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
  }

  function buildVietQrUrl({ bankId, accountNo, accountName, amount, addInfo }) {
    const cleanBank = encodeURIComponent(String(bankId || '').trim().toUpperCase());
    const cleanAcc = encodeURIComponent(String(accountNo || '').replace(/\s+/g, ''));
    if (!cleanBank || !cleanAcc) return '';
    const params = new URLSearchParams();
    if (amount && Number(amount) > 0) params.set('amount', String(Math.round(Number(amount))));
    if (addInfo) params.set('addInfo', stripDiacriticsUpper(addInfo).slice(0, 50));
    if (accountName) params.set('accountName', stripDiacriticsUpper(accountName).slice(0, 50));
    const qs = params.toString();
    return `https://img.vietqr.io/image/${cleanBank}-${cleanAcc}-compact2.png${qs ? `?${qs}` : ''}`;
  }

  function renderAdminVietQrPreview() {
    const box = $('adminVietQrPreview');
    if (!box) return;
    const bankId = ($('setBankId')?.value || '').trim().toUpperCase();
    const accountNo = ($('setBankAccountNo')?.value || '').replace(/\s+/g, '');
    const accountName = ($('setBankAccountName')?.value || '').trim();
    if (!bankId || !accountNo) {
      box.className = 'vietqr-preview-box';
      box.innerHTML = '<p class="vietqr-preview-caption">Chọn ngân hàng &amp; nhập số tài khoản để xem trước mã VietQR mẫu (100.000đ).</p>';
      return;
    }
    const url = buildVietQrUrl({
      bankId,
      accountNo,
      accountName,
      amount: 100000,
      addInfo: 'CHAM TEST01'
    });
    box.className = 'vietqr-preview-box has-qr';
    box.innerHTML = `
      <img src="${esc(url)}" alt="Xem trước mã VietQR mẫu" loading="lazy" />
      <p class="vietqr-preview-caption">Mã VietQR mẫu <strong>100.000đ</strong> • Nội dung: <code>CHAM TEST01</code></p>
    `;
  }

  async function loadNotifyStatus(showToast = false) {
    try {
      const res = await apiFetch('/api/notify');
      if (res.status === 401) return;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.notifyStatus = await res.json();
      renderNotifyStatus();
      if (showToast) {
        const providerLabel = state.notifyStatus.provider === 'smtp' ? 'Gmail SMTP' : 'Resend';
        toast(state.notifyStatus.configured ? `Đã kích hoạt thông báo qua ${providerLabel}` : 'Chưa cấu hình đầy đủ biến môi trường Email');
      }
    } catch (err) {
      console.error('Load notify status error:', err);
      state.notifyStatus = { configured: false, provider: 'none', hasSmtpUser: false, hasSmtpPass: false, hasApiKey: false, hasRecipient: false, recipients: [], from: '', loadError: true };
      renderNotifyStatus();
      if (showToast) toast('Không kiểm tra được trạng thái email thông báo');
    }
  }

  function renderNotifyStatus() {
    const badge = $('notifyStatusBadge');
    const summary = $('notifyConfigSummary');
    const testBtn = $('sendTestEmailBtn');
    const guide = $('notifySetupGuide');
    if (!badge || !summary || !testBtn) return;

    const info = state.notifyStatus;
    if (!info) {
      badge.textContent = 'Đang kiểm tra...';
      badge.className = 'notify-badge pending';
      summary.innerHTML = '';
      testBtn.disabled = true;
      return;
    }

    if (info.loadError) {
      badge.textContent = 'Lỗi kiểm tra';
      badge.className = 'notify-badge pending';
      summary.innerHTML = '<div class="notify-meta-item"><span class="notify-meta-label">Trạng thái</span><span class="notify-meta-value missing">Không đọc được /api/notify</span></div>';
      testBtn.disabled = true;
      return;
    }

    const configured = Boolean(info.configured);
    const provider = info.provider || (info.hasApiKey ? 'resend' : 'none');
    const badgeLabel = configured
      ? (provider === 'smtp' ? 'Đã kết nối Gmail SMTP' : 'Đã kết nối Resend')
      : 'Chưa cấu hình';
    badge.textContent = badgeLabel;
    badge.className = `notify-badge ${configured ? 'ok' : 'pending'}`;
    testBtn.disabled = !configured;
    if (guide) guide.classList.toggle('is-configured', configured);

    const recipientsText = Array.isArray(info.recipients) && info.recipients.length
      ? info.recipients.join(', ')
      : 'Chưa thiết lập';

    const senderVal = info.hasSmtpUser
      ? `${info.smtpUser} (${info.hasSmtpPass ? 'đủ mật khẩu ứng dụng' : 'thiếu SMTP_PASS'})`
      : (info.hasApiKey ? 'Dùng Resend API' : 'Chưa thêm SMTP_USER / SMTP_PASS');

    summary.innerHTML = `
      <div class="notify-meta-item">
        <span class="notify-meta-label">GMAIL SMTP (SMTP_USER / SMTP_PASS)</span>
        <span class="notify-meta-value ${info.hasSmtpUser && info.hasSmtpPass ? 'ok' : 'missing'}">${esc(senderVal)}</span>
      </div>
      <div class="notify-meta-item">
        <span class="notify-meta-label">ORDER_NOTIFY_EMAIL (Nhận đơn)</span>
        <span class="notify-meta-value ${info.hasRecipient ? 'ok' : 'missing'}">${esc(recipientsText)}</span>
      </div>
      <div class="notify-meta-item">
        <span class="notify-meta-label">RESEND_API_KEY (Tùy chọn)</span>
        <span class="notify-meta-value ${info.hasApiKey ? 'ok' : ''}">${info.hasApiKey ? '✓ Đã cấu hình' : 'Chưa dùng'}</span>
      </div>
    `;
  }

  function collectFormTabsIntoState() {
    if (!state.storeData) return;
    const s = (state.storeData.settings = state.storeData.settings || {});
    s.freeshipThreshold = Math.max(0, Number($('cfgFreeship').value || 0));
    s.shippingFee = Math.max(0, Number($('cfgShipFee').value || 0));
    s.promoCode = $('cfgPromoCode').value.trim().toUpperCase() || 'CHAM10';
    s.promoDiscountPercent = Math.max(0, Math.min(90, Number($('cfgPromoPercent').value || 0)));
    s.announcementBadge = $('cfgAnnBadge').value.trim() || 'Ưu đãi hôm nay';
    s.featuredComboId = $('cfgFeaturedCombo').value;
    s.featuredComboVariantIdx = Number($('cfgFeaturedVariant').value || 0);
    s.comboHighlights = $('cfgComboHighlights').value.split('\n').map((l) => l.trim()).filter(Boolean);

    s.brandName = $('setBrandName').value.trim() || 'Chạm';
    s.tagline = $('setTagline').value.trim() || 'Khô Bò & Khô Gà Thủ Công';
    state.storeData.tagline = s.tagline;
    s.hotlineDisplay = $('setHotlineDisplay').value.trim() || '0325 331 020';
    s.hotlineTel = s.hotlineDisplay.replace(/\s+/g, '');
    s.zalo = $('setZalo').value.trim();
    s.email = $('setEmail').value.trim();
    s.address = $('setAddress').value.trim();
    s.hours = $('setHours').value.trim();

    const bankId = ($('setBankId')?.value || '').trim().toUpperCase();
    const accountNo = ($('setBankAccountNo')?.value || '').replace(/\s+/g, '');
    const accountName = ($('setBankAccountName')?.value || '').trim();
    const bankNote = ($('setBankNote')?.value || '').trim();
    s.bank = {
      bankId,
      bankName: VIETQR_BANKS[bankId] || bankId,
      accountNo,
      accountName,
      note: bankNote
    };

    const hero = (state.storeData.hero = state.storeData.hero || {});
    hero.eyebrow = $('heroEyebrowInput').value.trim();
    hero.image = $('heroImageInput').value.trim();
    state.storeData.heroImage = hero.image;
    hero.titleHtml = $('heroTitleInput').value.trim();
    hero.desc = $('heroDescInput').value.trim();

    state.storeData.menu = {
      kicker: $('menuKickerInput').value.trim(),
      title: $('menuTitleInput').value.trim() || DEFAULT_MENU.title,
      subtitle: $('menuSubtitleInput').value.trim()
    };

    const story = (state.storeData.story = state.storeData.story || {});
    story.title = $('storyTitleInput').value.trim();
    story.images = ensureStoryImages();
    syncStoryImageFields();
    story.lead = $('storyLeadInput').value.trim();
    story.quote = $('storyQuoteInput').value.trim();
    story.quoteAuthor = $('storyQuoteAuthorInput').value.trim();
    if (Array.isArray(story.steps)) {
      story.steps.forEach((st, idx) => {
        const t = document.querySelector(`[data-step-title="${idx}"]`);
        const d = document.querySelector(`[data-step-desc="${idx}"]`);
        if (t) st.title = t.value.trim();
        if (d) st.desc = d.value.trim();
      });
    }

    if (Array.isArray(state.storeData.faq)) {
      state.storeData.faq.forEach((f, idx) => {
        const qEl = document.querySelector(`[data-faq-q="${idx}"]`);
        const aEl = document.querySelector(`[data-faq-a="${idx}"]`);
        if (qEl) f.q = qEl.value.trim();
        if (aEl) f.a = aEl.value.trim();
      });
    }
  }

  const MAX_UPLOAD_BYTES = 3.8 * 1024 * 1024;
  const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif|avif|heic|heif)$/i;
  const STANDARD_WEB_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

  function setUploaderPreview(previewEl, url) {
    if (!previewEl) return;
    const box = previewEl.closest('.uploader-preview-box');
    const cleanUrl = String(url || '').trim();
    if (!cleanUrl) {
      previewEl.removeAttribute('src');
      if (box) box.classList.add('is-empty');
      return;
    }
    if (box) box.classList.remove('is-empty');
    previewEl.src = cleanUrl;
  }

  function loadImageSource(file) {
    return new Promise((resolve, reject) => {
      const loadViaDataUrl = () => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => resolve({ source: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height, cleanup: () => {} });
          img.onerror = () => reject(new Error('decode-failed'));
          img.src = String(reader.result || '');
        };
        reader.onerror = () => reject(new Error('read-failed'));
        reader.readAsDataURL(file);
      };

      if (typeof createImageBitmap === 'function') {
        createImageBitmap(file)
          .then((bitmap) => resolve({ source: bitmap, width: bitmap.width, height: bitmap.height, cleanup: () => bitmap.close() }))
          .catch(() => {
            try {
              const objUrl = URL.createObjectURL(file);
              const img = new Image();
              img.onload = () => resolve({ source: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height, cleanup: () => URL.revokeObjectURL(objUrl) });
              img.onerror = () => {
                URL.revokeObjectURL(objUrl);
                loadViaDataUrl();
              };
              img.src = objUrl;
            } catch {
              loadViaDataUrl();
            }
          });
        return;
      }

      try {
        const objUrl = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => resolve({ source: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height, cleanup: () => URL.revokeObjectURL(objUrl) });
        img.onerror = () => {
          URL.revokeObjectURL(objUrl);
          loadViaDataUrl();
        };
        img.src = objUrl;
      } catch {
        loadViaDataUrl();
      }
    });
  }

  async function compressImageFile(file) {
    if (!file) return file;
    const rawType = String(file.type || '').toLowerCase();
    if (rawType === 'image/gif' && file.size <= MAX_UPLOAD_BYTES) return file;

    const mustReencode = file.size > 1.2 * 1024 * 1024 || !rawType || !STANDARD_WEB_TYPES.has(rawType);

    let loaded = null;
    try {
      loaded = await loadImageSource(file);
      const maxDim = 1280;
      let { width, height } = loaded;
      const resized = width > maxDim || height > maxDim;
      if (resized) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      if (!mustReencode && !resized) {
        return file;
      }

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
      const ctx = canvas.getContext('2d');
      if (!ctx) return file;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(loaded.source, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise((res) => canvas.toBlob((b) => res(b), 'image/jpeg', 0.82));
      if (!blob) return file;

      if (!mustReencode && blob.size >= file.size && file.size <= MAX_UPLOAD_BYTES) {
        return file;
      }
      const baseName = (file.name || 'image').replace(/\.[^.]+$/, '');
      return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
    } catch {
      return file;
    } finally {
      if (loaded && typeof loaded.cleanup === 'function') loaded.cleanup();
    }
  }

  async function uploadSingleImageFile(file) {
    if (!file) return { ok: false, error: 'Chưa chọn tệp ảnh.' };
    const mime = String(file.type || '').toLowerCase();
    const isAllowedFile = !mime || mime.startsWith('image/') || IMAGE_EXT_RE.test(file.name || '');
    if (!isAllowedFile) {
      return { ok: false, error: 'Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP, HEIC...)' };
    }

    const readyFile = await compressImageFile(file);
    if (readyFile.size > MAX_UPLOAD_BYTES) {
      return { ok: false, error: 'Ảnh vượt quá 3.8 MB sau khi nén, vui lòng chọn ảnh nhẹ hơn.' };
    }

    const form = new FormData();
    form.append('file', readyFile, readyFile.name || 'upload.jpg');
    const res = await apiFetch('/api/upload', { method: 'POST', body: form });

    if (res.status === 401) {
      toast('Phiên đăng nhập hết hạn, vui lòng đăng nhập lại');
      logout();
      return { ok: false, unauthorized: true, error: 'Phiên đăng nhập hết hạn.' };
    }

    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok || !json.url) {
      return { ok: false, error: json.error || 'Tải ảnh lên thất bại.' };
    }
    return { ok: true, url: json.url };
  }

  function bindImageUploader({ boxId, fileInputId, urlInputId, previewId, statusId, markDirty }) {
    const box = $(boxId);
    const fileInput = $(fileInputId);
    const urlInput = $(urlInputId);
    const preview = $(previewId);
    const statusEl = $(statusId);
    if (!box || !fileInput || !urlInput || !preview || !statusEl) return;

    const previewBox = preview.closest('.uploader-preview-box');
    preview.addEventListener('error', () => {
      if (previewBox) previewBox.classList.add('is-empty');
    });
    preview.addEventListener('load', () => {
      if (preview.getAttribute('src') && previewBox) previewBox.classList.remove('is-empty');
    });

    const handleFile = async (file) => {
      if (!file) return;
      const mime = String(file.type || '').toLowerCase();
      const isAllowedFile = !mime || mime.startsWith('image/') || IMAGE_EXT_RE.test(file.name || '');
      if (!isAllowedFile) {
        toast('Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP, HEIC...)');
        return;
      }

      const prevUrl = urlInput.value;
      let localPreviewUrl = '';
      try {
        localPreviewUrl = URL.createObjectURL(file);
        setUploaderPreview(preview, localPreviewUrl);
      } catch {
        localPreviewUrl = '';
      }
      box.classList.add('uploading');
      statusEl.textContent = 'Đang tối ưu & tải ảnh lên...';
      statusEl.className = 'upload-status';

      try {
        const result = await uploadSingleImageFile(file);
        if (result.unauthorized) return;
        if (!result.ok) {
          setUploaderPreview(preview, prevUrl);
          statusEl.textContent = result.error;
          statusEl.className = 'upload-status err';
          toast(result.error);
          return;
        }

        urlInput.value = result.url;
        setUploaderPreview(preview, result.url);
        statusEl.textContent = '✓ Đã tải ảnh lên thành công';
        statusEl.className = 'upload-status ok';
        if (markDirty) setDirty(true);
        toast('Đã tải ảnh lên thành công!');
      } catch {
        setUploaderPreview(preview, prevUrl);
        statusEl.textContent = 'Lỗi kết nối khi tải ảnh lên.';
        statusEl.className = 'upload-status err';
        toast('Không tải được ảnh lên máy chủ');
      } finally {
        if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
        box.classList.remove('uploading');
      }
    };

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (file) handleFile(file);
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      box.addEventListener(evt, (e) => {
        e.preventDefault();
        box.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      box.addEventListener(evt, (e) => {
        e.preventDefault();
        box.classList.remove('dragover');
      });
    });
    box.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleFile(file);
    });

    urlInput.addEventListener('input', (e) => {
      setUploaderPreview(preview, e.target.value.trim());
      statusEl.textContent = '';
      statusEl.className = 'upload-status';
    });
  }

  function ensureStoryImages() {
    if (!state.storeData) return [];
    const story = (state.storeData.story = state.storeData.story || {});
    if (!Array.isArray(story.images)) {
      const primary = String(story.image || state.storeData.storyImage || '').trim();
      story.images = primary ? [primary] : [];
    } else {
      story.images = story.images.map((u) => String(u || '').trim()).filter(Boolean);
    }
    return story.images;
  }

  function syncStoryImageFields() {
    if (!state.storeData) return;
    const imgs = ensureStoryImages();
    state.storeData.story.image = imgs[0] || '';
    state.storeData.storyImage = imgs[0] || '';
    state.storeData.storyImageSecondary = imgs[1] || '';
  }

  function renderStoryImagesEditor() {
    const listEl = $('storyImagesList');
    if (!listEl) return;
    const imgs = ensureStoryImages();
    if (imgs.length === 0) {
      listEl.innerHTML = '<div class="story-gallery-empty">Chưa có ảnh nào. Bấm "Thêm ảnh từ máy / điện thoại" hoặc kéo thả 2+ ảnh vào đây.</div>';
      return;
    }
    listEl.innerHTML = imgs.map((url, idx) => `
      <div class="story-thumb-card">
        <div class="story-thumb-media">
          <img src="${esc(url)}" alt="Ảnh Câu chuyện ${idx + 1}" />
          <span class="story-thumb-badge">Ảnh ${idx + 1}</span>
        </div>
        <div class="story-thumb-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-story-img-move="${idx}" data-dir="-1" title="Đưa lên trước" ${idx === 0 ? 'disabled' : ''}>&larr;</button>
          <button type="button" class="btn btn-secondary btn-sm" data-story-img-move="${idx}" data-dir="1" title="Đưa xuống sau" ${idx === imgs.length - 1 ? 'disabled' : ''}>&rarr;</button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-story-img-del="${idx}">Xóa</button>
        </div>
      </div>
    `).join('');
  }

  function bindStoryGalleryUploader() {
    const box = $('storyGalleryUploader');
    const fileInput = $('storyImagesFile');
    const statusEl = $('storyImagesUploadStatus');
    const listEl = $('storyImagesList');
    const urlInput = $('storyImageUrlAddInput');
    const urlAddBtn = $('storyImageUrlAddBtn');
    if (!box || !fileInput || !statusEl || !listEl) return;

    const handleFiles = async (fileList) => {
      const files = Array.from(fileList || []).filter(Boolean);
      if (!files.length) return;
      const imgs = ensureStoryImages();
      const remaining = MAX_STORY_IMAGES - imgs.length;
      if (remaining <= 0) {
        toast(`Tối đa ${MAX_STORY_IMAGES} ảnh cho Câu chuyện thương hiệu. Hãy xóa bớt trước khi thêm.`);
        return;
      }
      const batch = files.slice(0, remaining);
      if (files.length > remaining) {
        toast(`Chỉ thêm được ${remaining} ảnh nữa (tối đa ${MAX_STORY_IMAGES} ảnh).`);
      }

      box.classList.add('uploading');
      statusEl.className = 'upload-status';
      let uploadedCount = 0;
      let lastError = '';

      try {
        for (let i = 0; i < batch.length; i += 1) {
          statusEl.textContent = `Đang tối ưu & tải ảnh ${i + 1}/${batch.length}...`;
          const result = await uploadSingleImageFile(batch[i]);
          if (result.unauthorized) return;
          if (!result.ok) {
            lastError = result.error || 'Tải ảnh thất bại.';
            continue;
          }
          imgs.push(result.url);
          uploadedCount += 1;
          syncStoryImageFields();
          renderStoryImagesEditor();
          setDirty(true);
        }

        if (uploadedCount > 0) {
          statusEl.textContent = lastError
            ? `✓ Đã tải ${uploadedCount}/${batch.length} ảnh (${lastError})`
            : `✓ Đã thêm ${uploadedCount} ảnh thành công`;
          statusEl.className = lastError ? 'upload-status err' : 'upload-status ok';
          toast(`Đã thêm ${uploadedCount} ảnh vào Câu chuyện thương hiệu`);
        } else if (lastError) {
          statusEl.textContent = lastError;
          statusEl.className = 'upload-status err';
          toast(lastError);
        }
      } catch {
        statusEl.textContent = 'Lỗi kết nối khi tải ảnh lên.';
        statusEl.className = 'upload-status err';
        toast('Không tải được ảnh lên máy chủ');
      } finally {
        box.classList.remove('uploading');
      }
    };

    fileInput.addEventListener('change', (e) => {
      const files = e.target.files;
      if (files && files.length) handleFiles(files);
      e.target.value = '';
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      box.addEventListener(evt, (e) => {
        e.preventDefault();
        box.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      box.addEventListener(evt, (e) => {
        e.preventDefault();
        box.classList.remove('dragover');
      });
    });
    box.addEventListener('drop', (e) => {
      const files = e.dataTransfer?.files;
      if (files && files.length) handleFiles(files);
    });

    const addUrl = () => {
      const val = String(urlInput?.value || '').trim();
      if (!val) {
        toast('Vui lòng nhập đường dẫn ảnh');
        return;
      }
      const imgs = ensureStoryImages();
      if (imgs.length >= MAX_STORY_IMAGES) {
        toast(`Tối đa ${MAX_STORY_IMAGES} ảnh cho Câu chuyện thương hiệu`);
        return;
      }
      imgs.push(val);
      urlInput.value = '';
      syncStoryImageFields();
      renderStoryImagesEditor();
      setDirty(true);
      statusEl.textContent = '✓ Đã thêm ảnh từ đường dẫn';
      statusEl.className = 'upload-status ok';
    };

    if (urlAddBtn) urlAddBtn.addEventListener('click', addUrl);
    if (urlInput) {
      urlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addUrl();
        }
      });
    }

    listEl.addEventListener('click', (e) => {
      const moveBtn = e.target.closest('[data-story-img-move]');
      if (moveBtn) {
        const idx = Number(moveBtn.dataset.storyImgMove);
        const dir = Number(moveBtn.dataset.dir);
        const imgs = ensureStoryImages();
        const targetIdx = idx + dir;
        if (targetIdx >= 0 && targetIdx < imgs.length) {
          [imgs[idx], imgs[targetIdx]] = [imgs[targetIdx], imgs[idx]];
          syncStoryImageFields();
          renderStoryImagesEditor();
          setDirty(true);
        }
        return;
      }

      const delBtn = e.target.closest('[data-story-img-del]');
      if (delBtn) {
        const idx = Number(delBtn.dataset.storyImgDel);
        const imgs = ensureStoryImages();
        imgs.splice(idx, 1);
        syncStoryImageFields();
        renderStoryImagesEditor();
        setDirty(true);
      }
    });
  }

  function getProductImages(prod) {
    const out = [];
    const seen = new Set();
    const pushUnique = (u) => {
      const clean = String(u || '').trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    };
    if (Array.isArray(prod?.images)) prod.images.forEach(pushUnique);
    pushUnique(prod?.image);
    return out;
  }

  function renderProductImagesEditor() {
    const listEl = $('prodImagesList');
    if (!listEl) return;
    const imgs = state.editingProductImages || [];
    if (imgs.length === 0) {
      listEl.innerHTML = '<div class="story-gallery-empty">Chưa có ảnh sản phẩm nào. Hãy chọn ảnh từ máy hoặc dán link ảnh.</div>';
      return;
    }
    listEl.innerHTML = imgs.map((url, idx) => `
      <div class="story-thumb-card">
        <div class="prod-thumb-media">
          <img src="${esc(url)}" alt="Ảnh sản phẩm ${idx + 1}" />
          <span class="story-thumb-badge">${idx === 0 ? 'Ảnh bìa' : `Ảnh #${idx + 1}`}</span>
        </div>
        <div class="story-thumb-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-prod-img-move="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} title="Chuyển lên trước">←</button>
          <button type="button" class="btn btn-secondary btn-sm" data-prod-img-move="${idx}" data-dir="1" ${idx === imgs.length - 1 ? 'disabled' : ''} title="Chuyển ra sau">→</button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-prod-img-del="${idx}">Xóa</button>
        </div>
      </div>
    `).join('');
  }

  function bindProductGalleryUploader() {
    const box = $('prodGalleryUploader');
    const fileInput = $('prodImagesFile');
    const statusEl = $('prodImagesUploadStatus');
    const listEl = $('prodImagesList');
    const urlInput = $('prodImageUrlAddInput');
    const urlAddBtn = $('prodImageUrlAddBtn');
    if (!box || !fileInput || !statusEl || !listEl) return;

    const handleFiles = async (fileList) => {
      const files = Array.from(fileList || []).filter(Boolean);
      if (!files.length) return;
      const imgs = state.editingProductImages;
      const remaining = MAX_PRODUCT_IMAGES - imgs.length;
      if (remaining <= 0) {
        toast(`Tối đa ${MAX_PRODUCT_IMAGES} ảnh cho mỗi sản phẩm. Hãy xóa bớt trước khi thêm.`);
        return;
      }
      const batch = files.slice(0, remaining);
      if (files.length > remaining) {
        toast(`Chỉ thêm được ${remaining} ảnh nữa (tối đa ${MAX_PRODUCT_IMAGES} ảnh).`);
      }

      box.classList.add('uploading');
      statusEl.className = 'upload-status';
      let uploadedCount = 0;
      let lastError = '';

      try {
        for (let i = 0; i < batch.length; i += 1) {
          statusEl.textContent = `Đang tối ưu & tải ảnh ${i + 1}/${batch.length}...`;
          const result = await uploadSingleImageFile(batch[i]);
          if (result.unauthorized) return;
          if (!result.ok) {
            lastError = result.error || 'Tải ảnh thất bại.';
            continue;
          }
          imgs.push(result.url);
          uploadedCount += 1;
          renderProductImagesEditor();
        }

        if (uploadedCount > 0) {
          statusEl.textContent = lastError
            ? `✓ Đã tải ${uploadedCount}/${batch.length} ảnh (${lastError})`
            : `✓ Đã thêm ${uploadedCount} ảnh sản phẩm`;
          statusEl.className = lastError ? 'upload-status err' : 'upload-status ok';
        } else if (lastError) {
          statusEl.textContent = lastError;
          statusEl.className = 'upload-status err';
          toast(lastError);
        }
      } catch {
        statusEl.textContent = 'Lỗi kết nối khi tải ảnh lên.';
        statusEl.className = 'upload-status err';
        toast('Không tải được ảnh lên máy chủ');
      } finally {
        box.classList.remove('uploading');
      }
    };

    fileInput.addEventListener('change', (e) => {
      const files = e.target.files;
      if (files && files.length) handleFiles(files);
      e.target.value = '';
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      box.addEventListener(evt, (e) => {
        e.preventDefault();
        box.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      box.addEventListener(evt, (e) => {
        e.preventDefault();
        box.classList.remove('dragover');
      });
    });
    box.addEventListener('drop', (e) => {
      const files = e.dataTransfer?.files;
      if (files && files.length) handleFiles(files);
    });

    const addUrl = () => {
      const val = String(urlInput?.value || '').trim();
      if (!val) {
        toast('Vui lòng nhập đường dẫn ảnh');
        return;
      }
      if (state.editingProductImages.length >= MAX_PRODUCT_IMAGES) {
        toast(`Tối đa ${MAX_PRODUCT_IMAGES} ảnh cho mỗi sản phẩm`);
        return;
      }
      state.editingProductImages.push(val);
      urlInput.value = '';
      renderProductImagesEditor();
      statusEl.textContent = '✓ Đã thêm ảnh từ đường dẫn';
      statusEl.className = 'upload-status ok';
    };

    if (urlAddBtn) urlAddBtn.addEventListener('click', addUrl);
    if (urlInput) {
      urlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addUrl();
        }
      });
    }

    listEl.addEventListener('click', (e) => {
      const moveBtn = e.target.closest('[data-prod-img-move]');
      if (moveBtn) {
        const idx = Number(moveBtn.dataset.prodImgMove);
        const dir = Number(moveBtn.dataset.dir);
        const imgs = state.editingProductImages;
        const targetIdx = idx + dir;
        if (targetIdx >= 0 && targetIdx < imgs.length) {
          [imgs[idx], imgs[targetIdx]] = [imgs[targetIdx], imgs[idx]];
          renderProductImagesEditor();
        }
        return;
      }

      const delBtn = e.target.closest('[data-prod-img-del]');
      if (delBtn) {
        const idx = Number(delBtn.dataset.prodImgDel);
        state.editingProductImages.splice(idx, 1);
        renderProductImagesEditor();
      }
    });
  }

  // Product Modal
  function updateVariantDiscountBadge(row) {
    const price = Number(row.querySelector('.var-price')?.value || 0);
    const orig = Number(row.querySelector('.var-orig')?.value || 0);
    const badge = row.querySelector('.var-discount-badge');
    if (!badge) return;
    if (orig > price && price > 0) {
      const pct = Math.round(((orig - price) / orig) * 100);
      badge.textContent = `Giảm ${pct}%`;
      badge.classList.remove('none');
    } else {
      badge.textContent = 'Không giảm';
      badge.classList.add('none');
    }
  }

  function addVariantRow(v = { weight: '250g', price: 150000, originalPrice: 180000 }) {
    const row = document.createElement('div');
    row.className = 'variant-row';
    row.innerHTML = `
      <label class="var-field">
        <span>Trọng lượng</span>
        <input type="text" class="input var-weight" value="${esc(v.weight)}" placeholder="VD: 500g" required />
      </label>
      <label class="var-field">
        <span>Giá bán (VNĐ)</span>
        <input type="number" class="input var-price" value="${Number(v.price || 0)}" placeholder="Giá bán" min="0" step="1000" required />
      </label>
      <label class="var-field">
        <span>Giá gốc gạch ngang (VNĐ)</span>
        <input type="number" class="input var-orig" value="${Number(v.originalPrice || 0)}" placeholder="0 = không giảm" min="0" step="1000" />
      </label>
      <span class="var-discount-badge">Không giảm</span>
      <button type="button" class="btn btn-danger-outline btn-sm var-del">Xóa</button>
    `;
    updateVariantDiscountBadge(row);
    row.querySelector('.var-price').addEventListener('input', () => updateVariantDiscountBadge(row));
    row.querySelector('.var-orig').addEventListener('input', () => updateVariantDiscountBadge(row));
    row.querySelector('.var-del').addEventListener('click', () => {
      if ($('variantsEditorList').children.length > 1) row.remove();
      else toast('Sản phẩm cần ít nhất 1 phân loại giá');
    });
    $('variantsEditorList').appendChild(row);
  }

  function syncSpicyFieldVisibility() {
    const field = $('prodSpicyField');
    const catEl = $('prodCategory');
    const spicyEl = $('prodSpicy');
    if (!field || !catEl || !spicyEl) return;
    if (catEl.value === 'gio-qua-tet') {
      field.classList.add('hidden');
      spicyEl.value = '0';
    } else {
      field.classList.remove('hidden');
      if (spicyEl.value === '0') spicyEl.value = '2';
    }
  }

  function openProductModal(productId = null) {
    state.editingProductId = productId;
    const prod = productId ? state.storeData.products.find((p) => p.id === productId) : null;
    $('productModalTitle').textContent = prod ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới';

    $('prodName').value = prod?.name || '';
    $('prodCategory').value = prod?.category || 'kho-bo';
    $('prodBadge').value = prod?.badge || '';
    $('prodSpicy').value = String(prod?.spicyLevel ?? 2);
    syncSpicyFieldVisibility();
    $('prodRating').value = prod?.rating ?? 5.0;
    $('prodSold').value = prod?.soldCount ?? 0;
    state.editingProductImages = prod ? getProductImages(prod) : [];
    renderProductImagesEditor();
    if ($('prodImagesFile')) $('prodImagesFile').value = '';
    if ($('prodImagesUploadStatus')) {
      $('prodImagesUploadStatus').textContent = '';
      $('prodImagesUploadStatus').className = 'upload-status';
    }
    if ($('prodImageUrlAddInput')) $('prodImageUrlAddInput').value = '';
    if ($('prodImageUrlDetails')) $('prodImageUrlDetails').open = false;
    $('prodDesc').value = prod?.shortDesc || '';
    $('prodIngredients').value = prod?.ingredients || '';
    $('prodInStock').checked = prod ? prod.inStock !== false : true;

    $('variantsEditorList').innerHTML = '';
    const variants = prod?.variants?.length ? prod.variants : [{ weight: '250g', price: 150000, originalPrice: 180000 }];
    variants.forEach(addVariantRow);
    $('productModalBackdrop').classList.add('open');
  }

  function closeProductModal() {
    $('productModalBackdrop').classList.remove('open');
  }

  // Review Modal
  function openReviewModal(revId = null) {
    state.editingReviewId = revId;
    const rev = revId ? state.storeData.reviews.find((r) => r.id === revId) : null;
    $('reviewModalTitle').textContent = rev ? 'Chỉnh sửa đánh giá' : 'Thêm đánh giá mới';
    $('revAuthor').value = rev?.author || '';
    $('revLocation').value = rev?.location || '';
    $('revRating').value = String(rev?.rating || 5);
    $('revDate').value = rev?.date || 'Hôm nay';
    $('revProduct').value = rev?.product || '';
    $('revComment').value = rev?.comment || '';
    $('revVerified').checked = rev ? rev.verified !== false : true;
    $('reviewModalBackdrop').classList.add('open');
  }

  function closeReviewModal() {
    $('reviewModalBackdrop').classList.remove('open');
  }

  function switchTab(tab) {
    state.activeTab = tab;
    $('topbarTitle').textContent = TAB_TITLES[tab] || 'Quản trị';
    document.querySelectorAll('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    $('sidebar').classList.remove('open');
    $('sidebarBackdrop').classList.remove('open');
  }

  // Events
  function bindEvents() {
    $('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const pw = $('adminPasswordInput').value;
      const errEl = $('loginError');
      errEl.classList.add('hidden');
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: pw })
        });
        const json = await res.json();
        if (!res.ok || !json.ok) {
          errEl.textContent = json.error || 'Sai mật khẩu quản trị.';
          errEl.classList.remove('hidden');
          return;
        }
        state.token = json.token;
        try { localStorage.setItem(TOKEN_KEY, json.token); } catch {}
        await enterAdmin();
      } catch {
        errEl.textContent = 'Không kết nối được máy chủ xác thực.';
        errEl.classList.remove('hidden');
      }
    });

    $('logoutBtn').addEventListener('click', logout);
    $('openSidebarBtn').addEventListener('click', () => {
      $('sidebar').classList.add('open');
      $('sidebarBackdrop').classList.add('open');
    });
    const closeSidebar = () => {
      $('sidebar').classList.remove('open');
      $('sidebarBackdrop').classList.remove('open');
    };
    $('closeSidebarBtn').addEventListener('click', closeSidebar);
    $('sidebarBackdrop').addEventListener('click', closeSidebar);

    $('sidebarNav').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (btn) switchTab(btn.dataset.tab);
    });
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-goto-tab]');
      if (btn) switchTab(btn.dataset.gotoTab);
    });

    $('refreshAllBtn').addEventListener('click', () => {
      loadAllData().then(() => toast('Đã làm mới dữ liệu mới nhất'));
    });
    $('savePublishBtn').addEventListener('click', saveStoreToCloud);

    // Mark dirty on form edits
    ['tab-cart-promo', 'tab-content', 'tab-reviews-settings'].forEach((id) => {
      $(id).addEventListener('input', () => setDirty(true));
      $(id).addEventListener('change', () => setDirty(true));
    });

    $('cfgFeaturedCombo').addEventListener('change', (e) => {
      populateComboVariantOptions(e.target.value, 0);
      setDirty(true);
    });

    // Products filter & actions
    $('productSearchInput').addEventListener('input', renderProductsTab);
    $('productCategoryFilter').addEventListener('change', renderProductsTab);
    $('addProductBtn').addEventListener('click', () => openProductModal(null));

    $('adminProductsGrid').addEventListener('click', (e) => {
      const copyBtn = e.target.closest('[data-prod-copy-link]');
      if (copyBtn) {
        const id = copyBtn.dataset.prodCopyLink;
        const shareUrl = `${window.location.origin}/?sp=${encodeURIComponent(id)}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).catch(() => {});
        } else {
          const ta = document.createElement('textarea');
          ta.value = shareUrl;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch {}
          ta.remove();
        }
        toast('Đã sao chép link sản phẩm: ' + shareUrl);
        return;
      }
      const editBtn = e.target.closest('[data-prod-edit]');
      const delBtn = e.target.closest('[data-prod-del]');
      if (editBtn) openProductModal(editBtn.dataset.prodEdit);
      if (delBtn) {
        const id = delBtn.dataset.prodDel;
        const p = state.storeData.products.find((x) => x.id === id);
        if (p && confirm(`Xóa sản phẩm "${p.name}"? (Nhớ bấm Lưu & Xuất bản để áp dụng lên web)`)) {
          state.storeData.products = state.storeData.products.filter((x) => x.id !== id);
          setDirty(true);
          renderProductsTab();
          renderCartPromoTab();
          renderDashboard();
        }
      }
    });

    ['setBankId', 'setBankAccountNo', 'setBankAccountName'].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('input', renderAdminVietQrPreview);
      el.addEventListener('change', renderAdminVietQrPreview);
    });

    bindProductGalleryUploader();
    bindImageUploader({
      boxId: 'heroImageUploader',
      fileInputId: 'heroImageFile',
      urlInputId: 'heroImageInput',
      previewId: 'heroImagePreview',
      statusId: 'heroImageUploadStatus',
      markDirty: true
    });
    bindStoryGalleryUploader();

    $('prodCategory').addEventListener('change', syncSpicyFieldVisibility);
    $('addVariantRowBtn').addEventListener('click', () => addVariantRow());
    $('closeProductModalBtn').addEventListener('click', closeProductModal);
    $('cancelProductModalBtn').addEventListener('click', closeProductModal);

    $('productEditForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const variants = [...$('variantsEditorList').querySelectorAll('.variant-row')].map((row) => ({
        weight: row.querySelector('.var-weight').value.trim(),
        price: Number(row.querySelector('.var-price').value || 0),
        originalPrice: Number(row.querySelector('.var-orig').value || 0)
      })).filter((v) => v.weight);

      if (variants.length === 0) {
        toast('Cần ít nhất 1 phân loại trọng lượng');
        return;
      }

      const name = $('prodName').value.trim();
      const images = [...(state.editingProductImages || [])].filter(Boolean);
      if (images.length === 0) {
        toast('Vui lòng tải lên ít nhất 1 hình ảnh sản phẩm');
        return;
      }
      const category = $('prodCategory').value;
      const prodObj = {
        id: state.editingProductId || slugify(name),
        name,
        category,
        badge: $('prodBadge').value.trim(),
        spicyLevel: category === 'gio-qua-tet' ? 0 : Number($('prodSpicy').value || 2),
        rating: Number($('prodRating').value || 5),
        soldCount: Number($('prodSold').value || 0),
        image: images[0],
        images,
        shortDesc: $('prodDesc').value.trim(),
        ingredients: $('prodIngredients').value.trim(),
        inStock: $('prodInStock').checked,
        variants
      };

      if (state.editingProductId) {
        const idx = state.storeData.products.findIndex((p) => p.id === state.editingProductId);
        if (idx !== -1) state.storeData.products[idx] = prodObj;
      } else {
        state.storeData.products.unshift(prodObj);
      }

      setDirty(true);
      closeProductModal();
      renderProductsTab();
      renderCartPromoTab();
      renderDashboard();
      toast('Đã cập nhật sản phẩm — bấm "Lưu & Xuất bản lên web" để áp dụng');
    });

    // Orders filter & actions
    $('orderStatusTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-status]');
      if (!btn) return;
      state.orderStatusFilter = btn.dataset.status;
      document.querySelectorAll('.pill-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderOrdersTab();
    });
    $('orderSearchInput').addEventListener('input', renderOrdersTab);

    $('ordersList').addEventListener('change', async (e) => {
      const sel = e.target.closest('[data-order-status]');
      if (!sel) return;
      const id = sel.dataset.orderStatus;
      const status = sel.value;
      const res = await apiFetch('/api/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status })
      });
      if (res.ok) {
        const order = state.orders.find((o) => o.id === id);
        if (order) order.status = status;
        renderOrdersTab();
        renderDashboard();
        toast(`Đã cập nhật đơn ${id}`);
      } else toast('Không thể cập nhật trạng thái đơn');
    });

    $('ordersList').addEventListener('click', async (e) => {
      const saveBtn = e.target.closest('[data-order-save-note]');
      if (saveBtn) {
        const id = saveBtn.dataset.orderSaveNote;
        const noteInput = document.querySelector(`[data-order-note="${id}"]`);
        const adminNote = noteInput ? noteInput.value : '';
        const res = await apiFetch('/api/orders', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, adminNote })
        });
        if (res.ok) {
          const order = state.orders.find((o) => o.id === id);
          if (order) order.adminNote = adminNote;
          toast(`Đã lưu ghi chú đơn ${id}`);
        }
      }

      const delBtn = e.target.closest('[data-order-del]');
      if (delBtn) {
        const id = delBtn.dataset.orderDel;
        if (!confirm(`Xóa đơn hàng ${id}?`)) return;
        const res = await apiFetch(`/api/orders?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (res.ok) {
          state.orders = state.orders.filter((o) => o.id !== id);
          renderOrdersTab();
          renderDashboard();
          toast(`Đã xóa đơn ${id}`);
        }
      }
    });

    // FAQ actions
    $('addFaqBtn').addEventListener('click', () => {
      collectFormTabsIntoState();
      state.storeData.faq.push({ q: 'Câu hỏi mới...', a: 'Nội dung trả lời...' });
      setDirty(true);
      renderFaqEditor();
    });
    $('faqEditorList').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-faq-del]');
      if (!delBtn) return;
      collectFormTabsIntoState();
      state.storeData.faq.splice(Number(delBtn.dataset.faqDel), 1);
      setDirty(true);
      renderFaqEditor();
    });

    // Reviews
    $('addReviewBtn').addEventListener('click', () => openReviewModal(null));
    $('closeReviewModalBtn').addEventListener('click', closeReviewModal);
    $('cancelReviewModalBtn').addEventListener('click', closeReviewModal);
    $('reviewsAdminList').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-rev-edit]');
      const delBtn = e.target.closest('[data-rev-del]');
      if (editBtn) openReviewModal(editBtn.dataset.revEdit);
      if (delBtn) {
        const id = delBtn.dataset.revDel;
        state.storeData.reviews = state.storeData.reviews.filter((r) => r.id !== id);
        setDirty(true);
        renderReviewsSettingsTab();
        renderDashboard();
      }
    });

    $('reviewEditForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const revObj = {
        id: state.editingReviewId || 'rev-' + Date.now(),
        author: $('revAuthor').value.trim(),
        location: $('revLocation').value.trim() || 'TP.HCM',
        rating: Number($('revRating').value || 5),
        date: $('revDate').value.trim() || 'Hôm nay',
        product: $('revProduct').value.trim() || 'Khô Bò Chạm',
        verified: $('revVerified').checked,
        comment: $('revComment').value.trim()
      };
      if (state.editingReviewId) {
        const idx = state.storeData.reviews.findIndex((r) => r.id === state.editingReviewId);
        if (idx !== -1) state.storeData.reviews[idx] = revObj;
      } else {
        state.storeData.reviews.unshift(revObj);
      }
      setDirty(true);
      closeReviewModal();
      renderReviewsSettingsTab();
      renderDashboard();
      toast('Đã cập nhật đánh giá — nhớ bấm Lưu & Xuất bản');
    });

    // Backup / Import / Reset
    $('exportJsonBtn').addEventListener('click', () => {
      collectFormTabsIntoState();
      const blob = new Blob([JSON.stringify(state.storeData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cham-backup.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    $('importJsonInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || !Array.isArray(parsed.products)) throw new Error('Invalid JSON');
        state.storeData = parsed;
        setDirty(true);
        renderAllTabs();
        toast('Đã nhập file JSON — bấm Lưu & Xuất bản để cập nhật web');
      } catch {
        toast('File JSON không hợp lệ');
      }
      e.target.value = '';
    });

    $('resetDefaultBtn').addEventListener('click', async () => {
      if (!confirm('Khôi phục toàn bộ sản phẩm, giá và nội dung về mặc định ban đầu?')) return;
      const res = await fetch('/products-data.json', { cache: 'no-store' });
      if (res.ok) {
        state.storeData = await res.json();
        setDirty(true);
        renderAllTabs();
        toast('Đã nạp dữ liệu mặc định — bấm Lưu & Xuất bản để áp dụng');
      }
    });

    const refreshNotifyBtn = $('refreshNotifyStatusBtn');
    if (refreshNotifyBtn) {
      refreshNotifyBtn.addEventListener('click', () => loadNotifyStatus(true));
    }

    const sendTestBtn = $('sendTestEmailBtn');
    if (sendTestBtn) {
      sendTestBtn.addEventListener('click', async () => {
        const resultEl = $('notifyTestResult');
        const originalText = sendTestBtn.textContent;
        sendTestBtn.disabled = true;
        sendTestBtn.textContent = 'Đang gửi...';
        if (resultEl) {
          resultEl.className = 'notify-result hidden';
          resultEl.textContent = '';
        }
        try {
          const res = await apiFetch('/api/notify', { method: 'POST' });
          const data = await res.json().catch(() => ({}));
          if (res.status === 401) {
            toast('Phiên đăng nhập hết hạn, vui lòng đăng nhập lại');
            logout();
            return;
          }
          if (res.ok && data.ok) {
            const toList = Array.isArray(data.recipients) ? data.recipients.join(', ') : '';
            const msg = `✓ Đã gửi email kiểm tra thành công tới ${toList}. Hãy kiểm tra hộp thư (hoặc mục Quảng cáo/Spam).`;
            if (resultEl) {
              resultEl.textContent = msg;
              resultEl.className = 'notify-result ok';
            }
            const providerLabel = data.provider === 'smtp' ? 'Gmail SMTP' : 'Resend';
            toast(`Đã gửi email kiểm tra qua ${providerLabel}`);
          } else {
            const msg = data.error || 'Không gửi được email kiểm tra.';
            if (resultEl) {
              resultEl.textContent = msg;
              resultEl.className = 'notify-result err';
            }
            toast(msg);
          }
        } catch {
          const msg = 'Lỗi kết nối khi gửi email kiểm tra.';
          if (resultEl) {
            resultEl.textContent = msg;
            resultEl.className = 'notify-result err';
          }
          toast(msg);
        } finally {
          sendTestBtn.textContent = originalText;
          renderNotifyStatus();
        }
      });
    }
  }

  async function init() {
    bindEvents();
    const ok = await checkExistingSession();
    if (ok) await enterAdmin();
  }

  init();
})();