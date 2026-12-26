// Ganti nomor WhatsApp di sini (format 62...). Nomor di index.html juga perlu diganti.
const NOMOR = "628979672289";
const wa = teks => `https://wa.me/${NOMOR}?text=${encodeURIComponent(teks)}`;
const $ = id => document.getElementById(id);
const titik = n => String(n).replace(/\B(?=(\d{3})+$)/g, ".");
const tenang = matchMedia("(prefers-reduced-motion:reduce)").matches;
document.documentElement.classList.add("js");
document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); });

const halus = tenang ? "auto" : "smooth";

/* Menu: tandai bagian yang sedang dilihat */
const tabs = [...document.querySelectorAll('nav.lengket a[href^="#"]')], tabJalur = document.querySelector("nav.lengket .tab-in");
const bagian = tabs.map(t => document.querySelector(t.hash));
let aktif = -1;
function tandai() {
  if (!tabs.length) return;
  let i = bagian.findLastIndex(s => s.getBoundingClientRect().top < innerHeight * .4);
  if (i === aktif) return;
  aktif = i;
  tabs.forEach((t, k) => k === i ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current"));
  if (tabs[i]) tabJalur.scrollTo({ left: tabs[i].offsetLeft - tabJalur.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: tenang ? "auto" : "smooth" });
}

/* Tombol panah: kembali ke atas */
$("naik").addEventListener("click", () => { scrollTo({ top: 0, behavior: halus }); document.querySelector(".tab-logo").focus({ preventScroll: true }); });

/* Video layar penuh di beranda. Versi tegak untuk HP, versi lebar untuk laptop. */
const reel = $("reel");
if (reel) {
  const jeda = $("jeda"), sempit = matchMedia("(max-width:820px)");
  let distop = tenang;
  const mulai = () => { if (!distop) reel.play().catch(() => {}); };
  const pasang = () => { const n = sempit.matches ? "reel-hp" : "reel"; reel.poster = `video/${n}.jpg`; reel.src = `video/${n}.mp4`; mulai(); };
  const tulis = () => { jeda.classList.toggle("diam", reel.paused); jeda.setAttribute("aria-label", reel.paused ? "Putar video" : "Hentikan video"); };
  reel.addEventListener("play", tulis); reel.addEventListener("pause", tulis);
  jeda.addEventListener("click", () => { distop = !reel.paused; if (distop) reel.pause(); else mulai(); });
  sempit.addEventListener("change", pasang); pasang(); tulis();
  new IntersectionObserver(([e]) => { if (e.isIntersecting) mulai(); else reel.pause(); }).observe(reel);
}

/* Panel logo terbuka saat mendekati tengah layar */
const panggung = $("panggung");
let antre = false;
function gulir() {
  antre = false; tandai();
  document.body.classList.toggle("turun", scrollY > innerHeight * .8);
  if (tenang || !panggung) return;
  const s = panggung.getBoundingClientRect(), tengah = s.top + s.height / 2, awal = panggung.offsetTop + s.height / 2;
  const mulai = Math.min(awal, innerHeight), akhir = innerHeight * .46;
  const p = Math.min(1, Math.max(0, (mulai - tengah) / Math.max(120, mulai - akhir)));
  panggung.style.setProperty("--p", (p * p * (3 - 2 * p)).toFixed(3));
}
const minta = () => { if (!antre) { antre = true; requestAnimationFrame(gulir); } };
addEventListener("scroll", minta, { passive: true }); addEventListener("resize", minta); gulir();
if (!panggung) { /* hanya ada di beranda */ }
else if (tenang) panggung.style.setProperty("--p", 1);
else if (matchMedia("(hover:hover)").matches) panggung.parentNode.addEventListener("pointermove", e => {
  panggung.style.setProperty("--mx", (e.clientX / innerWidth - .5).toFixed(3));
  panggung.style.setProperty("--my", (e.clientY / innerHeight - .5).toFixed(3));
});

const daftarPilih = (el, isi, saat) => {
  el.innerHTML = isi.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${x[0]}<small>${x[1]}</small></button>`).join("");
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    el.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    saat(+b.dataset.i);
  });
};

/* Video pendek yang berputar sendiri selama terlihat */
let berhenti = tenang;
const terlihat = new Set(), semuaLoop = () => document.querySelectorAll("video.loop");
const jalankan = v => { if (!berhenti && terlihat.has(v)) v.play().catch(() => {}); else v.pause(); };
const pantau = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) terlihat.add(e.target); else terlihat.delete(e.target); jalankan(e.target); }), { threshold: .35 });
semuaLoop().forEach(v => { v.muted = true; pantau.observe(v); });

if ($("karya")) {
/* Website: nama, jenis, gambar, tinggi gambar, keterangan, alamat */
const SITUS = [
  ["Griya Konstruksi", "Klien, fabrikasi stainless", "griya", 2700, "Katalog produk stainless. Pembeli bisa minta penawaran untuk tiap produk.", "https://egaevans.github.io/griya-konstruksi/"],
  ["Magna Tarot", "Jasa tarot", "tarot", 2700, "Pengunjung membaca layanan dan artikel, lalu memesan lewat WhatsApp.", "https://magnatarot.com/"],
  ["Hoki Coffee", "Landing page kopi kaleng", "hoki", 2090, "Dibuka dengan video iklan, lalu pembeli memilih isi paketnya.", "konsep/hoki.html"],
  ["Bakso Bakar", "Website kuliner", "bakso", 1953, "Pembeli mencampur sendiri 10 tusuk, lengkap dengan lokasi dan jam buka.", "konsep/bakso.html"],
  ["Didih", "Template kafe", "didih", 1515, "Pilih menu, atur jumlahnya, totalnya langsung terhitung.", "konsep/didih.html"],
  ["Lereng", "Template penginapan", "lereng", 1195, "Pilih tanggal dan tenda, biaya menginapnya langsung keluar.", "konsep/lereng.html"]
];
const jendela = $("jendela"), sImg = $("situsImg");
const mirip = nama => wa(`Halo Magna Studio, saya mau website kaya ${nama} untuk usaha saya.`);
let situsTampak = false;
function gulung() {
  jendela.classList.remove("jalan");
  jendela.style.setProperty("--akhir", `${Math.min(0, jendela.clientHeight - sImg.offsetHeight)}px`);
  jendela.style.setProperty("--lama", `${Math.max(5, sImg.offsetHeight / 190)}s`);
  void jendela.offsetWidth;
  if (situsTampak && !berhenti) jendela.classList.add("jalan");
}
daftarPilih($("situs"), SITUS, i => {
  const [nama, , g, t, ket, url] = SITUS[i];
  sImg.height = t; sImg.src = `img/web-${g}.jpg`; sImg.alt = `Website ${nama}`;
  $("situsKet").textContent = ket; $("situsBuka").href = url; $("situsMirip").href = mirip(nama); gulung();
});
$("situsMirip").href = mirip(SITUS[0][0]);
new IntersectionObserver(([e]) => { if (e.isIntersecting !== situsTampak) { situsTampak = e.isIntersecting; gulung(); } }, { threshold: .5 }).observe(jendela);

/* Aplikasi Magna Tarot: berpindah tampilan di dalam bingkai HP */
const FITUR = [["Energi harian", "Tampilan awal aplikasi"], ["Tanya ya atau tidak", "Pengguna memilih kartunya"], ["Jawaban kartu", "Hasil dari kartu yang dipilih"], ["Cek kecocokan", "Untuk pasangan"], ["Cari hari baik", "Berdasarkan rencana pengguna"], ["Tema bulan dan tahun", "Bacaan jangka panjang"], ["Angka hidup", "Dihitung dari tanggal lahir"]];
const layar = $("layarTarot"), fitur = $("fiturTarot");
daftarPilih(fitur, FITUR, i => {
  layar.src = `img/tarot/layar-${i + 1}.jpg`; layar.alt = `Magna Tarot: ${FITUR[i][0]}`;
  if (!tenang) layar.animate([{ opacity: .3, transform: "translateX(26px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
});
$("hpTarot").addEventListener("click", () => {
  const b = [...fitur.children], kini = b.findIndex(x => x.getAttribute("aria-pressed") === "true");
  const lanjut = b[(kini + 1) % b.length];
  lanjut.click(); fitur.scrollTo({ left: lanjut.offsetLeft - 28, behavior: halus });
});

/* Video: berkas, judul, keterangan, jenis, cara dibuat. Berkas: video/NAMA.mp4, NAMA-loop.mp4, NAMA.jpg */
const VIDEO = [
  ["hoki", "Better with Hoki", "Iklan kopi kaleng", "iklan", "AI"],
  ["bakso", "Bukan bakso biasa", "Iklan bakso bakar", "iklan", "AI"],
  ["bakso-baru", "Hadir rasa baru", "Iklan menu baru", "iklan", "AI"],
  ["domino", "Pizza topping abon", "Review makanan", "review", "Rekaman asli"],
  ["hoki-lebar", "Better with Hoki, versi lebar", "Untuk YouTube dan layar toko", "iklan", "AI", "lebar"],
  ["clay", "Animasi clay, tangan ajaib", "Cerita pendek", "animasi", "AI"],
  ["timezone", "Promo tempat bermain", "Review tempat", "review", "Rekaman asli"],
  ["prediksi", "Prediksi 2027", "Iklan jasa", "promo", "AI"],
  ["yeehaw", "Tarot di acara Yeehaw", "Rangkuman acara", "acara", "Rekaman asli"],
  ["mu-ajakan", "Suara suporter MU", "Animasi komik", "animasi", "AI"],
  ["kfc", "Promo ayam goreng", "Ajakan pakai promo", "promo", "Rekaman asli"],
  ["weluvunited", "Karena cinta, kita mau", "Animasi teks", "animasi", "AI"],
  ["dange", "Pertama kali makan dange", "Jajanan tradisional", "review", "Rekaman asli"],
  ["buku", "Buku prediksi", "Iklan 10 detik", "promo", "AI"],
  ["recap", "Tarot activity", "Rangkuman acara", "acara", "Rekaman asli"],
  ["mu-20tahun", "20 tahun, berapa lama lagi?", "Gaya sinematik", "animasi", "AI"],
  ["mu-reporter", "Laporan dari stadion", "Gaya berita", "animasi", "AI"],
  ["mu-suara", "We deserve better", "Ajakan singkat", "animasi", "AI"]
];
const JENIS = [["Semua", "Rekaman asli dan AI", ""], ["Komersial", "Iklan produk dan merek", "iklan"], ["Review", "Makanan, tempat, produk", "review"], ["Promo", "Ajakan beli dan pakai jasa", "promo"], ["Acara", "Rangkuman satu acara", "acara"], ["Kampanye dan animasi", "Cerita, komik, sinematik", "animasi"]];
const SEGITIGA = '<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M6 4.5 35 22 6 39.5z" fill="#FFB400" stroke="#FFB400" stroke-width="5" stroke-linejoin="round"/></svg>';
const rel = $("rel");

function isiVideo(i) {
  rel.querySelectorAll("video").forEach(v => { pantau.unobserve(v); terlihat.delete(v); });
  rel.innerHTML = VIDEO.filter(v => !JENIS[i][2] || v[3] === JENIS[i][2]).map(([n, judul, ket, , cara, lebar]) => `<li${lebar ? ' class="lebar"' : ""}><button type="button" data-v="${n}"><span class="gambar"><video class="loop" src="video/${n}-loop.mp4" poster="video/${n}.jpg" width="${lebar ? 640 : 360}" height="${lebar ? 360 : 640}" muted loop playsinline preload="none"></video>${SEGITIGA}<span class="cara">${cara}</span></span><strong>${judul}</strong><small>${ket}</small></button></li>`).join("");
  rel.scrollLeft = 0;
  rel.querySelectorAll("video").forEach(v => { v.muted = true; pantau.observe(v); });
}
daftarPilih($("jasaVideo"), JENIS, isiVideo);
isiVideo(0);
const henti = $("henti");
function tulisHenti() { henti.textContent = berhenti ? "Jalankan gerakan" : "Hentikan gerakan"; }
henti.addEventListener("click", () => { berhenti = !berhenti; tulisHenti(); semuaLoop().forEach(jalankan); gulung(); });
tulisHenti();

document.querySelectorAll(".geser[data-arah]").forEach(b => { const jalur = $(b.dataset.untuk || "rel"); b.addEventListener("click", () => jalur.scrollBy({ left: b.dataset.arah * jalur.clientWidth * .7, behavior: halus })); });

const putar = $("putar"), pv = $("putarVideo"), pesanV = $("putarPesan");
let pemicu;
rel.addEventListener("click", e => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  pemicu = b;
  $("putarJudul").textContent = b.querySelector("strong").textContent;
  pesanV.textContent = "Memuat video...";
  pv.poster = `video/${b.dataset.v}.jpg`; pv.src = `video/${b.dataset.v}.mp4`;
  semuaLoop().forEach(v => v.pause());
  putar.showModal(); pv.play().catch(() => {});
});
pv.addEventListener("loadeddata", () => { pesanV.textContent = ""; });
pv.addEventListener("error", () => { if (pv.getAttribute("src")) pesanV.textContent = "Videonya gagal dimuat. Periksa internetmu, lalu buka lagi."; });
$("tutup").addEventListener("click", () => putar.close());
putar.addEventListener("click", e => { if (e.target === putar) putar.close(); });
putar.addEventListener("close", () => { if (putar.open) return; pv.pause(); pv.removeAttribute("src"); pv.load(); pesanV.textContent = ""; semuaLoop().forEach(jalankan); if (pemicu) pemicu.focus(); });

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
}

if ($("paket")) {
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
// Tautan "Hitung biaya" dari halaman lain membawa layanan yang dipilih, misalnya harga.html?pilih=lp
const diminta = paket.querySelector(`[data-g="${CSS.escape(new URLSearchParams(location.search).get("pilih") || "")}"]`);
if (diminta) { paket.querySelectorAll("input:checked").forEach(i => { i.checked = false; }); diminta.checked = true; hitung(); diminta.closest("fieldset").scrollIntoView({ block: "center" }); }
}

// Alamat lama seperti /#video sekarang ada di halaman portofolio
if (document.body.classList.contains("depan")) {
  const tujuan = { web: "portofolio", aplikasi: "portofolio", sosmed: "portofolio", video: "portofolio", desain: "portofolio", karya: "portofolio", harga: "harga", pesan: "harga" }[location.hash.slice(1)];
  if (tujuan) location.replace(`${tujuan}.html${location.hash}`);
}
