// Ganti nomor WhatsApp di sini (format 62...). Nomor di index.html juga perlu diganti.
const NOMOR = "628979672289";
const wa = teks => `https://wa.me/${NOMOR}?text=${encodeURIComponent(teks)}`;
const $ = id => document.getElementById(id);
const titik = n => String(n).replace(/\B(?=(\d{3})+$)/g, ".");
const tenang = matchMedia("(prefers-reduced-motion:reduce)").matches;
document.documentElement.classList.add("js");
document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); });

/* Menu HP */
const menu = $("menu"), nav = $("nav");
function bukaMenu(ya) { nav.classList.toggle("buka", ya); menu.setAttribute("aria-expanded", ya); menu.textContent = ya ? "Tutup" : "Menu"; }
menu.addEventListener("click", () => bukaMenu(!nav.classList.contains("buka")));
nav.addEventListener("click", e => { if (e.target.closest("a")) bukaMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("buka")) { bukaMenu(false); menu.focus(); } });

/* Panel logo terbuka mengikuti gulir */
const hero = $("hero"), panggung = $("panggung");
let antre = false;
function lipat() {
  antre = false;
  let p;
  if (innerWidth > 820) { const r = hero.getBoundingClientRect(); p = -(r.top - 76) / (r.height - innerHeight) * 1.25; }
  else { const s = panggung.getBoundingClientRect(); p = (innerHeight * .5 - (s.top + s.height * .5)) / (innerHeight * .3) + .35; }
  p = Math.min(1, Math.max(0, p));
  panggung.style.setProperty("--p", (p * p * (3 - 2 * p)).toFixed(3));
}
const minta = () => { if (!antre) { antre = true; requestAnimationFrame(lipat); } };
if (tenang) panggung.style.setProperty("--p", 1);
else {
  addEventListener("scroll", minta, { passive: true }); addEventListener("resize", minta); lipat();
  if (matchMedia("(hover:hover)").matches) hero.addEventListener("pointermove", e => {
    panggung.style.setProperty("--mx", (e.clientX / innerWidth - .5).toFixed(3));
    panggung.style.setProperty("--my", (e.clientY / innerHeight - .5).toFixed(3));
  });
}

/* Video. jenis: "ai" atau "asli". Berkas: video/NAMA.mp4, NAMA-loop.mp4, NAMA.jpg */
const VIDEO = [
  ["clay", "ai", "Animasi clay, tangan ajaib", "Cerita pendek tanpa syuting"],
  ["domino", "asli", "Pizza topping abon", "Konten review makanan"],
  ["prediksi", "ai", "Prediksi 2027", "Iklan jasa tarot"],
  ["timezone", "asli", "Promo tempat bermain", "Konten review tempat"],
  ["weluvunited", "ai", "Kampanye suporter MU", "Animasi gaya komik"],
  ["dange", "asli", "Pertama kali makan dange", "Konten jajanan tradisional"],
  ["aneurisma", "ai", "Aneurisma otak", "Animasi penjelasan medis"],
  ["yeehaw", "asli", "Tarot di acara Yeehaw", "Liputan acara"],
  ["buku", "ai", "Buku prediksi", "Iklan 10 detik"],
  ["kfc", "asli", "Promo ayam goreng", "Konten review promo"]
];
const SEGITIGA = '<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M6 4.5 35 22 6 39.5z" fill="#FFB400" stroke="#FFB400" stroke-width="5" stroke-linejoin="round"/></svg>';
const rel = $("rel");
rel.innerHTML = VIDEO.map(([n, j, judul, ket]) => `<li data-j="${j}"${n === "aneurisma" ? ' class="lebar"' : ""}><button type="button" data-v="${n}"><span class="gambar"><video class="loop" src="video/${n}-loop.mp4" poster="video/${n}.jpg" width="360" height="640" muted loop playsinline preload="none"></video>${SEGITIGA}</span><strong>${judul}</strong><small>${ket}</small></button></li>`).join("");

let berhenti = tenang;
const terlihat = new Set(), semuaLoop = document.querySelectorAll("video.loop");
const jalankan = v => { if (!berhenti && terlihat.has(v)) v.play().catch(() => {}); else v.pause(); };
const pantau = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) terlihat.add(e.target); else terlihat.delete(e.target); jalankan(e.target); }), { threshold: .35 });
semuaLoop.forEach(v => { v.muted = true; pantau.observe(v); });
const henti = $("henti");
function tulisHenti() { henti.textContent = berhenti ? "Jalankan gerakan" : "Hentikan gerakan"; }
henti.addEventListener("click", () => { berhenti = !berhenti; tulisHenti(); semuaLoop.forEach(jalankan); });
tulisHenti();

document.querySelectorAll(".saring button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".saring button").forEach(x => x.setAttribute("aria-pressed", x === b));
  rel.querySelectorAll("li").forEach(li => { li.hidden = b.dataset.f !== "semua" && li.dataset.j !== b.dataset.f; });
  rel.scrollTo({ left: 0 });
}));
const halus = tenang ? "auto" : "smooth";
document.querySelectorAll(".rel-atur .geser").forEach(b => b.addEventListener("click", () => rel.scrollBy({ left: b.dataset.arah * rel.clientWidth * .7, behavior: halus })));

const putar = $("putar"), pv = $("putarVideo"), pesanV = $("putarPesan");
let pemicu;
rel.addEventListener("click", e => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  pemicu = b;
  $("putarJudul").textContent = b.querySelector("strong").textContent;
  pesanV.textContent = "Memuat video...";
  const lebar = b.parentNode.classList.contains("lebar");
  pv.width = lebar ? 1280 : 720; pv.height = lebar ? 720 : 1280;
  pv.poster = `video/${b.dataset.v}.jpg`; pv.src = `video/${b.dataset.v}.mp4`;
  semuaLoop.forEach(v => v.pause());
  putar.showModal(); pv.play().catch(() => {});
});
pv.addEventListener("loadeddata", () => { pesanV.textContent = ""; });
pv.addEventListener("error", () => { if (pv.getAttribute("src")) pesanV.textContent = "Videonya gagal dimuat. Periksa internetmu, lalu buka lagi."; });
$("tutup").addEventListener("click", () => putar.close());
putar.addEventListener("click", e => { if (e.target === putar) putar.close(); });
putar.addEventListener("close", () => { pv.pause(); pv.removeAttribute("src"); pv.load(); pesanV.textContent = ""; semuaLoop.forEach(jalankan); if (pemicu) pemicu.focus(); });

/* Carousel contoh */
const PANAH = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
document.querySelectorAll("[data-pos]").forEach(pos => {
  const jalur = pos.querySelector(".slide-jalur"), n = jalur.children.length;
  const atur = document.createElement("div"); atur.className = "pos-atur";
  atur.innerHTML = `<button type="button" class="geser" aria-label="Slide sebelumnya">${PANAH("M15 4 7 12l8 8")}</button><button type="button" class="geser" aria-label="Slide berikutnya">${PANAH("m9 4 8 8-8 8")}</button><span aria-live="polite"></span>`;
  pos.append(atur);
  const [kiri, kanan] = atur.querySelectorAll("button"), teks = atur.querySelector("span");
  const kini = () => Math.round(jalur.scrollLeft / jalur.clientWidth);
  const tulis = () => { const i = kini(); teks.textContent = `${i + 1} dari ${n}`; kiri.disabled = i === 0; kanan.disabled = i === n - 1; };
  const ke = i => jalur.scrollTo({ left: i * jalur.clientWidth, behavior: halus });
  kiri.addEventListener("click", () => ke(kini() - 1)); kanan.addEventListener("click", () => ke(kini() + 1));
  jalur.addEventListener("scroll", tulis, { passive: true }); tulis();
});

/* Judul terbuka seperti panel, dan halaman web contoh bergulir sendiri di HP */
const buka = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("buka"); buka.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll("[data-lipat]").forEach(h => buka.observe(h));
if (matchMedia("(hover:none)").matches) {
  const gulir = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("jalan", e.isIntersecting && !berhenti)), { threshold: .8 });
  document.querySelectorAll(".situs a").forEach(a => gulir.observe(a));
}

/* Aplikasi konsep Cukurin */
const LAYANAN = [["Potong rambut", 35000, "30 menit"], ["Potong dan keramas", 45000, "40 menit"], ["Cukur jenggot", 25000, "20 menit"], ["Paket ayah dan anak", 65000, "60 menit"]];
const JAM = ["10.00", "10.30", "11.00", "13.00", "13.30", "14.00", "16.00", "16.30", "19.00"], PENUH = ["10.30", "13.00", "16.30"];
const hpLayar = $("hpLayar"), hpBalik = $("hpBalik");
let tahap = 0, lay = 0, jam = "";
function gambarHp(fokus) {
  hpBalik.hidden = tahap === 0;
  if (tahap === 0) hpLayar.innerHTML = `<h4>Mau diapakan rambutnya?</h4>${LAYANAN.map(([n, h, w], i) => `<button type="button" class="lay" data-i="${i}"><span>${n}<small>${w}</small></span><span>Rp${titik(h)}</span></button>`).join("")}`;
  if (tahap === 1) hpLayar.innerHTML = `<h4>Datang jam berapa?</h4><div class="jam">${JAM.map(j => `<button type="button" data-jam="${j}" aria-pressed="${j === jam}"${PENUH.includes(j) ? " disabled" : ""}>${j}</button>`).join("")}</div><p class="kata">Jam yang dicoret sudah penuh.</p><button type="button" class="btn" data-ambil${jam ? "" : " disabled"}>${jam ? `Ambil jam ${jam}` : "Pilih jam dulu"}</button>`;
  if (tahap === 2) hpLayar.innerHTML = `<div class="tiket">Tiket kamu<b>${jam}</b>${LAYANAN[lay][0]}<br>Rp${titik(LAYANAN[lay][1])}, bayar di tempat</div><p class="kata">Ini aplikasi contoh, jadi belum ada kursi yang benar-benar dipesan.</p><button type="button" class="btn" data-ulang>Coba dari awal</button>`;
  if (fokus) hpLayar.querySelector(fokus).focus({ preventScroll: true });
}
hpLayar.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.i) { lay = +b.dataset.i; jam = ""; tahap = 1; gambarHp("button"); }
  else if (b.dataset.jam) { jam = b.dataset.jam; gambarHp(`[data-jam="${jam}"]`); }
  else if ("ambil" in b.dataset) { tahap = 2; gambarHp("button"); }
  else { tahap = 0; jam = ""; gambarHp("button"); }
});
hpBalik.addEventListener("click", () => { tahap--; gambarHp("button"); });
gambarHp();

/* Nota */
const paket = $("paket"), nota = $("nota");
const barHp = document.createElement("a");
barHp.className = "bar-hp"; barHp.href = "#nota"; barHp.innerHTML = "<span></span><span>Lihat nota</span>";
document.body.append(barHp);
let tampil = 500000, putaran = 0;
function hitungNaik(ke) {
  const id = ++putaran, dari = tampil, mulai = performance.now();
  const tulis = n => { tampil = n; $("total").textContent = "Rp" + titik(n); };
  if (tenang || dari === ke) return tulis(ke);
  (function langkah(t) {
    if (id !== putaran) return;
    const k = Math.min(1, Math.max(0, (t - mulai) / 420));
    tulis(k === 1 ? ke : Math.round((dari + (ke - dari) * (1 - (1 - k) ** 3)) / 1000) * 1000);
    if (k < 1) requestAnimationFrame(langkah);
  })(mulai);
}
const adaHarga = i => i.dataset.p !== "0";
function hitung() {
  const pilih = [...paket.querySelectorAll("input:checked")];
  const total = pilih.reduce((t, i) => t + Number(i.dataset.p), 0), adaTanya = !pilih.every(adaHarga);
  $("notaIsi").innerHTML = pilih.length
    ? pilih.map(i => `<li><span>${i.dataset.n}</span><b>${adaHarga(i) ? titik(i.dataset.p) : "Tanya harga"}</b></li>`).join("")
    : "<li>Belum ada yang dicentang. Pilih layanan di daftar.</li>";
  $("catat").hidden = !adaTanya;
  hitungNaik(total);
  barHp.firstChild.textContent = "Rp" + titik(total);
  $("notaWa").href = wa(pilih.length
    ? `Halo Magna Studio, saya mau pesan:\n${pilih.map(i => `- ${i.dataset.n}, ${adaHarga(i) ? "Rp" + titik(i.dataset.p) : "tanya harga"}`).join("\n")}\nJumlah: Rp${titik(total)}${adaTanya ? " (belum termasuk yang tanya harga)" : ""}`
    : "Halo Magna Studio, mau tanya-tanya dulu.");
}
paket.addEventListener("change", e => {
  // Pilihan sejenis (misalnya Hemat dan Lengkap) saling menggantikan
  if (e.target.checked) paket.querySelectorAll(`[data-g="${e.target.dataset.g}"]`).forEach(i => { if (i !== e.target) i.checked = false; });
  hitung();
});
hitung();
let diDaftar = false, diNota = false;
const aturBar = () => barHp.classList.toggle("on", diDaftar && !diNota);
new IntersectionObserver(([e]) => { diDaftar = e.isIntersecting; aturBar(); }, { rootMargin: "-30% 0px -30% 0px" }).observe(paket);
new IntersectionObserver(([e]) => { diNota = e.isIntersecting; aturBar(); }).observe(nota);
