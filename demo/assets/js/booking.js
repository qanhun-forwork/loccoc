/* ==========================================================
   Booking engine — lịch, khung giờ, chống đặt trùng, upload ảnh.
   Dùng chung cho booking.html và custom-nail.html.
   (Bản demo lưu localStorage — bản thật sẽ nối API/backend.)
   ========================================================== */

const Booking = {
  all() { return DB.get("bookings", []); },
  save(list) { DB.set("bookings", list); },
  add(b) {
    const list = Booking.all();
    if (Booking.isTaken(b.date, b.time)) return null;            // chống đặt trùng
    b.id = "BK-" + String(Date.now()).slice(-6);
    b.createdAt = new Date().toISOString();
    b.status = "pending";
    list.push(b); Booking.save(list);
    return b;
  },
  /* Khung giờ đã có lịch (không tính lịch đã huỷ) + lịch kín mô phỏng */
  taken(date) {
    const set = new Set(Booking.all().filter((b) => b.date === date && b.status !== "cancelled").map((b) => b.time));
    TIME_SLOTS.forEach((t) => { if (demoBusy(date, t)) set.add(t); });
    return set;
  },
  isTaken(date, time) { return Booking.taken(date).has(time); },
};

/* Lịch kín mô phỏng: cố định theo ngày để demo trông như thật */
function demoBusy(date, time) {
  let h = 0; for (const c of date + time) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 4 === 0;
}
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const viDate = (iso) => new Date(iso + "T00:00").toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/* ---------- Calendar ---------- */
function mountCalendar(el, state, onPick) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const maxDate = new Date(today); maxDate.setDate(maxDate.getDate() + 60);
  let view = state.date ? new Date(state.date + "T00:00") : new Date(today);
  view.setDate(1);
  function draw() {
    const y = view.getFullYear(), m = view.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7; // T2 đầu tuần
    const days = new Date(y, m + 1, 0).getDate();
    const prevOk = new Date(y, m, 1) > today;
    const nextOk = new Date(y, m + 1, 1) <= maxDate;
    let cells = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => `<span class="dow">${d}</span>`).join("");
    cells += "<span></span>".repeat(first);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d); const iso = isoDate(dt);
      const full = Booking.taken(iso).size >= TIME_SLOTS.length;
      const dis = dt < today || dt > maxDate || full;
      cells += `<button type="button" data-d="${iso}" ${dis ? "disabled" : ""} class="${iso === state.date ? "sel" : ""} ${dt.getTime() === today.getTime() ? "today" : ""}" ${full ? 'title="Đã kín lịch"' : ""}>${d}</button>`;
    }
    el.innerHTML = `<div class="cal">
      <div class="cal-head"><button type="button" data-nav="-1" ${prevOk ? "" : "disabled"} aria-label="Tháng trước">‹</button>
      <b>${view.toLocaleDateString("vi-VN", { month: "long", year: "numeric" })}</b>
      <button type="button" data-nav="1" ${nextOk ? "" : "disabled"} aria-label="Tháng sau">›</button></div>
      <div class="cal-grid">${cells}</div></div>`;
    $$("[data-nav]", el).forEach((b) => (b.onclick = () => { view.setMonth(view.getMonth() + +b.dataset.nav); draw(); }));
    $$("[data-d]", el).forEach((b) => (b.onclick = () => { state.date = b.dataset.d; state.time = null; draw(); onPick(); }));
  }
  draw();
  return draw;
}

function mountSlots(el, state, onPick) {
  if (!state.date) { el.innerHTML = `<p class="muted">Chọn ngày trước để xem khung giờ còn trống.</p>`; return; }
  const taken = Booking.taken(state.date);
  const now = new Date();
  const isToday = state.date === isoDate(now);
  el.innerHTML = `<p class="small" style="margin-bottom:12px"><b>${viDate(state.date)}</b></p>
    <div class="slots">${TIME_SLOTS.map((t) => {
      const [hh, mm] = t.split(":").map(Number);
      const past = isToday && (hh * 60 + mm) <= now.getHours() * 60 + now.getMinutes() + 60;
      const busy = taken.has(t);
      return `<button type="button" data-t="${t}" class="${state.time === t ? "sel" : ""}" ${busy || past ? "disabled" : ""}>${t}${busy ? "<small>Đã kín</small>" : past ? "<small>Đã qua</small>" : ""}</button>`;
    }).join("")}</div>
    <p class="muted small" style="margin-top:12px">Khung giờ gạch ngang đã có khách xác nhận — hệ thống không cho phép đặt trùng.</p>`;
  $$("[data-t]", el).forEach((b) => (b.onclick = () => { state.time = b.dataset.t; mountSlots(el, state, onPick); onPick(); }));
}

/* ---------- Upload ảnh tham khảo ---------- */
const ACCEPT = ["image/jpeg", "image/png", "image/webp"];
function compressImage(file, max = 720) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = img.width * s; c.height = img.height * s;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = rej; img.src = r.result;
    };
    r.onerror = rej; r.readAsDataURL(file);
  });
}

function mountUploader(el, list, onChange, { max = 8 } = {}) {
  el.innerHTML = `
    <label class="dropzone" id="dz">
      ${IC.upload}
      <p><b>Kéo & thả ảnh vào đây</b> hoặc bấm để chọn từ thiết bị</p>
      <p class="muted small">JPG, JPEG, PNG, WEBP · tối đa ${max} ảnh</p>
      <input type="file" accept=".jpg,.jpeg,.png,.webp" multiple hidden id="dzInput">
    </label>
    <input type="file" accept=".jpg,.jpeg,.png,.webp" hidden id="dzReplace">
    <div class="uploads" id="upList"></div>`;
  const dz = $("#dz", el), input = $("#dzInput", el), rep = $("#dzReplace", el);
  let replaceIdx = -1;
  async function addFiles(files, replaceAt = -1) {
    for (const f of files) {
      if (!ACCEPT.includes(f.type)) { toast(`“${esc(f.name)}” không đúng định dạng (JPG, PNG, WEBP)`); continue; }
      if (replaceAt < 0 && list.length >= max) { toast(`Tối đa ${max} ảnh`); break; }
      const src = await compressImage(f);
      if (replaceAt >= 0) list[replaceAt].src = src; else list.push({ src, note: "", name: f.name });
    }
    draw(); onChange();
  }
  function draw() {
    $("#upList", el).innerHTML = list.map((u, i) => `
      <div class="up-item">
        <img src="${u.src}" alt="Ảnh tham khảo ${i + 1}">
        <div class="up-actions"><button type="button" data-rep="${i}" title="Thay ảnh" aria-label="Thay ảnh">${IC.upload}</button><button type="button" data-del="${i}" title="Xoá" aria-label="Xoá ảnh">${IC.close}</button></div>
        <input type="text" placeholder="Ghi chú cho ảnh…" value="${esc(u.note)}" data-note="${i}">
      </div>`).join("");
    $$("[data-del]", el).forEach((b) => (b.onclick = () => { list.splice(+b.dataset.del, 1); draw(); onChange(); }));
    $$("[data-rep]", el).forEach((b) => (b.onclick = () => { replaceIdx = +b.dataset.rep; rep.click(); }));
    $$("[data-note]", el).forEach((i) => (i.oninput = () => { list[+i.dataset.note].note = i.value; onChange(); }));
  }
  input.onchange = () => { addFiles([...input.files]); input.value = ""; };
  rep.onchange = () => { if (rep.files[0]) addFiles([rep.files[0]], replaceIdx); rep.value = ""; };
  ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add("drag"); }));
  ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove("drag"); }));
  dz.addEventListener("drop", (e) => addFiles([...e.dataTransfer.files]));
  draw();
}

/* ---------- Wizard helper ---------- */
function Wizard(root, { steps, onShow }) {
  let cur = 0;
  const panels = $$(".wz-panel", root), prog = $(".progress", root);
  prog.innerHTML = steps.map((s) => `<li>${s}</li>`).join("");
  function show(i) {
    cur = i;
    panels.forEach((p, k) => p.classList.toggle("active", k === i));
    $$("li", prog).forEach((li, k) => { li.className = k < i ? "done" : k === i ? "current" : ""; });
    onShow && onShow(i);
    const top = root.getBoundingClientRect().top + scrollY - 110;
    if (scrollY > top) scrollTo({ top, behavior: "smooth" });
  }
  show(0);
  return { show, next: () => show(Math.min(cur + 1, panels.length - 1)), prev: () => show(Math.max(cur - 1, 0)), get index() { return cur; } };
}

/* Tải file .ics để thêm vào lịch */
function downloadICS(b, title) {
  const [y, m, d] = b.date.split("-"); const [hh, mm] = b.time.split(":");
  const start = `${y}${m}${d}T${hh}${mm}00`;
  const end = new Date(+y, +m - 1, +d, +hh, +mm + (b.duration || 90));
  const pad = (n) => String(n).padStart(2, "0");
  const endS = `${end.getFullYear()}${pad(end.getMonth() + 1)}${pad(end.getDate())}T${pad(end.getHours())}${pad(end.getMinutes())}00`;
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Just.hi nail//VI", "BEGIN:VEVENT", `UID:${b.id}@justhinail`, `DTSTART:${start}`, `DTEND:${endS}`,
    `SUMMARY:${title} — Just.hi nail`, `LOCATION:${STORE.address}`, `DESCRIPTION:Mã lịch hẹn ${b.id}. Trạng thái: chờ xác nhận.`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = `justhi-${b.id}.ics`; a.click();
}
