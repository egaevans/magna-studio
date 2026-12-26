// Gambar donat dibuat dari garis, jadi tetap tajam di ukuran apa pun
const DONAT = {
  stroberi: { nama: "Stroberi meses", ket: "Glasir stroberi, meses warna", harga: 8000, g: "#F26CA7", t: ["#fff", "#FFD23F", "#6B4EE6", "#2BB3A3"], j: "garis" },
  cokelat: { nama: "Cokelat kacang", ket: "Cokelat pekat, kacang cincang", harga: 9000, g: "#5A2B18", t: ["#E3B26B", "#C98B45"], j: "titik" },
  matcha: { nama: "Matcha", ket: "Garis cokelat putih", harga: 9000, g: "#8DB255", t: ["#F6FBE8"], j: "alur" },
  keju: { nama: "Keju parut", ket: "Mentega dan keju", harga: 8000, g: "#FBE29A", t: ["#F2A81D", "#FFC94A"], j: "garis" },
  gula: { nama: "Gula halus", ket: "Yang paling klasik", harga: 6000, g: "#FFF9F2", t: ["#EADCCB"], j: "titik" },
  meses: { nama: "Meses cokelat", ket: "Meses sampai ke pinggir", harga: 7000, g: "#7B3F22", t: ["#2E130A", "#4A2212"], j: "garis" }
};
function donat(k) {
  const d = DONAT[k], P = Math.PI * 2; let isi = "", s = 7;
  const acak = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const lingkar = r => `M${50 + r} 50A${r} ${r} 0 1 1 ${50 - r} 50A${r} ${r} 0 1 1 ${50 + r} 50Z`;
  let tepi = ""; for (let i = 0; i < 72; i++) { const a = i / 72 * P, r = 39.5 + 2.6 * Math.sin(a * 7) + 1.2 * Math.sin(a * 3 + 1); tepi += `${i ? "L" : "M"}${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`; }
  if (d.j === "alur") for (let i = 0; i < 9; i++) { const x = 17 + i * 8.2, h = Math.sqrt(Math.max(0, 1340 - (x - 50) ** 2)); isi += `<path d="M${x} ${50 - h}L${x + 3} ${50 + h * .96}" stroke="${d.t[0]}" stroke-width="2.6" stroke-linecap="round"/>`; }
  else for (let i = 0; i < 46; i++) { const a = acak() * P, r = 20.5 + acak() * 15.5, x = 50 + r * Math.cos(a), y = 50 + r * Math.sin(a), w = d.t[i % d.t.length], u = acak() * P;
    isi += d.j === "titik" ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + acak() * 1.4).toFixed(1)}" fill="${w}"/>` : `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(4.4 * Math.cos(u)).toFixed(1)} ${(4.4 * Math.sin(u)).toFixed(1)}" stroke="${w}" stroke-width="2.1" stroke-linecap="round"/>`; }
  const m = `d${k}${donat.n = (donat.n || 0) + 1}`;
  return `<svg class="dn" viewBox="0 0 100 100" aria-hidden="true"><mask id="${m}"><path d="M0 0H100V100H0Z" fill="#fff"/><circle cx="50" cy="50" r="13.5" fill="#000"/></mask><g mask="url(#${m})"><path d="${lingkar(47)}" fill="#D9934A"/><path d="${lingkar(44)}" fill="#EFB66E"/><path d="${tepi}Z" fill="${d.g}"/><circle cx="50" cy="50" r="17" fill="none" stroke="#0002" stroke-width="5"/>${isi}</g></svg>`;
}
