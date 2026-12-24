// Ganti nomor WhatsApp di sini (format 62...). Nomor di index.html juga perlu diganti.
const NOMOR = "628979672289";
const wa = teks => `https://wa.me/${NOMOR}?text=${encodeURIComponent(teks)}`;
const $ = id => document.getElementById(id);
const titik = n => String(n).replace(/\B(?=(\d{3})+$)/g, ".");

document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); });

const paket = $("paket");
const barHp = document.createElement("a");
barHp.className = "bar-hp"; barHp.href = "#notaJudul";
barHp.innerHTML = "<span></span><span>Lihat nota</span>";
document.body.append(barHp);

function hitung() {
  const dipilih = [...paket.querySelectorAll("input:checked")];
  const total = dipilih.reduce((t, i) => t + Number(i.dataset.p), 0);
  $("notaIsi").innerHTML = dipilih.length
    ? dipilih.map(i => `<li><span>${i.dataset.n}</span><b>${titik(i.dataset.p)}</b></li>`).join("")
    : "<li>belum ada yang dicentang</li>";
  $("total").textContent = titik(total);
  barHp.firstChild.textContent = "Rp" + titik(total);
  $("notaWa").href = wa(dipilih.length
    ? `Halo Magna Studio, saya mau pesan:\n${dipilih.map(i => `- ${i.dataset.n}, Rp${titik(i.dataset.p)}`).join("\n")}\nJumlah: Rp${titik(total)}`
    : "Halo Magna Studio, mau tanya-tanya dulu.");
}
paket.addEventListener("change", e => {
  // Pilihan sejenis (misalnya Hemat dan Lengkap) saling menggantikan
  if (e.target.checked) paket.querySelectorAll(`[data-g="${e.target.dataset.g}"]`).forEach(i => { if (i !== e.target) i.checked = false; });
  hitung();
});
hitung();

// Di HP, jumlahnya ikut terlihat selama daftar harga dibaca
let diDaftar = false, diNota = false;
const atur = () => barHp.classList.toggle("on", diDaftar && !diNota);
new IntersectionObserver(([e]) => { diDaftar = e.isIntersecting; atur(); }, { rootMargin: "-30% 0px -30% 0px" }).observe(paket);
new IntersectionObserver(([e]) => { diNota = e.isIntersecting; atur(); }).observe(document.querySelector(".nota"));
