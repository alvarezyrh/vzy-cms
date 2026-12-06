# PT Solnovis Main Global

Website perusahaan dan CMS PT Solnovis Main Global untuk menampilkan profil, komoditas, proses, artikel, dan informasi kontak.

- **Domain utama:** [https://solnovis.co.id](https://solnovis.co.id)
- **Hosting:** akun/host `solnovis.biz.id`
- **Teknologi:** PHP murni dan penyimpanan JSON. Aplikasi tidak memerlukan MySQL, Composer, atau Node.js.

> Panduan ini mengasumsikan `solnovis.co.id` dan `solnovis.biz.id` dikelola oleh Anda dan akun hosting dapat menghubungkan lebih dari satu domain. Nama menu panel dapat berbeda antara cPanel, DirectAdmin, hPanel, dan panel lainnya.

## Isi website

- Halaman publik: Beranda, Tentang, Komoditas, Proses, Blog, dan Kontak.
- CMS di `/admin/` untuk mengelola halaman, artikel, produk, media, menu, SEO, dan pengguna.
- Data CMS disimpan di `database/*.json`.
- File publik seperti gambar dan halaman hasil generate berada di `uploads/` dan `public/`.

## Persyaratan hosting

- PHP **8.1 atau lebih baru**; PHP 8.2 atau lebih baru disarankan.
- Ekstensi PHP: `mbstring`, `fileinfo`, `json`, dan `session`.
- Apache atau LiteSpeed dengan `mod_rewrite` dan dukungan `.htaccess`.
- Folder data dan halaman hasil generate harus dapat ditulis oleh PHP.
- SSL/TLS aktif untuk domain utama dan domain yang akan dialihkan.

Tidak perlu membuat database MySQL. Jika hosting menggunakan Nginx tanpa Apache/LiteSpeed, `.htaccess` tidak berlaku; minta dukungan hosting memasang aturan routing dan perlindungan folder yang setara sebelum website dibuka.

## Domain dan alamat utama

Gunakan `https://solnovis.co.id` sebagai alamat kanonis. Jika akun hosting memakai `solnovis.biz.id` sebagai domain utama akun:

1. Tambahkan `solnovis.co.id` dan, bila digunakan, `www.solnovis.co.id` di panel hosting sebagai domain tambahan/alias.
2. Arahkan document root domain `solnovis.co.id` ke folder aplikasi—folder yang berisi `index.php` dan `.htaccess`.
3. Setelah SSL aktif, atur pengalihan permanen **301** dari `solnovis.biz.id` dan `www.solnovis.biz.id` ke `https://solnovis.co.id`. Alihkan juga `www.solnovis.co.id` ke domain kanonis tanpa `www`.

Atur DNS di tempat domain dikelola: gunakan nameserver yang diberikan hosting, atau catatan DNS yang diberikan penyedia hosting (umumnya A/AAAA untuk domain utama dan CNAME atau catatan yang ditentukan penyedia untuk `www`). Jangan menebak alamat IP atau nameserver; gunakan nilai dari panel hosting. Pastikan sertifikat SSL mencakup domain sumber (`solnovis.biz.id`) dan tujuan (`solnovis.co.id`) agar pengunjung dapat menerima redirect HTTPS dengan aman.

Jika panel hosting tidak menyediakan pengalihan domain, tambahkan aturan berikut tepat setelah `RewriteEngine On` di `.htaccess` utama. Jangan mengganti seluruh `.htaccess` aplikasi.

```apache
RewriteCond %{HTTP_HOST} ^(www\.)?solnovis\.biz\.id$ [NC,OR]
RewriteCond %{HTTP_HOST} ^www\.solnovis\.co\.id$ [NC]
RewriteRule ^ https://solnovis.co.id%{REQUEST_URI} [R=301,L,NE]

RewriteCond %{HTTPS} !=on
RewriteRule ^ https://solnovis.co.id%{REQUEST_URI} [R=301,L,NE]
```

Pastikan sertifikat SSL sudah aktif sebelum memasang aturan HTTPS tersebut. Pengaturan redirect di panel hosting dan aturan `.htaccess` jangan dibuat saling bertentangan.

## Instalasi di shared hosting

### Deploy melalui Git Version Control cPanel

File `.cpanel.yml` men-deploy aplikasi ke `~/public_html`. Jika document root domain berbeda, ubah `DEPLOYPATH` di file tersebut sebelum deploy. Commit dan push `.cpanel.yml` bersama perubahan aplikasi, lalu gunakan **Update from Remote** dan **Deploy HEAD Commit** di cPanel. Repository yang dikelola cPanel harus bersih—tidak boleh memiliki perubahan lokal yang belum di-commit.

Deploy menyalin kode aplikasi dan aset. File JSON, upload, serta halaman hasil generate hanya disalin jika belum ada di server, sehingga data production tidak tertimpa saat deploy berikutnya. Untuk instalasi pertama, pastikan branch yang di-deploy berisi data awal yang memang ingin digunakan. Setelah deploy, atur izin tulis folder sesuai langkah di bawah.

### 1. Siapkan file aplikasi

Unggah seluruh folder dan file aplikasi ke document root domain `solnovis.co.id`, misalnya `public_html` atau folder khusus yang dipetakan langsung sebagai root domain. `index.php`, `.htaccess`, `admin/`, `config/`, `database/`, `includes/`, dan `public/` harus berada di tingkat yang sama.

Jangan menaruh aplikasi pada subfolder URL seperti `solnovis.co.id/cms/`; website menggunakan path dari root domain. Jangan unggah `.git/` atau folder alat pengembangan lokal.

Pastikan `database/*.json` yang diunggah adalah data Solnovis yang memang ingin dipakai di production. Buat salinan cadangan data hosting terlebih dahulu jika folder tersebut sudah berisi data.

### 2. Atur versi PHP

Di panel hosting, pilih PHP 8.1+ untuk domain `solnovis.co.id`, lalu aktifkan `mbstring` dan `fileinfo` jika tersedia. `json` dan `session` biasanya sudah aktif secara bawaan.

### 3. Aktifkan SSL

Terbitkan SSL/AutoSSL untuk `solnovis.co.id` dan `www.solnovis.co.id`. Terbitkan juga untuk `solnovis.biz.id`/`www.solnovis.biz.id` bila domain tersebut akan menerima pengunjung sebelum dialihkan.

### 4. Atur hak akses tulis

CMS perlu menulis data dan file hasil generate. Pastikan PHP dapat menulis ke:

```text
database/
uploads/
public/home/
public/pages/
public/blog/
```

Umumnya gunakan `755` untuk folder dan `644` untuk file; bila pemilik/group hosting memerlukannya, gunakan `775` untuk folder dan `664` untuk file. **Jangan gunakan `777`.**

Sebagai pemeriksaan sementara, buka `https://solnovis.co.id/fix-permissions.php`. Jika ada `[FAIL]`, sesuaikan izin melalui File Manager atau minta bantuan penyedia hosting. Setelah pemeriksaan, **hapus `fix-permissions.php` dari server**.

### 5. Atur domain kanonis dan redirect

Di panel domain/redirect hosting, set `https://solnovis.co.id` sebagai tujuan utama. Alihkan domain `solnovis.biz.id` (termasuk `www` jika digunakan) dan `www.solnovis.co.id` dengan redirect permanen 301. Jika panel tidak menyediakan pengaturan ini, gunakan aturan `.htaccess` pada bagian [Domain dan alamat utama](#domain-dan-alamat-utama).

### 6. Uji website dan CMS

- Buka `https://solnovis.co.id/`.
- Uji halaman `/tentang`, `/produk`, `/proses`, `/blog`, dan `/kontak`. URL lama dengan akhiran `.php` dialihkan secara permanen ke URL tanpa ekstensi.
- Buka `https://solnovis.co.id/admin/login.php` dan masuk menggunakan akun CMS yang tersedia.
- Uji simpan perubahan halaman atau artikel dan upload gambar untuk memastikan folder data dapat ditulis.
- Pastikan `https://solnovis.co.id/database/users.json` dan file di `config/` tidak dapat dibaca publik (seharusnya menghasilkan **403** atau **404**).
- Uji bahwa `https://solnovis.biz.id/` dialihkan ke `https://solnovis.co.id/`.

Jika `database/users.json` belum ada saat CMS pertama kali dijalankan, aplikasi membuat akun awal `admin` dengan kata sandi `admin123`. Jika file tersebut sudah disertakan dalam upload, gunakan kredensial akun yang sudah tersimpan—jangan mengasumsikan kata sandi awal. Segera ganti kata sandi dari menu **Profile** setelah berhasil masuk.

## Pengelolaan dan pemeliharaan

- Admin: `https://solnovis.co.id/admin/login.php`.
- Konten halaman dan artikel dikelola melalui CMS; halaman publik tertentu dibuat ulang saat konten disimpan.
- Sebelum pembaruan aplikasi, unduh cadangan `database/`, `uploads/`, dan `public/`.
- Saat memperbarui kode, jangan menimpa data production tanpa membackup dan memeriksa `database/*.json`.
- Periksa dan sesuaikan nomor WhatsApp serta informasi kontak sebelum website dipublikasikan.
- Untuk upload gambar yang gagal karena batas ukuran, sesuaikan `upload_max_filesize` dan `post_max_size` melalui pengaturan PHP hosting.

## Struktur direktori penting

```text
admin/       Dashboard CMS
config/      Konfigurasi dan penyimpanan JSON
database/    Data CMS JSON (harus terlindungi dan dapat ditulis)
includes/    Fungsi aplikasi
public/      Halaman publik, aset, logo, dan konten hasil generate
uploads/     Media yang diunggah melalui CMS
index.php    Front controller website publik
.htaccess    Routing, redirect halaman lama, dan perlindungan folder
```

## Pemecahan masalah

| Masalah | Yang perlu diperiksa |
|---|---|
| Halaman selain beranda 404 | Pastikan `.htaccess` terunggah, `mod_rewrite` aktif, dan document root menunjuk ke folder aplikasi. |
| 500 setelah mengubah `.htaccess` | Periksa sintaks aturan, log error hosting, dan dukungan `mod_rewrite`. Pulihkan salinan `.htaccess` yang benar jika diperlukan. |
| Website menampilkan daftar file | Aktifkan `Options -Indexes`/dukungan `.htaccess` dan minta hosting mematikan directory listing. |
| Gagal menyimpan konten | Pastikan `database/`, `public/home/`, `public/pages/`, dan `public/blog/` dapat ditulis oleh PHP. |
| Gagal upload gambar | Pastikan `uploads/` dapat ditulis dan batas ukuran upload PHP mencukupi. |
| CSS, logo, atau gambar tidak muncul | Pastikan aplikasi terpasang di root document domain, bukan di subfolder URL. |
| Redirect atau HTTPS bermasalah | Pastikan DNS dan SSL untuk domain sumber serta tujuan telah aktif; hindari redirect ganda di panel dan `.htaccess`. |
| Data JSON dapat dibuka publik | Tutup akses sebelum website digunakan. Periksa `.htaccess`, dukungan server terhadap aturan tersebut, dan minta bantuan hosting. |
