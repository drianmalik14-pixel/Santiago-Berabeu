// tampilkan halaman yang dipilih, sembunyikan yang lain
function buka(id, el) {
  document.querySelectorAll('.halaman').forEach(h => h.classList.remove('tampil'));
  document.querySelectorAll('.menu a').forEach(a => a.classList.remove('aktif'));
  // hentikan video & lagu saat pindah halaman
  document.querySelectorAll('video, audio').forEach(m => m.pause());
  document.getElementById(id).classList.add('tampil');
  el.classList.add('aktif');
}
