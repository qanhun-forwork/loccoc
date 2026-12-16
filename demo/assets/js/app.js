/* ==========================================================
   Just.hi nail — App chung: header, footer, giỏ hàng, wishlist,
   tìm kiếm, toast, hiệu ứng. Dữ liệu demo lưu ở localStorage.
   ========================================================== */

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = (n) => (n || 0).toLocaleString("vi-VN") + "đ";
const qp = (k) => new URLSearchParams(location.search).get(k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const findService = (id) => SERVICE_GROUPS.flatMap((g) => g.items).find((s) => s.id === id);
const collectionName = (id) => (COLLECTIONS.find((c) => c.id === id) || {}).name || "Phụ kiện";
const fmtDate = (iso) => new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
const priceLabel = (s) => (s.label ? s.label : s.priceMax ? `${fmt(s.price)} – ${fmt(s.priceMax)}` : fmt(s.price));

const DB = {
  get(k, d) { try { return JSON.parse(STORE_LS.getItem("jh_" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { STORE_LS.setItem("jh_" + k, JSON.stringify(v)); } catch { toast("Bộ nhớ trình duyệt đã đầy — hãy bớt ảnh tải lên"); } },
  del(k) { STORE_LS.removeItem("jh_" + k); },
};

const STATUS_LABEL = { new: "Mới", best: "Bán chạy", instock: "Còn hàng", soldout: "Hết hàng" };

/* ---------- Icons ---------- */
const IC = {
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/></svg>',
  tt: '<svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 3 2.5 5 5.5 5"/></svg>',
  th: '<svg viewBox="0 0 24 24"><path d="M17 11c-.5-3-2.5-4.5-5-4.5-3.3 0-5.5 2.4-5.5 5.5S8.7 17.5 12 17.5c2.6 0 4.5-1.4 4.5-3.5 0-2-1.8-3-4-3-1.8 0-3 1-3 2.3 0 1.2 1 2 2.3 2 2.2 0 3.7-2 3.7-5.3"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M11 8c3-1 6 1 5 4s-4 3-5 1m0 0-2 7"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.3-2.3l.8-1-1-2L9 9z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4m-5 5 5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
};

/* ---------- Store: giỏ hàng & wishlist ---------- */
const Cart = {
  items() { return DB.get("cart", []); },
  save(items) { DB.set("cart", items); updateBadges(); },
  add(item) {
    const items = Cart.items();
    const key = JSON.stringify([item.id, item.size, item.shape, item.length, item.note || "", item.customSizes || ""]);
    const found = items.find((i) => i.key === key);
    if (found) found.qty += item.qty || 1; else items.push({ ...item, key, qty: item.qty || 1 });
    Cart.save(items);
  },
  setQty(key, qty) { const items = Cart.items(); const it = items.find((i) => i.key === key); if (it) it.qty = Math.max(1, qty); Cart.save(items); },
  remove(key) { Cart.save(Cart.items().filter((i) => i.key !== key)); },
  clear() { Cart.save([]); },
  count() { return Cart.items().reduce((s, i) => s + i.qty, 0); },
  subtotal() { return Cart.items().reduce((s, i) => s + (findProduct(i.id)?.price || 0) * i.qty, 0); },
};
const Wish = {
  ids() { return DB.get("wish", []); },
  has(id) { return Wish.ids().includes(id); },
  toggle(id) {
    const ids = Wish.ids(); const i = ids.indexOf(id);
    if (i >= 0) ids.splice(i, 1); else ids.push(id);
    DB.set("wish", ids); updateBadges();
    toast(i >= 0 ? "Đã bỏ khỏi danh sách yêu thích" : "Đã thêm vào danh sách yêu thích ♡");
    return i < 0;
  },
};

/* ---------- Header / Footer ---------- */
const NAV = [
  ["about.html", "nav.about", "About Us", "about"],
  ["studio.html", "nav.studio", "Nail Studio", "studio"],
  ["nail-tip.html", "nav.tip", "Nail Tip", "tip"],
  ["custom-nail.html", "nav.custom", "Custom Nail", "custom"],
  ["journal.html", "nav.journal", "Journal", "journal"],
  ["contact.html", "nav.contact", "Contact / FAQ", "contact"],
];

function renderHeader() {
  const page = document.body.dataset.page;
  const navLinks = NAV.map(([h, k, t, id]) => `<a href="${h}" class="${page === id ? "active" : ""}" data-i18n="${k}">${t}</a>`).join("");
  const langs = LANGS.map(([c, l]) => `<button data-lang="${c}">${l}</button>`).join("");
  const header = document.createElement("div");
  header.innerHTML = `
  <div class="announce"><span data-i18n="announce">Thanh toán trước 100% · Đặt hàng qua Instagram · Giao hàng toàn quốc & quốc tế</span></div>
  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <button class="icon-btn only-mobile" id="menuBtn" aria-label="Menu">${IC.menu}</button>
      <a href="index.html" class="brand" aria-label="Just.hi nail — Trang chủ">
        <img src="assets/img/brand/logo-mark.png" alt="" width="38" height="38">
        <span class="brand-word">Just.hi <small>nail</small></span>
      </a>
      <nav class="main-nav">${navLinks}</nav>
      <div class="header-tools">
        <div class="lang-switch">${langs}</div>
        <button class="icon-btn" id="searchBtn" aria-label="Tìm kiếm">${IC.search}</button>
        <a class="icon-btn hide-sm" href="account.html" aria-label="Tài khoản">${IC.user}</a>
        <a class="icon-btn hide-sm" href="wishlist.html" aria-label="Yêu thích">${IC.heart}<span class="badge" id="wishBadge"></span></a>
        <button class="icon-btn" id="cartBtn" aria-label="Giỏ hàng">${IC.bag}<span class="badge" id="cartBadge"></span></button>
      </div>
    </div>
  </header>
  <div class="drawer-backdrop" id="backdrop"></div>
  <aside class="drawer drawer-left" id="menuDrawer" aria-label="Menu">
    <div class="drawer-head"><span class="brand-word">Just.hi <small>nail</small></span><button class="icon-btn" data-close>${IC.close}</button></div>
    <nav class="drawer-nav"><a href="index.html" data-i18n="nav.home">Trang chủ</a>${navLinks}
      <hr><a href="account.html" data-i18n="nav.account">Tài khoản</a><a href="wishlist.html" data-i18n="nav.wishlist">Yêu thích</a>
      <a href="order-tracking.html" data-i18n="nav.tracking">Theo dõi đơn hàng</a></nav>
    <div class="lang-switch">${langs}</div>
  </aside>
  <aside class="drawer drawer-right" id="cartDrawer" aria-label="Giỏ hàng">
    <div class="drawer-head"><h3>Giỏ hàng</h3><button class="icon-btn" data-close>${IC.close}</button></div>
    <div class="mini-cart" id="miniCart"></div>
  </aside>
  <div class="search-overlay" id="searchOverlay">
    <div class="container">
      <div class="search-bar">${IC.search}<input id="searchInput" type="search" placeholder="Tìm theo tên, mã sản phẩm, bộ sưu tập, bài viết…" autocomplete="off"><button class="icon-btn" data-close>${IC.close}</button></div>
      <div class="search-results" id="searchResults"></div>
    </div>
  </div>`;
  document.body.prepend(...header.children);

  // events
  const backdrop = $("#backdrop");
  const open = (el) => { el.classList.add("open"); backdrop.classList.add("open"); document.body.classList.add("lock"); };
  const closeAll = () => { $$(".drawer.open, .search-overlay.open").forEach((e) => e.classList.remove("open")); backdrop.classList.remove("open"); document.body.classList.remove("lock"); };
  window.openCart = () => { renderMiniCart(); open($("#cartDrawer")); };
  $("#menuBtn").onclick = () => open($("#menuDrawer"));
  $("#cartBtn").onclick = () => openCart();
  $("#searchBtn").onclick = () => { $("#searchOverlay").classList.add("open"); document.body.classList.add("lock"); setTimeout(() => $("#searchInput").focus(), 50); };
  backdrop.onclick = closeAll;
  $$("[data-close]").forEach((b) => (b.onclick = closeAll));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());
  $$(".lang-switch button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
  $("#searchInput").addEventListener("input", (e) => renderSearch(e.target.value));
  $("#searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.value.trim()) location.href = "search.html?q=" + encodeURIComponent(e.target.value.trim()); });
  window.addEventListener("scroll", () => $("#siteHeader").classList.toggle("scrolled", scrollY > 10), { passive: true });
}

function renderFooter() {
  const f = document.createElement("footer");
  f.className = "site-footer";
  f.innerHTML = `
  <div class="container footer-grid">
    <div class="footer-brand">
      <a href="index.html" class="brand"><img src="assets/img/brand/logo-mark.png" alt="" width="44" height="44"><span class="brand-word">Just.hi <small>nail</small></span></a>
      <p data-i18n="footer.about">Studio nail theo phong cách Japanese & Korean nuance. Nail Tip thủ công, thiết kế riêng và dịch vụ làm móng tại studio.</p>
      <div class="socials">
        <a href="${STORE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${IC.ig}</a>
        <a href="${STORE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${IC.fb}</a>
        <a href="${STORE.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${IC.tt}</a>
        <a href="${STORE.social.threads}" target="_blank" rel="noopener" aria-label="Threads">${IC.th}</a>
        <a href="${STORE.social.pinterest}" target="_blank" rel="noopener" aria-label="Pinterest">${IC.pin}</a>
        <a href="${STORE.social.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${IC.wa}</a>
      </div>
    </div>
    <div>
      <h4 data-i18n="footer.shop">Mua sắm</h4>
      <a href="nail-tip.html">Nail Tip Sets</a><a href="custom-nail.html">Custom Nail</a><a href="studio.html">Nail Studio</a>
      <a href="product.html?id=sizing-kit">Sizing Kit</a><a href="nail-tip.html#size-guide">Bảng size</a>
    </div>
    <div>
      <h4 data-i18n="footer.help">Hỗ trợ</h4>
      <a href="contact.html#faq">FAQ</a><a href="order-tracking.html" data-i18n="nav.tracking">Theo dõi đơn hàng</a>
      <a href="account.html" data-i18n="nav.account">Tài khoản</a><a href="journal.html">Journal</a>
    </div>
    <div>
      <h4 data-i18n="footer.policy">Chính sách</h4>
      <a href="policy.html#purchase" data-i18n="footer.p.buy">Chính sách mua hàng</a>
      <a href="policy.html#shipping" data-i18n="footer.p.ship">Chính sách vận chuyển</a>
      <a href="policy.html#returns" data-i18n="footer.p.return">Chính sách đổi trả</a>
      <a href="policy.html#privacy" data-i18n="footer.p.privacy">Chính sách bảo mật</a>
    </div>
    <div>
      <h4 data-i18n="footer.contact">Liên hệ</h4>
      <p>${esc(STORE.address)}</p>
      <p><a href="${STORE.social.whatsapp}" target="_blank" rel="noopener">WhatsApp ${STORE.phone}</a></p>
      <p><a href="mailto:${STORE.email}">${STORE.email}</a></p>
      <p class="muted">${STORE.hours.map((h) => h.join(": ")).join("<br>")}</p>
    </div>
  </div>
  <div class="container footer-bottom">
    <form class="newsletter" onsubmit="event.preventDefault(); this.reset(); toast('Cảm ơn bạn đã đăng ký ♡');">
      <label data-i18n="footer.newsletter">Nhận tin bộ sưu tập mới sớm nhất</label>
      <div class="nl-row"><input type="email" required placeholder="Email của bạn"><button class="btn btn-dark" data-i18n="footer.subscribe">Đăng ký</button></div>
    </form>
    <p class="muted small">© ${new Date().getFullYear()} Just.hi nail. Website demo — hình ảnh sản phẩm thật từ Just.hi, ảnh minh hoạ bổ sung từ Unsplash.</p>
  </div>`;
  document.body.append(f);
}

function updateBadges() {
  const c = Cart.count(), w = Wish.ids().length;
  const cb = $("#cartBadge"), wb = $("#wishBadge");
  if (cb) { cb.textContent = c || ""; cb.classList.toggle("show", c > 0); }
  if (wb) { wb.textContent = w || ""; wb.classList.toggle("show", w > 0); }
}

/* ---------- Tính tổng đơn ---------- */
function cartTotals(couponCode, shipId) {
  const subtotal = Cart.subtotal();
  const c = couponCode && COUPONS[couponCode.toUpperCase()];
  const discount = c ? (c.type === "percent" ? Math.round(subtotal * c.value / 100) : Math.min(c.value, subtotal)) : 0;
  const ship = SHIPPING.find((s) => s.id === shipId) || SHIPPING[1];
  const shipping = subtotal - discount >= FREE_SHIP_FROM && ship.id !== "intl" ? 0 : ship.fee;
  return { subtotal, discount, coupon: c ? couponCode.toUpperCase() : null, couponLabel: c && c.label, shipping, ship, total: subtotal - discount + shipping };
}

/* ---------- Mini cart ---------- */
function cartLineHTML(i, compact) {
  const p = findProduct(i.id); if (!p) return "";
  const opts = [i.size && `Size ${i.size}`, i.shape && cap(i.shape), i.length && cap(i.length)].filter(Boolean).join(" · ");
  return `<div class="cart-line" data-key='${esc(i.key)}'>
    <a href="product.html?id=${p.id}" class="cl-img"><img src="${p.images[0]}" alt="${esc(p.name)}"></a>
    <div class="cl-info">
      <a href="product.html?id=${p.id}" class="cl-name">${esc(p.name)}</a>
      <div class="muted small">${p.sku}${opts ? " · " + esc(opts) : ""}</div>
      ${i.customSizes ? `<div class="muted small">Size riêng: ${esc(i.customSizes)}</div>` : ""}
      ${i.note ? `<div class="muted small">Ghi chú: ${esc(i.note)}</div>` : ""}
      <div class="cl-row">
        <div class="qty"><button data-q="-1" aria-label="Giảm">${IC.minus}</button><span>${i.qty}</span><button data-q="1" aria-label="Tăng">${IC.plus}</button></div>
        <span class="cl-price">${fmt(p.price * i.qty)}</span>
      </div>
      <button class="link-btn small" data-remove>Xoá</button>
    </div>
  </div>`;
}
const cap = (s) => String(s).replace(/(^|-)(\w)/g, (m, a, b) => (a ? " " : "") + b.toUpperCase());

function bindCartLines(root, rerender) {
  $$(".cart-line", root).forEach((row) => {
    const key = row.dataset.key;
    $$("[data-q]", row).forEach((b) => (b.onclick = () => { const it = Cart.items().find((x) => x.key === key); Cart.setQty(key, it.qty + +b.dataset.q); rerender(); }));
    $("[data-remove]", row).onclick = () => { Cart.remove(key); rerender(); };
  });
}

function renderMiniCart() {
  const box = $("#miniCart"); const items = Cart.items();
  if (!items.length) {
    box.innerHTML = `<div class="empty"><p>Giỏ hàng đang trống.</p><a class="btn btn-outline" href="nail-tip.html">Khám phá Nail Tip</a></div>`;
    return;
  }
  const sub = Cart.subtotal();
  const left = FREE_SHIP_FROM - sub;
  box.innerHTML = `
    <div class="freeship">${left > 0 ? `Mua thêm <b>${fmt(left)}</b> để được miễn phí giao hàng` : "Bạn được <b>miễn phí giao hàng</b> ♡"}
      <div class="bar"><span style="width:${Math.min(100, (sub / FREE_SHIP_FROM) * 100)}%"></span></div></div>
    <div class="mc-lines">${items.map((i) => cartLineHTML(i)).join("")}</div>
    <div class="mc-foot">
      <div class="row-between"><span>Tạm tính</span><b>${fmt(sub)}</b></div>
      <a class="btn btn-dark btn-block" href="checkout.html">Thanh toán</a>
      <a class="btn btn-outline btn-block" href="cart.html">Xem giỏ hàng</a>
    </div>`;
  bindCartLines(box, renderMiniCart);
}

/* ---------- Search ---------- */
function searchAll(q) {
  q = q.trim().toLowerCase(); if (!q) return { products: [], articles: [] };
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const nq = norm(q);
  const products = PRODUCTS.filter((p) => norm([p.name, p.sku, collectionName(p.collection), (COLLECTIONS.find(c => c.id === p.collection) || {}).en || "", p.desc, ...(p.style || []), ...(p.color || [])].join(" ")).includes(nq));
  const articles = ARTICLES.filter((a) => norm([a.title, a.excerpt, (BLOG_CATEGORIES.find((c) => c.id === a.cat) || {}).name].join(" ")).includes(nq));
  return { products, articles };
}
function renderSearch(q) {
  const box = $("#searchResults"); const r = searchAll(q);
  if (!q.trim()) { box.innerHTML = `<p class="muted">Gợi ý: <a href="#" data-s="Winter">Winter</a> · <a href="#" data-s="JH-W03">JH-W03</a> · <a href="#" data-s="Nuance">Nuance</a> · <a href="#" data-s="size">size</a></p>`; }
  else if (!r.products.length && !r.articles.length) box.innerHTML = `<p class="muted">Không tìm thấy kết quả cho “${esc(q)}”.</p>`;
  else box.innerHTML = `
    ${r.products.length ? `<h5>Sản phẩm</h5><div class="sr-grid">${r.products.slice(0, 6).map((p) => `<a href="product.html?id=${p.id}" class="sr-item"><img src="${p.images[0]}" alt=""><span>${esc(p.name)}<small>${p.sku} · ${fmt(p.price)}</small></span></a>`).join("")}</div>` : ""}
    ${r.articles.length ? `<h5>Bài viết</h5>${r.articles.slice(0, 4).map((a) => `<a href="article.html?id=${a.id}" class="sr-article">${esc(a.title)}</a>`).join("")}` : ""}
    <a class="btn btn-outline" href="search.html?q=${encodeURIComponent(q)}">Xem tất cả kết quả</a>`;
  $$("[data-s]", box).forEach((a) => (a.onclick = (e) => { e.preventDefault(); $("#searchInput").value = a.dataset.s; renderSearch(a.dataset.s); }));
}

/* ---------- Product card ---------- */
function productCard(p) {
  const st = p.status;
  const wished = Wish.has(p.id);
  return `<article class="p-card reveal">
    <a href="product.html?id=${p.id}" class="p-img">
      <img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy">
      ${p.images[1] ? `<img class="alt" src="${p.images[1]}" alt="" loading="lazy">` : ""}
      ${st === "new" || st === "best" || st === "soldout" ? `<span class="tag tag-${st}">${STATUS_LABEL[st]}</span>` : ""}
    </a>
    <button class="wish-btn ${wished ? "on" : ""}" data-wish="${p.id}" aria-label="Yêu thích">${IC.heart}</button>
    <div class="p-meta">
      <span class="p-col">${esc(p.collection ? collectionName(p.collection) : "Accessory")} · ${p.sku}</span>
      <a href="product.html?id=${p.id}" class="p-name">${esc(p.name)}</a>
      <span class="p-price">${fmt(p.price)}</span>
    </div>
  </article>`;
}
function bindWishButtons(root = document) {
  $$("[data-wish]", root).forEach((b) => (b.onclick = (e) => { e.preventDefault(); b.classList.toggle("on", Wish.toggle(b.dataset.wish)); }));
}

/* ---------- Nail shape icons ---------- */
function shapeSVG(id, cls = "shape") {
  const d = {
    "oval": "M6 30V12a6 7 0 0 1 12 0v18",
    "almond": "M6 30V14C6 8 10 3 12 2c2 1 6 6 6 12v16",
    "square": "M6 30V5h12v25",
    "short-round": "M6 30V18a6 5 0 0 1 12 0v12",
  }[id] || "M6 30V12a6 7 0 0 1 12 0v18";
  return `<svg class="${cls}" viewBox="0 0 24 32"><path d="${d}"/><path d="M6 30h12" opacity=".4"/></svg>`;
}

/* ---------- Size guide (dùng ở trang Nail Tip, sản phẩm, custom) ---------- */
function sizeGuideHTML() {
  const fingers = ["Ngón cái", "Ngón trỏ", "Ngón giữa", "Áp út", "Ngón út"];
  return `
  <div class="measure">
    <div class="measure-step">
      <svg class="ill" viewBox="0 0 160 110"><path d="M55 105V40a25 28 0 0 1 50 0v65"/><path d="M62 52a18 20 0 0 1 36 0v6H62z" stroke-dasharray="3 3"/><path d="M40 55h80" stroke-width="2"/><text x="122" y="58" font-size="9" fill="currentColor" stroke="none">tape</text></svg>
      <b>01</b><p>Dán một mẩu băng keo ngang phần <b style="display:inline;font:inherit;color:inherit">rộng nhất</b> của móng, ép sát hai mép.</p>
    </div>
    <div class="measure-step">
      <svg class="ill" viewBox="0 0 160 110"><path d="M20 50h120"/><path d="M58 40v20M102 40v20" stroke-width="2"/><path d="M58 75h44"/><path d="M58 70v10M102 70v10"/><text x="70" y="92" font-size="10" fill="currentColor" stroke="none">13 mm</text></svg>
      <b>02</b><p>Đánh dấu hai mép móng, gỡ băng keo dán lên thước và đo khoảng cách theo mm.</p>
    </div>
    <div class="measure-step">
      <svg class="ill" viewBox="0 0 160 110"><rect x="20" y="25" width="120" height="65"/><path d="M20 45h120M20 65h120M60 25v65M100 25v65"/></svg>
      <b>03</b><p>Đo đủ 10 ngón, đối chiếu bảng dưới. Nằm giữa hai size? Chọn size lớn hơn hoặc đặt <a href="product.html?id=sizing-kit" class="link-btn">Sizing Kit</a>.</p>
    </div>
  </div>
  <div class="table-scroll" style="margin-top:28px">
    <table class="size-table">
      <thead><tr><th>Size</th>${fingers.map((f) => `<th>${f}</th>`).join("")}</tr></thead>
      <tbody>${SIZE_CHART.map((r) => `<tr><td><b>${r.size}</b></td>${r.mm.map((m) => `<td>${m} mm</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
  </div>
  <p class="muted small" style="margin-top:12px">Số đo là chiều ngang móng (mm). Bạn cũng có thể chọn <b>Custom Size</b> và nhập số đo riêng cho từng ngón khi đặt hàng.</p>
  <div class="shape-cards" style="margin-top:28px">${SHAPES_INFO.map((s) => `<div class="shape-card">${shapeSVG(s.id, "")}<h4>${s.name}</h4><p>${s.desc}</p></div>`).join("")}</div>`;
}

/* ---------- Xác nhận bằng 2 lần bấm (thay cho confirm()) ---------- */
function confirmClick(btn, label, action) {
  if (btn.dataset.armed) { action(); return; }
  const old = btn.textContent; btn.dataset.armed = "1"; btn.textContent = label;
  setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = old; } }, 3500);
}

/* ---------- Toast ---------- */
function toast(msg) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.append(t); }
  t.innerHTML = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".reveal:not(.in)").forEach((el) => io.observe(el));
}
window.refreshReveal = initReveal;

/* ---------- Seed demo data (lịch đã kín, đơn hàng mẫu) ---------- */
function seedDemo() {
  if (DB.get("seeded_v1")) return;
  const d = new Date(); const iso = (o) => { const x = new Date(d); x.setDate(x.getDate() + o); return x.toISOString().slice(0, 10); };
  DB.set("bookings", [
    { id: "BK-1001", service: "art-2", date: iso(1), time: "14:30", name: "Khách demo", phone: "0900000001", email: "", status: "confirmed", createdAt: new Date().toISOString(), refs: [], note: "" },
    { id: "BK-1002", service: "one-color", date: iso(2), time: "11:00", name: "Khách demo", phone: "0900000002", email: "", status: "confirmed", createdAt: new Date().toISOString(), refs: [], note: "" },
    { id: "BK-1003", service: "spa-care", date: iso(2), time: "16:00", name: "Khách demo", phone: "0900000003", email: "", status: "pending", createdAt: new Date().toISOString(), refs: [], note: "" },
  ]);
  DB.set("orders", [
    { code: "JH260001", createdAt: new Date(Date.now() - 3 * 864e5).toISOString(), phone: "0900000000", name: "Khách demo",
      items: [{ id: "winter-ash", qty: 1, size: "S", shape: "oval", length: "short" }], subtotal: 450000, shipping: 40000, discount: 0, total: 490000,
      payment: "paid", status: "shipping", shipMethod: "domestic", address: "Hà Nội" },
  ]);
  DB.set("seeded_v1", true);
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  seedDemo();
  renderHeader();
  renderFooter();
  updateBadges();
  applyLang(getLang());
  bindWishButtons();
  initReveal();
});
