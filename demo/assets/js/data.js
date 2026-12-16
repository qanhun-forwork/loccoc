/* ==========================================================
   Just.hi nail — Dữ liệu demo (sản phẩm, dịch vụ, bài viết, FAQ)
   Sửa nội dung tại đây; các trang tự cập nhật theo.
   ========================================================== */

const STORE = {
  name: "Just.hi nail",
  tagline: "Japanese & Korean Nail Nuance",
  phone: "0967 829 422",
  phoneRaw: "84967829422",
  email: "hello@justhinail.vn",            // TODO: thay email thật
  address: "Địa chỉ Studio — đang cập nhật", // TODO: thay địa chỉ thật
  hours: [
    ["Thứ 2 – Thứ 6", "09:30 – 20:30"],
    ["Thứ 7 – Chủ nhật", "09:00 – 21:00"],
  ],
  social: {
    instagram: "https://www.instagram.com/just.hinail/",
    facebook: "https://www.facebook.com/profile.php?id=61575218960704&locale=vi_VN",
    tiktok: "https://www.tiktok.com/@just.hinail_artwork?lang=vi-VN",
    threads: "https://www.threads.com/@just.hinail?hl=vi",
    pinterest: "https://www.pinterest.com/lanhthihuyentrang/",
    whatsapp: "https://wa.me/84967829422",
  },
  igHandle: "just.hinail",
  igDM: "https://ig.me/m/just.hinail",
  bank: { name: "Ngân hàng — đang cập nhật", account: "0000 0000 0000", holder: "JUST HI NAIL" }, // TODO
};

const COLLECTIONS = [
  { id: "winter",   name: "Mùa Đông",    en: "Winter Collection", ja: "ウィンター", img: "assets/img/products/ash-1.jpg",
    desc: "Gam xám tro, mận chín và nâu cacao — ấm áp như một chiếc áo len giữa mùa lạnh." },
  { id: "floral",   name: "Hoa",         en: "Floral",            ja: "フラワー",   img: "assets/img/stock/nails-bloom.jpg",
    desc: "Những đoá hoa nhỏ nở trên đầu ngón tay, nhẹ nhàng và đầy nữ tính." },
  { id: "japanese", name: "Nuance Nhật", en: "Japanese Nuance",   ja: "ニュアンスネイル", img: "assets/img/stock/nails-nude-silk.jpg",
    desc: "Tinh giản, trong trẻo, chơi với ánh sáng và độ trong của gel." },
  { id: "korean",   name: "Inspo Hàn",   en: "Korean Inspo",      ja: "韓国インスピレーション", img: "assets/img/stock/nails-milk-lilac.jpg",
    desc: "Pastel sữa, charm xinh và những chi tiết dễ thương kiểu Seoul." },
];

const FILTERS = {
  style:  [["japanese","Japanese Nuance"],["korean","Korean Nuance"],["minimalist","Minimalist"]],
  color:  [["nude","Nude","#E8D5C4"],["pink","Hồng","#E9B8BE"],["brown","Nâu","#7A5547"],["grey","Xám","#9A9894"],
           ["plum","Mận","#6E4A55"],["white","Trắng","#F4F1EC"],["red","Đỏ","#B8323C"],["lilac","Tím pastel","#C9BEDD"],["black","Đen","#2E2C2B"]],
  shape:  [["oval","Oval"],["almond","Almond"],["square","Square"],["short-round","Short Round"]],
  length: [["short","Short"],["medium","Medium"],["long","Long"]],
};

const SHAPES_INFO = [
  { id: "oval", name: "Oval", desc: "Bo tròn mềm, giúp ngón tay thon dài." },
  { id: "almond", name: "Almond", desc: "Hình hạt hạnh nhân, thanh lịch và nữ tính." },
  { id: "square", name: "Square", desc: "Đầu vuông hiện đại, cá tính." },
  { id: "short-round", name: "Short Round", desc: "Ngắn, bo tròn — gọn gàng cho mỗi ngày." },
];

/* Bảng size (mm) — ngón cái, trỏ, giữa, áp út, út */
const SIZE_CHART = [
  { size: "XS", mm: [14, 10, 11, 10, 7] },
  { size: "S",  mm: [15, 11, 12, 11, 8] },
  { size: "M",  mm: [16, 12, 13, 12, 9] },
  { size: "L",  mm: [17, 13, 14, 13, 10] },
];

const PRODUCTS = [
  {
    id: "cocoa-rose", sku: "JH-W01", name: "Cocoa Rosé", collection: "winter",
    price: 390000, status: "new", featured: true,
    style: ["korean"], color: ["brown", "pink"], shape: "short-round", length: "short",
    nails: 10, leadTime: "3 – 5 ngày",
    images: ["assets/img/products/cocoa-1.jpg","assets/img/products/cocoa-4.jpg","assets/img/products/cocoa-3.jpg","assets/img/products/cocoa-tray.jpg","assets/img/products/cocoa-5.jpg"],
    desc: "Hoa hồng nổi 3D trên nền nâu cacao, xen kẽ ombre hồng kẻ ô và chấm tim đỏ — một bức thư tình nhỏ cho mùa đông.",
    material: "Gel cao cấp Hàn Quốc, tip mềm trong suốt, charm & hoa đắp thủ công",
  },
  {
    id: "merry-little-things", sku: "JH-W02", name: "Merry Little Things", collection: "winter",
    price: 350000, status: "new", featured: true,
    style: ["korean"], color: ["pink", "white"], shape: "oval", length: "short",
    nails: 10, leadTime: "3 – 5 ngày",
    images: ["assets/img/products/merry-1.jpg","assets/img/products/merry-2.jpg","assets/img/products/merry-3.jpg","assets/img/products/merry-4.jpg"],
    desc: "Cây thông nhỏ, kẹo gậy, nơ hồng và ngôi sao vàng — Giáng sinh dịu dàng gói gọn trên mười đầu ngón tay.",
    material: "Gel cao cấp, nhũ vàng, vẽ tay chi tiết",
  },
  {
    id: "winter-ash", sku: "JH-W03", name: "Winter Ash", collection: "winter",
    price: 450000, status: "best", featured: true,
    style: ["japanese"], color: ["grey", "plum"], shape: "oval", length: "short",
    nails: 10, leadTime: "4 – 6 ngày",
    images: ["assets/img/products/ash-1.jpg","assets/img/products/ash-2.jpg","assets/img/products/ash-3.jpg","assets/img/products/ash-5.jpg","assets/img/products/packaging.jpg"],
    desc: "Xám tro, mận khói và trắng sữa; kẻ caro, mắt mèo, hạt kim loại và hoạ tiết thêu chữ thập — chất liệu của một chiếc khăn len.",
    material: "Gel mắt mèo, hạt kim loại, sticker thêu, tip mềm",
  },
  {
    id: "milk-lilac", sku: "JH-K01", name: "Milk Lilac", collection: "korean",
    price: 320000, status: "instock", featured: true,
    style: ["korean"], color: ["lilac", "white"], shape: "oval", length: "short",
    nails: 10, leadTime: "3 – 5 ngày",
    images: ["assets/img/stock/nails-milk-lilac.jpg"],
    desc: "Tím sữa pastel phối trắng ngà và nhũ bạc — ngọt ngào như một ly milk tea.",
    material: "Gel sữa, nhũ bạc mịn", demo: true,
  },
  {
    id: "nude-silk", sku: "JH-J01", name: "Nude Silk", collection: "japanese",
    price: 290000, status: "instock", featured: false,
    style: ["japanese", "minimalist"], color: ["nude"], shape: "almond", length: "medium",
    nails: 10, leadTime: "2 – 4 ngày",
    images: ["assets/img/stock/nails-nude-silk.jpg"],
    desc: "Màu nude trong như lụa, bóng nhẹ — tinh giản đúng tinh thần nuance Nhật.",
    material: "Gel thạch trong, top bóng", demo: true,
  },
  {
    id: "peach-mochi", sku: "JH-K02", name: "Peach Mochi", collection: "korean",
    price: 320000, status: "instock", featured: false,
    style: ["korean"], color: ["pink"], shape: "almond", length: "medium",
    nails: 10, leadTime: "3 – 5 ngày",
    images: ["assets/img/stock/nails-peach-mochi.jpg"],
    desc: "Hồng đào mềm như bánh mochi, phủ lì nhẹ cho cảm giác mịn màng.",
    material: "Gel hồng đào, top lì", demo: true,
  },
  {
    id: "snow-knit", sku: "JH-W04", name: "Snow Knit", collection: "winter",
    price: 280000, status: "soldout", featured: false,
    style: ["minimalist"], color: ["white", "nude"], shape: "short-round", length: "short",
    nails: 10, leadTime: "3 – 5 ngày",
    images: ["assets/img/stock/nails-snow-knit.jpg"],
    desc: "Trắng sữa và nude, đơn giản như tuyết đầu mùa trên một chiếc áo len.",
    material: "Gel sữa, top bóng", demo: true,
  },
  {
    id: "midnight-mirror", sku: "JH-J02", name: "Midnight Mirror", collection: "japanese",
    price: 380000, status: "instock", featured: false,
    style: ["japanese"], color: ["black", "grey"], shape: "almond", length: "medium",
    nails: 10, leadTime: "4 – 6 ngày",
    images: ["assets/img/stock/nails-midnight.jpg"],
    desc: "Đen khói, ánh gương và một chút đá — vẻ đẹp đêm Tokyo.",
    material: "Gel mắt mèo, bột tráng gương", demo: true,
  },
  {
    id: "bloom-in-hand", sku: "JH-F01", name: "Bloom in Hand", collection: "floral",
    price: 420000, status: "new", featured: true,
    style: ["korean"], color: ["pink"], shape: "almond", length: "long",
    nails: 10, leadTime: "5 – 7 ngày",
    images: ["assets/img/stock/nails-bloom.jpg"],
    desc: "Hồng phấn với hoa nhỏ vẽ tay — như đang cầm cả một bó hoa.",
    material: "Gel hồng, hoa vẽ tay & hoa khô", demo: true,
  },
  {
    id: "love-letter", sku: "JH-F02", name: "Love Letter", collection: "floral",
    price: 360000, status: "instock", featured: false,
    style: ["minimalist"], color: ["red"], shape: "almond", length: "medium",
    nails: 10, leadTime: "3 – 5 ngày",
    images: ["assets/img/stock/nails-red-love.jpg"],
    desc: "Đỏ rượu và nét chữ viết tay — một lời nhắn yêu thương gửi đến chính mình.",
    material: "Gel đỏ, vẽ chữ thủ công", demo: true,
  },
  {
    id: "sizing-kit", sku: "JH-SK01", name: "Sizing Kit", collection: null, accessory: true,
    price: 50000, status: "instock", featured: false,
    style: [], color: [], shape: null, length: null,
    nails: 24, leadTime: "1 – 2 ngày",
    images: ["assets/img/products/sampler-1.jpg"],
    desc: "Bộ thử size gồm 24 tip trơn đánh số, giúp bạn xác định chính xác size từng ngón trước khi đặt Nail Tip. Được trừ 50.000đ vào đơn Nail Tip tiếp theo.",
    material: "Tip trơn trong suốt đánh số 0 – 11",
  },
];

/* Dịch vụ tại Studio — dùng cho bảng giá & đặt lịch */
const SERVICE_GROUPS = [
  {
    id: "care", name: "Care", vi: "Chăm sóc móng",
    items: [
      { id: "basic-care", name: "Basic Care", vi: "Cắt da & sửa form", price: 80000, duration: 30, desc: "Làm sạch, cắt da, dũa form theo dáng mong muốn." },
      { id: "spa-care", name: "Spa Care", vi: "Chăm sóc chuyên sâu", price: 150000, duration: 45, desc: "Ngâm thảo mộc, tẩy tế bào chết, massage tay và dưỡng ẩm." },
      { id: "gel-off", name: "Gel Removal", vi: "Tháo gel / tháo móng", price: 50000, duration: 20, desc: "Tháo nhẹ nhàng, không mài mạnh, bảo vệ móng thật." },
    ],
  },
  {
    id: "gel", name: "Gel Color", vi: "Sơn gel",
    items: [
      { id: "one-color", name: "One Color", vi: "Sơn gel trơn", price: 180000, duration: 60, desc: "Một màu gel tuỳ chọn trong bảng màu theo mùa." },
      { id: "syrup", name: "Syrup / Jelly", vi: "Gel thạch – ombre", price: 250000, duration: 75, desc: "Hiệu ứng trong, loang nhẹ đặc trưng nuance Nhật." },
      { id: "cat-eye", name: "Cat-eye", vi: "Mắt mèo", price: 250000, duration: 75, desc: "Ánh từ tính lấp lánh, có thể phối nhiều lớp." },
      { id: "mirror", name: "Mirror / Chrome", vi: "Tráng gương", price: 280000, duration: 75, desc: "Bề mặt ánh gương bạc, vàng hoặc ngọc trai." },
    ],
  },
  {
    id: "art", name: "Nail Art", vi: "Thiết kế",
    items: [
      { id: "art-1", name: "Art Level 1", vi: "Thiết kế đơn giản", price: 280000, priceMax: 320000, duration: 90, desc: "Gel + 2–4 ngón vẽ/charm đơn giản." },
      { id: "art-2", name: "Art Level 2", vi: "Japanese / Korean Nuance", price: 350000, priceMax: 450000, duration: 120, desc: "Thiết kế full nuance: loang, đắp, charm, vẽ chi tiết." },
      { id: "art-3", name: "Art Level 3", vi: "3D & Signature", price: 500000, priceMax: 700000, duration: 150, desc: "Đắp nổi 3D, hoa, hạt, mẫu signature của Just.hi." },
    ],
  },
  {
    id: "extension", name: "Extension", vi: "Nối móng",
    items: [
      { id: "soft-gel", name: "Soft Gel Tips", vi: "Nối móng úp", price: 250000, duration: 75, desc: "Tip mềm, nhẹ tay, phù hợp dáng Almond / Oval." },
      { id: "gel-ext", name: "Gel Extension", vi: "Đắp gel tạo form", price: 320000, duration: 90, desc: "Tạo form tự nhiên bằng gel, bền và mỏng." },
    ],
  },
  {
    id: "custom", name: "Custom", vi: "Thiết kế riêng",
    items: [
      { id: "custom-design", name: "Custom Nail Design", vi: "Thiết kế Nail Tip theo yêu cầu", price: 0, label: "Tư vấn miễn phí", duration: 45, desc: "Gặp Just.hi để chốt ý tưởng, size và báo giá cho bộ Nail Tip riêng của bạn." },
    ],
  },
];

/* Dịch vụ nổi bật (có ảnh, mô tả chi tiết) */
const FEATURED_SERVICES = [
  { id: "art-2", img: "assets/img/products/ash-2.jpg",
    title: "Japanese & Korean Nuance", note: "Nên tháo gel cũ trước 1 ngày hoặc đặt kèm dịch vụ tháo gel." },
  { id: "spa-care", img: "assets/img/stock/studio-process.jpg",
    title: "Spa Care", note: "Không cần chuẩn bị. Phù hợp làm kèm bất kỳ dịch vụ sơn nào." },
  { id: "art-3", img: "assets/img/products/cocoa-4.jpg",
    title: "3D & Signature Art", note: "Gửi ảnh mẫu khi đặt lịch để Just.hi chuẩn bị nguyên liệu." },
  { id: "cat-eye", img: "assets/img/stock/nails-midnight.jpg",
    title: "Cat-eye & Mirror", note: "Lên màu đẹp nhất trên form móng Almond / Oval." },
];

const TIME_SLOTS = ["09:30", "11:00", "13:00", "14:30", "16:00", "17:30", "19:00"];

const BLOG_CATEGORIES = [
  { id: "trends", name: "Nail Trends & Inspiration" },
  { id: "care", name: "Nail Care & Knowledge" },
  { id: "tip", name: "Nail Tip & Custom Design" },
  { id: "studio", name: "Nail Studio & Experience" },
];

const ARTICLES = [
  {
    id: "japanese-nail-nuance", cat: "trends", date: "2026-12-10", author: "Just.hi Team", views: 1840, featured: true,
    title: "Japanese Nail Nuance là gì? 5 đặc trưng của phong cách móng Nhật",
    excerpt: "Trong trẻo, loang nhẹ và tinh giản — vì sao 'nuance nail' khiến cả Tokyo lẫn Seoul say mê?",
    img: "assets/img/stock/blog-sakura.jpg", related: ["nude-silk", "winter-ash", "midnight-mirror"],
    body: [
      ["p", "“Nuance” trong tiếng Nhật chỉ những sắc độ khác biệt rất nhỏ. Với nail, đó là phong cách chơi với độ trong, ánh sáng và các vệt màu loang tự nhiên thay vì hoạ tiết rõ nét."],
      ["h2", "1. Độ trong của gel"],
      ["p", "Gel thạch (syrup) được phủ nhiều lớp mỏng để tạo chiều sâu, giống như nhìn qua một viên kẹo đường."],
      ["h2", "2. Bảng màu trung tính"],
      ["p", "Xám tro, be sữa, nâu khói — những màu ‘không tên’ là linh hồn của nuance nail."],
      ["h3", "Gợi ý phối màu"],
      ["p", "Thử phối xám tro với mận khói như bộ Winter Ash, hoặc nude với một chút nhũ bạc."],
      ["h2", "3. Chất liệu bất ngờ"],
      ["p", "Hạt kim loại, sticker thêu, lá vàng — xuất hiện thật ít nhưng đúng chỗ."],
      ["h2", "4. Hoạ tiết ngẫu hứng"],
      ["p", "Không có hai móng giống nhau. Mỗi móng là một ‘mảnh’ của tổng thể."],
      ["h2", "5. Dáng móng ngắn, bo mềm"],
      ["p", "Oval hoặc Short Round giúp tổng thể nhẹ nhàng và dễ dùng hằng ngày."],
    ],
  },
  {
    id: "korean-winter-inspo", cat: "trends", date: "2026-12-04", author: "Just.hi Team", views: 2210, featured: true,
    title: "Inspo Hàn mùa đông: 7 mẫu nail len, mắt mèo và nơ xinh",
    excerpt: "Từ hoạ tiết áo len đến mắt mèo ánh bạc — tổng hợp những mẫu nail đang ‘gây sốt’ Seoul mùa này.",
    img: "assets/img/stock/nails-snow-knit.jpg", related: ["cocoa-rose", "merry-little-things", "snow-knit"],
    body: [
      ["p", "Mùa đông là mùa của những bộ móng ấm áp. Dưới đây là 7 ý tưởng Just.hi yêu thích nhất."],
      ["h2", "Hoạ tiết áo len (knit nail)"],
      ["p", "Đắp gel nổi tạo vân len, hợp với màu kem, xám và nâu cacao."],
      ["h2", "Mắt mèo ánh bạc"],
      ["p", "Một lớp mắt mèo mảnh trên nền trong tạo cảm giác như tuyết phản chiếu ánh đèn."],
      ["h2", "Nơ & charm"],
      ["p", "Nơ nhỏ, ngọc trai, ngôi sao — đặt ở 1–2 ngón là đủ."],
      ["h3", "Mẹo"],
      ["p", "Giữ các ngón còn lại thật tối giản để charm trở thành điểm nhấn."],
    ],
  },
  {
    id: "how-to-measure", cat: "tip", date: "2026-11-28", author: "Just.hi Team", views: 3120, featured: true,
    title: "Hướng dẫn đo size móng tại nhà chỉ với băng keo & thước",
    excerpt: "3 phút để có số đo chuẩn cho từng ngón — chìa khoá để bộ Nail Tip ôm khít và tự nhiên.",
    img: "assets/img/products/sampler-2.jpg", related: ["sizing-kit", "cocoa-rose", "winter-ash"],
    body: [
      ["p", "Một bộ Nail Tip đẹp đến mấy cũng sẽ kém tự nhiên nếu sai size. Hãy làm theo các bước dưới đây."],
      ["h2", "Bạn cần chuẩn bị"],
      ["p", "Băng keo trong, thước mm (hoặc thước dây), bút."],
      ["h2", "Các bước đo"],
      ["h3", "Bước 1"],
      ["p", "Dán băng keo ngang phần rộng nhất của móng, ép sát hai bên rìa."],
      ["h3", "Bước 2"],
      ["p", "Đánh dấu hai mép móng lên băng keo, gỡ ra và đo khoảng cách (mm)."],
      ["h3", "Bước 3"],
      ["p", "Lặp lại cho đủ 10 ngón, đối chiếu bảng size XS / S / M / L của Just.hi."],
      ["h2", "Nằm giữa hai size?"],
      ["p", "Chọn size lớn hơn rồi dũa nhẹ hai bên — hoặc đặt Sizing Kit để chắc chắn 100%."],
    ],
  },
  {
    id: "apply-remove-tips", cat: "tip", date: "2026-11-20", author: "Just.hi Team", views: 1510, featured: false,
    title: "Cách gắn & tháo Nail Tip đúng cách để dùng lại nhiều lần",
    excerpt: "Keo hay sticker? Tháo thế nào để không hại móng thật? Mọi điều bạn cần biết.",
    img: "assets/img/products/packaging.jpg", related: ["sizing-kit", "winter-ash"],
    body: [
      ["p", "Mỗi bộ Nail Tip của Just.hi đi kèm keo dán, sticker gel, dũa mini và que đẩy da."],
      ["h2", "Gắn Nail Tip"],
      ["p", "Vệ sinh móng, đẩy da, lau cồn; chọn đúng size; dùng keo (bền 2–3 tuần) hoặc sticker (1–5 ngày)."],
      ["h2", "Tháo Nail Tip"],
      ["p", "Ngâm tay nước ấm pha xà phòng 10 phút, dùng que gỗ nạy nhẹ từ hai bên. Không giật mạnh."],
      ["h2", "Bảo quản để dùng lại"],
      ["p", "Làm sạch keo còn sót, cất trong hộp kèm theo, tránh ánh nắng trực tiếp."],
    ],
  },
  {
    id: "nail-care-between", cat: "care", date: "2026-11-12", author: "Just.hi Team", views: 980, featured: false,
    title: "Chăm sóc móng thật giữa các lần làm nail",
    excerpt: "Dầu dưỡng, thời gian ‘nghỉ’ và những thói quen nhỏ giúp móng luôn khoẻ.",
    img: "assets/img/stock/blog-care.jpg", related: ["nude-silk"],
    body: [
      ["p", "Móng khoẻ là nền tảng cho mọi thiết kế đẹp."],
      ["h2", "Dưỡng ẩm mỗi ngày"],
      ["p", "Thoa dầu dưỡng viền móng trước khi ngủ, massage nhẹ 1 phút."],
      ["h2", "Cho móng nghỉ ngơi"],
      ["p", "Sau 2–3 lần sơn gel liên tục, hãy để móng ‘thở’ 1 tuần hoặc chuyển sang Nail Tip."],
      ["h2", "Đeo găng khi làm việc nhà"],
      ["p", "Chất tẩy rửa là kẻ thù số một của móng và da tay."],
    ],
  },
  {
    id: "afternoon-at-studio", cat: "studio", date: "2026-11-05", author: "Just.hi Team", views: 760, featured: false,
    title: "Một buổi chiều tại Just.hi Studio",
    excerpt: "Trà ấm, nhạc nhẹ và 90 phút chỉ dành cho bạn — trải nghiệm làm móng tại studio.",
    img: "assets/img/stock/studio-coffee.jpg", related: ["cocoa-rose"],
    body: [
      ["p", "Just.hi Studio được thiết kế như một góc nhỏ yên tĩnh giữa thành phố."],
      ["h2", "Trước buổi hẹn"],
      ["p", "Bạn gửi ảnh mẫu qua website, Just.hi chuẩn bị bảng màu và nguyên liệu phù hợp."],
      ["h2", "Trong buổi hẹn"],
      ["p", "Tư vấn dáng móng, chăm sóc, lên màu và thiết kế — kèm một tách trà mùa đông."],
      ["h2", "Sau buổi hẹn"],
      ["p", "Bảo hành bong tróc 5 ngày và hướng dẫn chăm sóc tại nhà."],
    ],
  },
  {
    id: "floral-on-fingertips", cat: "trends", date: "2026-10-28", author: "Just.hi Team", views: 1320, featured: false,
    title: "Hoa trên đầu ngón tay: câu chuyện bộ sưu tập Floral",
    excerpt: "Hoa khô, hoa vẽ tay và hoa đắp nổi — ba cách kể chuyện mùa xuân trên móng.",
    img: "assets/img/stock/blog-flowers.jpg", related: ["bloom-in-hand", "love-letter", "cocoa-rose"],
    body: [
      ["p", "Bộ sưu tập Floral bắt đầu từ một bó hoa nhỏ trên bàn làm việc của studio."],
      ["h2", "Hoa khô ép"],
      ["p", "Mỏng, trong và giữ nguyên màu tự nhiên của cánh hoa."],
      ["h2", "Hoa vẽ tay"],
      ["p", "Từng nét cọ mảnh, phù hợp phong cách Korean nuance."],
      ["h2", "Hoa đắp nổi 3D"],
      ["p", "Signature của Just.hi — như đoá hồng cacao trong bộ Cocoa Rosé."],
    ],
  },
];

const FAQ = [
  { group: "Nail Studio", items: [
    ["Làm sao để đặt lịch?", "Chọn dịch vụ tại trang Nail Studio → Book Now, chọn mẫu tham khảo, ngày giờ và điền thông tin. Just.hi sẽ liên hệ xác nhận trong vòng 2 giờ làm việc."],
    ["Chính sách huỷ / đổi lịch?", "Bạn có thể đổi hoặc huỷ lịch miễn phí trước 12 giờ. Huỷ sát giờ quá 2 lần, studio có thể yêu cầu đặt cọc cho lần sau."],
    ["Một buổi làm móng mất bao lâu?", "Từ 30 phút (chăm sóc) đến 150 phút (thiết kế 3D). Thời lượng dự kiến hiển thị ở từng dịch vụ."],
  ]},
  { group: "Nail Tip", items: [
    ["Chọn size như thế nào?", "Đo chiều ngang móng (mm) theo hướng dẫn và đối chiếu bảng size XS/S/M/L, hoặc nhập size riêng từng ngón. Nếu chưa chắc, hãy đặt Sizing Kit."],
    ["Cách sử dụng Nail Tip?", "Mỗi bộ kèm keo, sticker gel, dũa mini và hướng dẫn. Xem chi tiết tại bài viết “Cách gắn & tháo Nail Tip”."],
    ["Bảo quản thế nào?", "Làm sạch keo, cất trong hộp, tránh nắng và nhiệt độ cao. Bộ móng có thể dùng lại 3–5 lần."],
    ["Bao lâu nhận được hàng?", "Thời gian thực hiện 3–7 ngày tuỳ mẫu, cộng 1–3 ngày giao hàng nội địa. Quốc tế: liên hệ để được báo phí & thời gian."],
  ]},
  { group: "Custom Nail", items: [
    ["Quy trình đặt thiết kế riêng?", "Tải ảnh tham khảo → chọn dáng, độ dài, màu và mô tả → đặt lịch tư vấn. Just.hi sẽ gửi phác thảo & báo giá trước khi thực hiện."],
    ["Thời gian thực hiện?", "5–10 ngày sau khi chốt thiết kế, tuỳ độ phức tạp."],
    ["Gửi ảnh tham khảo bằng cách nào?", "Tải trực tiếp trên trang Custom Nail (JPG, PNG, WEBP), hoặc gửi qua Instagram @just.hinail."],
    ["Chính sách xác nhận thiết kế?", "Thiết kế chỉ được thực hiện khi bạn đồng ý phác thảo và hoàn tất thanh toán."],
  ]},
  { group: "Đơn hàng", items: [
    ["Phương thức thanh toán?", "Thanh toán trước 100% qua chuyển khoản ngân hàng. Khách quốc tế: PayPal / Wise (đang tích hợp)."],
    ["Chính sách vận chuyển?", "Nội thành 30.000đ, toàn quốc 40.000đ, miễn phí cho đơn từ 800.000đ. Quốc tế báo phí riêng."],
    ["Chính sách đổi trả?", "Đổi size miễn phí 1 lần trong 3 ngày nếu sản phẩm chưa sử dụng. Sản phẩm thiết kế riêng không áp dụng đổi trả."],
    ["Theo dõi đơn hàng ở đâu?", "Vào trang Theo dõi đơn hàng, nhập mã đơn và số điện thoại."],
  ]},
];

const COUPONS = { JUSTHI10: { type: "percent", value: 10, label: "Giảm 10%" }, HELLO50K: { type: "fixed", value: 50000, label: "Giảm 50.000đ" } };
const SHIPPING = [
  { id: "inner", name: "Nội thành", fee: 30000, eta: "1 – 2 ngày" },
  { id: "domestic", name: "Toàn quốc", fee: 40000, eta: "2 – 4 ngày" },
  { id: "intl", name: "Quốc tế", fee: 0, eta: "Báo phí riêng qua Instagram" },
  { id: "pickup", name: "Nhận tại Studio", fee: 0, eta: "Hẹn giờ qua Instagram" },
];
const FREE_SHIP_FROM = 800000;
