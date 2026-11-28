# Portofolio Zaidan Al Wafi

Website portofolio statis dengan HTML, CSS, JavaScript, dan halaman project.

Alamat setelah GitHub Pages diaktifkan: https://zaidanalwafi.github.io/

## Publikasi pertama

1. Buat repository publik bernama `zaidanalwafi.github.io` pada akun `ZaidanAlwafi`.
2. Taruh isi folder ini di tingkat teratas repository. `index.html`, `assets`, dan `karya` harus langsung terlihat saat membuka tab Code.
3. Buka Settings > Pages.
4. Di Build and deployment, pilih Source: Deploy from a branch.
5. Pilih branch `main` dan folder `/(root)`, lalu Save.
6. Tunggu proses deployment selesai dan buka alamat website di atas.

File `.nojekyll` menonaktifkan pemrosesan Jekyll agar file statis dipublikasikan langsung. Situs ini tidak memerlukan build command atau server Node.js.

## Mengedit website dari GitHub

Buka file, pilih ikon pensil, ubah isinya, lalu pilih Commit changes ke branch `main`. GitHub Pages akan menjalankan publikasi ulang.

| Bagian | File |
| --- | --- |
| Profil, pendidikan, skills, dan daftar project | `index.html` |
| Warna, ukuran, dan tata letak | `assets/style.css` |
| Interaksi halaman utama | `assets/portfolio.js` |
| Screenshot project | `assets/papibengkel-beranda.png` dan `assets/klinik-kamboja-beranda.png` |
| Halaman detail project | `karya/<nama-project>/index.html` |
| Tampilan dan interaksi demo | `assets/project-demos.css` dan `assets/project-demos.js` |

Gunakan folder `assets` untuk gambar yang ingin dipublikasikan, kemudian sesuaikan path gambarnya di HTML. Penggantian gambar perlu memakai nama file dan huruf besar kecil yang sama dengan referensinya.

## Isi website

PapiBengkel, Klinik Kamboja Mataram, Ruang Nada, Alur Shorts, dan Sela Seduh. Fitur demo dan konsep pada halaman project berjalan di browser. Halaman tidak memakai backend, database produksi, atau kunci API.

Foto yang dicoba melalui fitur lokal bersifat sementara dan tidak ikut terunggah. Publikasi saat ini menggunakan inisial pada profil.
