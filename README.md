# Website Kost Batio Purwokerto

Website profil, katalog **4 unit kost (1 Putri & 3 Putra)**, tabel perbandingan, peta lokasi, dan booking/survei langsung via **WhatsApp** untuk **Kost Batio Purwokerto** (Pengelola: **Ibu Cahyaningsih** — `0813-4953-5388`).

Dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript** murni tanpa dependensi build sehingga ringan, cepat, responsif di HP/desktop, dan mudah dikelola.

---

## Struktur Folder

```text
kost-batio/
├── index.html                  # Halaman utama website
├── css/
│   └── style.css               # Desain responsif Modern Tropical
├── js/
│   ├── data.js                 # Data terpusat (nama, harga, kamar, WA, FAQ, lokasi)
│   └── app.js                  # Logika filter, modal detail, FAQ & WA generator
├── assets/
│   └── images/
│       ├── hero-kost-batio.jpg
│       ├── batio-putri.jpg
│       ├── batio-putra-1.jpg
│       ├── batio-putra-2.jpg
│       ├── batio-putra-3.jpg
│       ├── fasilitas-bersama.jpg
│       └── galeri-01.jpg .. galeri-06.jpg
└── README.md
```

---

## Cara Menjalankan di Komputer Lokal

1. **Cara paling cepat**: Klik dua kali file `index.html` untuk membukanya langsung di browser.
2. **Menggunakan server lokal (disarankan untuk pengujian)**:
   ```powershell
   python -m http.server 8080 --directory e:\01_Kuliah_dan_Akademik\01_Antigravity\kost-batio
   ```
   Lalu buka `http://localhost:8080` di browser.

---

## Cara Mengubah Data Kost (Tanpa Sentuh Kode Tampilan)

Seluruh data dapat diubah di file **`js/data.js`**:

1. **Nomor WhatsApp & Nama Pengelola**:
   - Ubah `whatsappNumber` (format `6281349535388`, tanpa spasi atau `+`).
   - Ubah `whatsappDisplay` (format tampilan, mis. `0813-4953-5388`).
   - Ubah `managerName` (saat ini: `Ibu Cahyaningsih`).
2. **Harga, Tipe Kamar & Status Ketersediaan**:
   - Di dalam array `properties`, pilih unit (`batio-putri`, `batio-putra-1`, atau `batio-putra-2`).
   - Ubah `startingPrice`, `startingPriceFormatted`, `price`, `priceFormatted`, atau `status` (`"Tersedia"`, `"Terbatas"`, atau `"Penuh"`).
3. **Link Google Maps Presisi**:
   - Ganti `mapsUrl` tiap unit dengan tautan *Share Google Maps* asli dari lokasi masing-masing bangunan.
4. **Mengganti Foto dengan Foto Asli**:
   - Simpan foto asli ke folder `assets/images/` dengan nama file yang sama (atau ubah nilai `image` di `js/data.js`). Gunakan orientasi lanskap (`4:3` atau `16:10`) agar tampil proporsional.

---

## Cara Deploy Gratis Online

### Opsi 1: Netlify Drop (Paling Mudah)
1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag & drop seluruh folder `kost-batio`.
3. Website langsung aktif dengan tautan publik gratis (HTTPS otomatis).

### Opsi 2: GitHub Pages
1. Unggah isi folder `kost-batio` ke repositori GitHub.
2. Masuk ke **Settings → Pages → Build and deployment**.
3. Pilih **Deploy from a branch** (`main`, folder `/ (root)`), lalu simpan.
