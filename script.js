// Ganti nomor WhatsApp di sini (format 62...). Nomor di index.html juga perlu diganti.
const NOMOR = "628979672289";
const wa = teks => `https://wa.me/${NOMOR}?text=${encodeURIComponent(teks)}`;
const $ = id => document.getElementById(id);
const rp = n => "Rp" + String(n).replace(/\B(?=(\d{3})+$)/g, ".");

document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); });

/* Contoh landing page di bagian atas */
const CONTOH = {
  kuliner: {
    judul: "Masakan rumahan, diantar selagi hangat", sub: "Buka setiap hari, bisa pesan untuk acara.", tombol: "Pesan lewat WhatsApp",
    items: [["Nasi rames", "Rp15.000"], ["Ayam goreng", "Rp18.000"], ["Es teh", "Rp4.000"]],
    art: '<circle cx="100" cy="112" r="78" fill="#FFC64D"/><path d="M28 104h144a72 72 0 0 1-144 0z" fill="#B93A00"/><path d="M42 104a58 40 0 0 1 116 0z" fill="#fff"/><circle cx="82" cy="86" r="11" fill="#E0531B"/><circle cx="118" cy="82" r="13" fill="#3F8F3A"/><path d="M80 48q-10-12 0-24M102 44q-10-12 0-24M124 48q-10-12 0-24" fill="none" stroke="#B93A00" stroke-width="6" stroke-linecap="round"/>'
  },
  salon: {
    judul: "Potong, warna, dan rawat rambut tanpa antre", sub: "Pilih jamnya dulu, datang tinggal duduk.", tombol: "Pesan jadwal",
    items: [["Potong", "Rp50.000"], ["Creambath", "Rp85.000"], ["Warna", "Rp200.000"]],
    art: '<circle cx="100" cy="100" r="84" fill="#8FD0BC"/><path d="M62 42l52 84M138 42l-52 84" stroke="#fff" stroke-width="15" stroke-linecap="round"/><circle cx="74" cy="146" r="19" fill="none" stroke="#0C6B58" stroke-width="12"/><circle cx="126" cy="146" r="19" fill="none" stroke="#0C6B58" stroke-width="12"/><circle cx="100" cy="103" r="6" fill="#143832"/>'
  },
  bengkel: {
    judul: "Servis motor beres hari ini, bisa ditunggu", sub: "Biaya disebutkan dulu sebelum dikerjakan.", tombol: "Tanya biaya servis",
    items: [["Servis ringan", "Rp60.000"], ["Ganti oli", "Rp55.000"], ["Tambal ban", "Rp20.000"]],
    art: '<circle cx="100" cy="100" r="76" fill="#10203F"/><circle cx="100" cy="100" r="54" fill="#fff"/><g stroke="#1D47A8" stroke-width="9"><path d="M100 48v104M48 100h104M63 63l74 74M137 63l-74 74"/></g><circle cx="100" cy="100" r="19" fill="#FFB800"/><circle cx="100" cy="100" r="65" fill="none" stroke="#5E78B0" stroke-width="5" stroke-dasharray="12 9"/>'
  },
  toko: {
    judul: "Barang baru tiap minggu, kirim ke seluruh kota", sub: "Pilih barangnya, tanya stok lewat chat.", tombol: "Lihat koleksi",
    items: [["Tas kain", "Rp65.000"], ["Kaus polos", "Rp55.000"], ["Topi", "Rp40.000"]],
    art: '<circle cx="100" cy="100" r="84" fill="#C9B3F5"/><path d="M48 76h104l10 92H38z" fill="#6A36C2"/><path d="M72 92V66a28 28 0 0 1 56 0v26" fill="none" stroke="#33205C" stroke-width="9" stroke-linecap="round"/><path d="M82 124q18 18 36 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
  }
};
const form = $("demoForm");
function perbaruiContoh() {
  const nama = $("nama").value.trim() || "Nama Usaha";
  const jenis = form.elements.jenis.value, c = CONTOH[jenis];
  $("mock").dataset.jenis = jenis;
  $("mNama").textContent = $("ctaNama").textContent = nama;
  $("mUrl").textContent = (nama.toLowerCase().replace(/[^a-z0-9]/g, "") || "namausaha") + ".com";
  $("mJudul").textContent = c.judul; $("mSub").textContent = c.sub; $("mTombol").textContent = c.tombol;
  $("mArt").innerHTML = c.art;
  $("mItems").innerHTML = c.items.map(([n, h]) => `<li>${n}<b>${h}</b></li>`).join("");
  $("demoCta").href = wa(`Halo Magna Studio, saya mau dibuatkan landing page untuk ${nama} (${jenis}).`);
}
form.addEventListener("input", perbaruiContoh);
form.addEventListener("submit", e => { e.preventDefault(); $("nama").blur(); });
perbaruiContoh();

/* Nota perkiraan biaya */
const paket = $("paket"), nota = document.querySelector(".nota");
const barHp = document.createElement("a");
barHp.className = "bar-hp"; barHp.href = "#notaJudul";
barHp.innerHTML = "<span></span><span>Lihat nota</span>";
document.body.append(barHp);

function hitung() {
  const dipilih = [...paket.querySelectorAll("input:checked")];
  const total = dipilih.reduce((t, i) => t + Number(i.dataset.p), 0);
  $("notaIsi").innerHTML = dipilih.length
    ? dipilih.map(i => `<li><span>${i.dataset.n}</span><b>${rp(i.dataset.p)}</b></li>`).join("")
    : "<li>Centang layanan untuk mulai menghitung.</li>";
  $("total").textContent = barHp.firstChild.textContent = rp(total);
  $("notaWa").href = wa(dipilih.length
    ? `Halo Magna Studio, saya tertarik dengan:\n${dipilih.map(i => `- ${i.dataset.n} (${rp(i.dataset.p)})`).join("\n")}\nPerkiraan total: ${rp(total)}`
    : "Halo Magna Studio, saya mau konsultasi layanan.");
}
paket.addEventListener("change", e => {
  // Dalam satu kelompok, hanya satu paket yang aktif
  if (e.target.checked) paket.querySelectorAll(`[data-g="${e.target.dataset.g}"]`).forEach(i => { if (i !== e.target) i.checked = false; });
  hitung();
});
hitung();

// Di HP, total ikut terlihat selama daftar harga dibaca
let diDaftar = false, diNota = false;
const atur = () => barHp.classList.toggle("on", diDaftar && !diNota);
new IntersectionObserver(([e]) => { diDaftar = e.isIntersecting; atur(); }, { rootMargin: "-30% 0px -30% 0px" }).observe(paket);
new IntersectionObserver(([e]) => { diNota = e.isIntersecting; atur(); }).observe(nota);
