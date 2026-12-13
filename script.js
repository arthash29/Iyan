const cover  = document.getElementById('cover');
const seal   = document.getElementById('seal');
const letter = document.getElementById('letter');

// Tap segel -> cover memudar (300ms), surat muncul di bawahnya
function openLetter() {
  if (cover.classList.contains('open')) return;
  letter.inert = false;
  letter.scrollTop = 0;
  letter.classList.add('show');
  cover.classList.add('open');
  setTimeout(() => { cover.hidden = true; }, 320);
}
seal.addEventListener('click', openLetter);

// Gambar yang belum ada tampil sebagai kotak putus-putus
document.querySelectorAll('img').forEach((img) => {
  const mark = () => img.classList.add('missing');
  if (img.complete && img.naturalWidth === 0) mark();
  img.addEventListener('error', mark);
});