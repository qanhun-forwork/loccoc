/* Bộ nhớ an toàn: dùng localStorage nếu được, nếu bị chặn thì lưu tạm trong bộ nhớ */
const STORE_LS = (() => {
  try { const k = "__jh"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return localStorage; }
  catch { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), keys: () => [...m.keys()] }; }
})();
const lsKeys = () => (STORE_LS.keys ? STORE_LS.keys() : Object.keys(STORE_LS));

/* ==========================================================
   i18n — Tiếng Việt (mặc định) / English / 日本語
   Phần tử có data-i18n="key" sẽ được dịch. Tiếng Việt lấy từ HTML gốc.
   ========================================================== */
const I18N = {
  en: {
    "nav.home": "Home", "nav.about": "About Us", "nav.studio": "Nail Studio", "nav.tip": "Nail Tip",
    "nav.custom": "Custom Nail", "nav.journal": "Journal", "nav.contact": "Contact / FAQ",
    "nav.search": "Search", "nav.account": "Account", "nav.wishlist": "Wishlist", "nav.cart": "Cart", "nav.tracking": "Order Tracking",
    "announce": "100% prepaid · Order via Instagram · Nationwide & international shipping",
    "btn.shop": "Shop Nail Tip", "btn.about": "Our Story", "btn.book": "Book Now", "btn.view": "View details",
    "btn.viewAll": "View all", "btn.start": "Start Your Custom Design", "btn.readMore": "Read more", "btn.follow": "Follow on Instagram",
    "btn.addCart": "Add to cart", "btn.buyNow": "Buy now",
    "home.hero.eyebrow": "Nail Studio & Nail Tip Atelier",
    "home.hero.title": "Little nuance,<br><em>lasting love.</em>",
    "home.hero.text": "Handcrafted press-on nails and studio manicures inspired by Japanese & Korean nail nuance — soft, minimal and made only for you.",
    "home.featured.eyebrow": "Featured Collections", "home.featured.title": "New this season",
    "home.cat.eyebrow": "Shop by Category", "home.cat.title": "Find your way to beautiful nails",
    "home.cat.sets": "Nail Tip Sets", "home.cat.sets.d": "Ready-to-wear sets of 10, handmade in our atelier.",
    "home.cat.custom": "Custom Nail", "home.cat.custom.d": "Send your inspiration, we design a set only for you.",
    "home.cat.studio": "Nail Studio", "home.cat.studio.d": "Book a quiet hour of care at our studio.",
    "home.about.eyebrow": "About the Brand", "home.about.title": "Small details, made with love",
    "home.about.text": "Just.hi was born from a love of the quiet details: the translucency of gel, a soft gradient, a tiny hand-placed charm. Every set is designed and finished by hand in our studio.",
    "home.studio.eyebrow": "Nail Studio", "home.studio.title": "A calm corner, just for you",
    "home.studio.text": "From gentle care to signature 3D art — book your appointment online and choose your design in advance.",
    "home.custom.eyebrow": "Custom Nail Experience", "home.custom.title": "Your idea, our hands",
    "home.custom.s1": "Upload your inspiration", "home.custom.s2": "Customize your request", "home.custom.s3": "Book your appointment",
    "home.journal.eyebrow": "Journal", "home.journal.title": "Stories & inspiration",
    "home.ig.eyebrow": "@just.hinail", "home.ig.title": "Follow our daily nuance",
    "footer.about": "Japanese & Korean nail nuance studio. Handmade nail tips, custom design and studio manicures.",
    "footer.shop": "Shop", "footer.help": "Help", "footer.policy": "Policies", "footer.contact": "Contact",
    "footer.p.buy": "Purchase policy", "footer.p.ship": "Shipping policy", "footer.p.return": "Return policy", "footer.p.privacy": "Privacy policy",
    "footer.newsletter": "Get new collections first", "footer.subscribe": "Subscribe",
    "page.studio": "Services & Booking", "page.tip": "Ready-made Nail Tip sets", "page.custom": "Custom Nail Design",
    "page.journal": "News, knowledge & inspiration", "page.contact": "Contact & FAQ", "page.about": "Our story",
  },
  ja: {
    "nav.home": "ホーム", "nav.about": "ブランドについて", "nav.studio": "ネイルスタジオ", "nav.tip": "ネイルチップ",
    "nav.custom": "カスタムネイル", "nav.journal": "ジャーナル", "nav.contact": "お問い合わせ / FAQ",
    "nav.search": "検索", "nav.account": "アカウント", "nav.wishlist": "お気に入り", "nav.cart": "カート", "nav.tracking": "注文状況",
    "announce": "全額前払い · Instagramでご注文 · 全国・海外発送",
    "btn.shop": "ネイルチップを見る", "btn.about": "ストーリー", "btn.book": "予約する", "btn.view": "詳細を見る",
    "btn.viewAll": "すべて見る", "btn.start": "カスタムデザインを始める", "btn.readMore": "続きを読む", "btn.follow": "Instagramをフォロー",
    "btn.addCart": "カートに入れる", "btn.buyNow": "今すぐ購入",
    "home.hero.eyebrow": "ネイルスタジオ & ネイルチップアトリエ",
    "home.hero.title": "小さなニュアンス、<br><em>ずっと好き。</em>",
    "home.hero.text": "日本と韓国のニュアンスネイルから生まれた、手作りのネイルチップとスタジオネイル。やわらかく、シンプルに、あなただけのために。",
    "home.featured.eyebrow": "注目のコレクション", "home.featured.title": "今季の新作",
    "home.cat.eyebrow": "カテゴリーから探す", "home.cat.title": "あなたらしいネイルを",
    "home.cat.sets": "ネイルチップセット", "home.cat.sets.d": "アトリエで手作りした10枚セット。",
    "home.cat.custom": "カスタムネイル", "home.cat.custom.d": "イメージを送るだけ。あなただけのデザインを。",
    "home.cat.studio": "ネイルスタジオ", "home.cat.studio.d": "静かなスタジオでのケアをご予約ください。",
    "home.about.eyebrow": "ブランドについて", "home.about.title": "小さなディテールに、愛を込めて",
    "home.about.text": "Just.hiは、ジェルの透明感、やわらかなグラデーション、手で置いた小さなチャーム——そんな静かなディテールへの愛から生まれました。すべてのセットはスタジオで手作業で仕上げています。",
    "home.studio.eyebrow": "ネイルスタジオ", "home.studio.title": "あなただけの、穏やかな場所",
    "home.studio.text": "やさしいケアからシグネチャーの3Dアートまで。オンラインで予約し、デザインを事前に選べます。",
    "home.custom.eyebrow": "カスタムネイル体験", "home.custom.title": "あなたのアイデアを、私たちの手で",
    "home.custom.s1": "イメージをアップロード", "home.custom.s2": "リクエストをカスタマイズ", "home.custom.s3": "予約する",
    "home.journal.eyebrow": "ジャーナル", "home.journal.title": "ストーリー & インスピレーション",
    "home.ig.eyebrow": "@just.hinail", "home.ig.title": "毎日のニュアンスをフォロー",
    "footer.about": "日本・韓国ニュアンスネイルのスタジオ。手作りネイルチップ、カスタムデザイン、スタジオネイル。",
    "footer.shop": "ショップ", "footer.help": "ヘルプ", "footer.policy": "ポリシー", "footer.contact": "お問い合わせ",
    "footer.p.buy": "購入について", "footer.p.ship": "配送について", "footer.p.return": "返品について", "footer.p.privacy": "プライバシーポリシー",
    "footer.newsletter": "新作情報をいち早く", "footer.subscribe": "登録",
    "page.studio": "メニュー & ご予約", "page.tip": "デザイン済みネイルチップ", "page.custom": "カスタムネイルデザイン",
    "page.journal": "ニュース・知識・インスピレーション", "page.contact": "お問い合わせ & FAQ", "page.about": "私たちのストーリー",
  },
};

const LANGS = [["vi", "VI"], ["en", "EN"], ["ja", "JP"]];

function getLang() { return STORE_LS.getItem("jh_lang") || "vi"; }

function applyLang(lang) {
  document.documentElement.lang = lang === "ja" ? "ja" : lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (!el.dataset.i18nVi) el.dataset.i18nVi = el.innerHTML;
    const key = el.dataset.i18n;
    const t = lang !== "vi" && I18N[lang] && I18N[lang][key];
    el.innerHTML = t || el.dataset.i18nVi;
  });
  document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
}

function setLang(lang) { STORE_LS.setItem("jh_lang", lang); applyLang(lang); }
