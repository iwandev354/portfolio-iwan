# Portfolio Achmad Iwan Fauzi

Web statis (HTML, CSS, JavaScript). Tanpa database dan tanpa server.

## Isi
- index.html : struktur dan isi halaman
- style.css  : tampilan (tema Neobrutalism, mode terang/gelap)
- script.js  : animasi (GSAP + ScrollTrigger, Motion, Lenis) dan tombol tema
- assets/    : taruh foto di sini (mis. foto.jpg)

## Menjalankan
Buka index.html di browser. Perlu internet karena font dan library animasi dimuat dari CDN.

## Memasang foto
Di index.html, ganti baris ini:
    <div class="ph" aria-hidden="true">IF</div>
dengan:
    <img src="assets/foto.jpg" alt="Foto Achmad Iwan Fauzi">

## Mengisi GitHub dan LinkedIn
Di index.html, cari bagian class="soon" lalu ganti dengan link:
    <a href="https://github.com/USERNAME" target="_blank" rel="noopener"><small>GitHub</small>github.com/USERNAME</a>

## Hosting gratis
GitHub Pages, Netlify, atau Vercel: upload seluruh isi folder ini.
