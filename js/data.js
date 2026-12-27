/**
 * =========================================================================
 * DATA TERPUSAT WEBSITE KOST BATIO PURWOKERTO
 * =========================================================================
 * Panduan Pengelola:
 * Seluruh informasi website (nama pengelola, nomor WhatsApp, daftar 4 kost,
 * harga, tipe kamar, status ketersediaan, fasilitas, lokasi terdekat,
 * testimoni, dan FAQ) berada di file ini agar mudah diubah kapan saja.
 *
 * Tips Edit Cepat:
 * - Ganti nomor WhatsApp: ubah `whatsappNumber` (format 628xxx tanpa +/spasi)
 *   dan `whatsappDisplay` (format tampilan untuk pengunjung).
 * - Ganti harga: ubah `price` (angka), `priceFormatted`, dan `startingPrice`.
 * - Ganti status kamar: ubah `status` menjadi "Tersedia", "Terbatas", atau "Penuh".
 * - Ganti foto: simpan file baru di folder `assets/images/` lalu perbarui path-nya.
 * =========================================================================
 */

window.KOST_BATIO_DATA = {
  // -----------------------------------------------------------------------
  // 1. INFORMASI BRAND & KONTAK PENGELOLA
  // -----------------------------------------------------------------------
  brand: {
    name: "Kost Batio Purwokerto",
    shortName: "Kost Batio",
    tagline: "Hunian Kost Nyaman, Asri & Strategis di Purwokerto Utara",
    description:
      "Pilihan 4 unit kost terawat (1 khusus putri & 3 khusus putra) di kawasan Watumas, Purwanegara, Purwokerto Utara. Dekat kampus, akses mudah, Wi-Fi cepat, dan suasana hangat serasa di rumah.",
    managerName: "Ibu Cahyaningsih",
    managerShortName: "Cahyaningsih",
    whatsappNumber: "6281349535388",
    whatsappDisplay: "0813-4953-5388",
    area: "Watumas, Purwanegara, Kec. Purwokerto Utara, Kab. Banyumas, Jawa Tengah",
    shortArea: "Watumas, Purwanegara, Purwokerto Utara",
    surveyHours: "Setiap hari, 08.00 – 20.00 WIB",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kost+Batio+Watumas+Purwanegara+Purwokerto",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Watumas,+Purwanegara,+Purwokerto+Utara,+Banyumas&t=&z=15&ie=UTF8&iwloc=&output=embed",
    heroImage: "assets/images/hero-kost-batio.jpg",
    sharedFacilityImage: "assets/images/fasilitas-bersama.jpg"
  },

  // -----------------------------------------------------------------------
  // 2. DAFTAR 4 UNIT KOST (1 PUTRI & 3 PUTRA)
  // -----------------------------------------------------------------------
  properties: [
    {
      id: "batio-putri",
      code: "UNIT 01 • PUTRI",
      name: "Kost Batio Putri",
      alias: "Griya Batio Putri",
      gender: "putri",
      genderLabel: "Khusus Putri",
      availabilityStatus: "Tersedia",
      locationShort: "Watumas, Purwanegara",
      address:
        "Kawasan Watumas, Kel. Purwanegara, Kec. Purwokerto Utara, Kab. Banyumas, Jawa Tengah",
      accessHours: "Gerbang terkunci & aman",
      wifi: "Wi-Fi Biznet Kencang",
      parking: "Parkir motor teduh & rapi",
      startingPrice: 500000,
      startingPriceFormatted: "Rp500.000",
      image: "assets/images/batio-putri.jpg",
      imageAlt:
        "Foto asli kamar Kost Batio Putri yang terang dan bersih dengan pintu krem panel dan lantai keramik putih",
      shortDescription:
        "Hunian tenang dan aman khusus mahasiswi serta karyawati dengan pencahayaan alami, dapur bersih, dan lingkungan ramah.",
      fullDescription:
        "Kost Batio Putri (Griya Batio Putri) dirancang khusus untuk mahasiswi dan pekerja perempuan yang mengutamakan kenyamanan, kebersihan, dan rasa aman. Terletak di lingkungan Watumas yang sejuk namun dekat dengan kampus, minimarket, dan kuliner sehari-hari.",
      tags: ["Wi-Fi Biznet", "Dapur Bersama", "Area Jemur Tertutup", "Lingkungan Aman"],
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Griya+Batio+Putri+Watumas+Purwanegara+Purwokerto",
      rooms: [
        {
          id: "putri-km-luar",
          name: "Kamar Standar (KM Luar)",
          bathroomType: "luar",
          bathroomLabel: "KM Luar",
          size: "3 x 3 m",
          price: 500000,
          priceFormatted: "Rp500.000",
          period: "/bulan",
          status: "Tersedia",
          highlights: [
            "Spring bed nyaman + bantal & sprei",
            "Lemari pakaian & meja belajar",
            "Jendela ventilasi udara alami",
            "Kamar mandi luar bersih & terawat"
          ]
        },
        {
          id: "putri-km-dalam",
          name: "Kamar Nyaman (KM Dalam)",
          bathroomType: "dalam",
          bathroomLabel: "KM Dalam",
          size: "3 x 4 m",
          price: 650000,
          priceFormatted: "Rp650.000",
          period: "/bulan",
          status: "Terbatas",
          highlights: [
            "Kamar mandi dalam pribadi",
            "Spring bed + bantal & sprei",
            "Meja belajar, kursi & lemari luas",
            "Sirkulasi udara & cahaya pagi optimal"
          ]
        }
      ],
      roomFacilities: [
        "Spring bed nyaman & bantal",
        "Lemari pakaian kayu",
        "Meja belajar & kursi",
        "Jendela & ventilasi silang",
        "Stopkontak di sudut meja & kasur"
      ],
      sharedFacilities: [
        "Wi-Fi Biznet berkecepatan tinggi",
        "Dapur bersama lengkap & bersih",
        "Ruang jemur tertutup (aman saat hujan)",
        "Parkir motor teduh beratap",
        "Akses gerbang terkunci & lingkungan aman"
      ],
      rules: [
        "Khusus penghuni putri (mahasiswi / karyawati)",
        "Tamu lawan jenis dilarang masuk area kamar",
        "Menjaga kebersihan dapur & fasilitas bersama",
        "Menjaga ketenangan terutama di malam hari (di atas 22.00 WIB)",
        "Lapor pengelola sebelum membawa tamu menginap (khusus sesama putri/keluarga)"
      ]
    },
    {
      id: "batio-putra-1",
      code: "UNIT 02 • PUTRA 1",
      name: "Kost Batio Putra 1",
      alias: "Griya Batio Utama",
      gender: "putra",
      genderLabel: "Khusus Putra",
      availabilityStatus: "Tersedia",
      locationShort: "Watumas, Purwanegara",
      address:
        "Kawasan Watumas, Kel. Purwanegara, Kec. Purwokerto Utara, Kab. Banyumas, Jawa Tengah",
      accessHours: "Akses 24 jam (kunci sendiri)",
      wifi: "Wi-Fi Biznet Kencang",
      parking: "Parkir motor luas",
      startingPrice: 450000,
      startingPriceFormatted: "Rp450.000",
      image: "assets/images/batio-putra-1.jpg",
      imageAlt:
        "Foto asli fasad 2 lantai Kost Batio Putra 1 dengan kanopi parkir motor teduh dan spanduk BATIO Kost",
      shortDescription:
        "Unit utama khusus putra dengan akses 24 jam fleksibel, Wi-Fi Biznet stabil untuk kuliah/kerja, dan parkir motor lega.",
      fullDescription:
        "Kost Batio Putra 1 (Griya Batio Utama) menjadi favorit mahasiswa AMIKOM, UIN Saizu, UNWIKU, maupun pekerja muda di Purwokerto. Setiap kamar dilengkapi perabot esensial siap huni dengan area bersama yang mendukung produktivitas dan istirahat.",
      tags: ["Akses 24 Jam", "Wi-Fi Biznet", "Parkir Luas", "Dekat Kampus"],
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Kost+Batio+Griya+Batio+Putra+Watumas+Purwanegara+Purwokerto",
      rooms: [
        {
          id: "putra1-km-luar",
          name: "Kamar Standar (KM Luar)",
          bathroomType: "luar",
          bathroomLabel: "KM Luar",
          size: "3 x 3 m",
          price: 450000,
          priceFormatted: "Rp450.000",
          period: "/bulan",
          status: "Tersedia",
          highlights: [
            "Spring bed + bantal nyaman",
            "Meja belajar & lemari pakaian",
            "Akses Wi-Fi Biznet 24 jam",
            "Kamar mandi luar rutin dibersihkan"
          ]
        },
        {
          id: "putra1-km-dalam",
          name: "Kamar KM Dalam",
          bathroomType: "dalam",
          bathroomLabel: "KM Dalam",
          size: "3 x 3,5 m",
          price: 550000,
          priceFormatted: "Rp550.000",
          period: "/bulan",
          status: "Tersedia",
          highlights: [
            "Kamar mandi dalam pribadi",
            "Spring bed, bantal, meja & lemari",
            "Sirkulasi udara lega & terang",
            "Cocok untuk mahasiswa maupun pekerja"
          ]
        }
      ],
      roomFacilities: [
        "Spring bed & bantal",
        "Lemari pakaian",
        "Meja belajar & kursi",
        "Jendela dengan sirkulasi udara baik",
        "Pencahayaan ruangan terang"
      ],
      sharedFacilities: [
        "Akses keluar-masuk 24 jam",
        "Wi-Fi Biznet kencang & stabil",
        "Parkir motor luas & aman",
        "Dapur umum & ruang santai",
        "Area jemur pakaian memadai"
      ],
      rules: [
        "Khusus penghuni putra (mahasiswa / pekerja)",
        "Tamu lawan jenis dilarang masuk ke dalam kamar",
        "Parkir kendaraan dengan rapi di area yang disediakan",
        "Menjaga ketertiban, keamanan & kebersihan area bersama",
        "Dilarang keras membawa barang terlarang atau mengganggu tetangga"
      ]
    },
    {
      id: "batio-putra-2",
      code: "UNIT 03 • PUTRA 2",
      name: "Kost Batio Putra 2",
      alias: "Unit 2 / Kos Kakine",
      gender: "putra",
      genderLabel: "Khusus Putra",
      availabilityStatus: "Tersedia",
      locationShort: "Watumas / Jl. Letjend Pol. Soemarto",
      address:
        "Sekitar Watumas & Jl. Letjend Pol. Soemarto, Purwanegara, Purwokerto Utara, Jawa Tengah",
      accessHours: "Akses 24 jam (kunci sendiri)",
      wifi: "Wi-Fi Cepat",
      parking: "Parkir motor rapi & aman",
      startingPrice: 450000,
      startingPriceFormatted: "Rp450.000",
      image: "assets/images/batio-putra-2.jpg",
      imageAlt:
        "Foto asli fasad Kost Batio Putra 2 dengan aksen dinding kayu hangat, pohon hijau, dan area parkir beratap",
      shortDescription:
        "Suasana lebih tenang dan asri di dekat akses jalan utama, cocok untuk fokus belajar maupun bekerja dengan akses kuliner dekat.",
      fullDescription:
        "Kost Batio Putra 2 (Unit 2 / Kos Kakine) menawarkan suasana hunian yang lebih privat, teduh, dan tenang. Lokasinya strategis dekat Jl. Letjend Pol. Soemarto sehingga mudah menjangkau area kampus, warung makan, laundry, serta minimarket.",
      tags: ["Suasana Tenang", "Akses 24 Jam", "Dekat Kuliner", "Ventilasi Bagus"],
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Kos+Kakine+Watumas+Purwanegara+Purwokerto",
      rooms: [
        {
          id: "putra2-km-luar",
          name: "Kamar Reguler (KM Luar)",
          bathroomType: "luar",
          bathroomLabel: "KM Luar",
          size: "3 x 3 m",
          price: 450000,
          priceFormatted: "Rp450.000",
          period: "/bulan",
          status: "Tersedia",
          highlights: [
            "Spring bed nyaman + bantal",
            "Lemari pakaian & meja belajar",
            "Koridor teduh & lingkungan tenang",
            "Kamar mandi luar bersih"
          ]
        },
        {
          id: "putra2-km-dalam",
          name: "Kamar Luas (KM Dalam)",
          bathroomType: "dalam",
          bathroomLabel: "KM Dalam",
          size: "3,5 x 4 m",
          price: 600000,
          priceFormatted: "Rp600.000",
          period: "/bulan",
          status: "Terbatas",
          highlights: [
            "Ruang kamar lebih lega (3,5 x 4 m)",
            "Kamar mandi dalam pribadi",
            "Spring bed, lemari & sudut belajar",
            "Dekat akses minimarket & kuliner"
          ]
        }
      ],
      roomFacilities: [
        "Spring bed & bantal",
        "Lemari pakaian & meja belajar",
        "Ventilasi udara lancar",
        "Suasana kamar tenang untuk istirahat"
      ],
      sharedFacilities: [
        "Akses 24 jam dengan kunci masing-masing",
        "Wi-Fi cepat untuk kuliah & WFH",
        "Dapur bersama & ruang jemur",
        "Parkir motor aman di halaman kost",
        "Dekat warung makan, laundry & minimarket"
      ],
      rules: [
        "Khusus penghuni putra",
        "Tamu lawan jenis tidak diperkenankan masuk kamar",
        "Menjaga kebersihan kamar & area bersama",
        "Konfirmasi ke Ibu Cahyaningsih jika ada keluarga menginap",
        "Menjaga suara dan kenyamanan bersama terutama malam hari"
      ]
    },
    {
      id: "batio-putra-3",
      code: "UNIT 04 • PUTRA 3 (3 KAMAR)",
      name: "Kost Batio Putra 3",
      alias: "Menyatu Rumah Pemilik • Hanya 3 Kamar",
      gender: "putra",
      genderLabel: "Khusus Putra",
      availabilityStatus: "Tersedia",
      locationShort: "Watumas, Purwanegara (Rumah Pemilik)",
      address:
        "Kawasan Watumas, Kel. Purwanegara, Kec. Purwokerto Utara (Kamar menyatu dengan rumah pemilik)",
      accessHours: "Akses nyaman • Menyatu rumah pemilik",
      wifi: "Wi-Fi Cepat",
      parking: "Parkir motor aman di rumah pemilik",
      startingPrice: 450000,
      startingPriceFormatted: "Rp450.000",
      image: "assets/images/batio-putra-3.jpg",
      imageAlt:
        "Foto asli kamar Kost Batio Putra 3 yang tenang dan menyatu dengan rumah pemilik",
      shortDescription:
        "Hanya tersedia 3 kamar khusus putra dengan kamar mandi luar yang menyatu langsung dengan rumah pemilik — lebih tenang, aman, dan kekeluargaan.",
      fullDescription:
        "Kost Batio Putra 3 cocok untuk mahasiswa maupun pekerja yang mencari suasana sangat tenang dan tidak ramai. Hanya terdapat 3 kamar dengan fasilitas kamar mandi luar yang menyatu langsung dengan rumah pemilik sehingga keamanan dan kenyamanan lebih terjaga.",
      tags: ["Hanya 3 Kamar", "Menyatu Rumah Pemilik", "KM Luar Bersih", "Suasana Tenang"],
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Kost+Batio+Watumas+Purwanegara+Purwokerto",
      rooms: [
        {
          id: "putra3-km-luar",
          name: "Kamar Standar (KM Luar)",
          bathroomType: "luar",
          bathroomLabel: "KM Luar",
          size: "3 x 3 m",
          price: 450000,
          priceFormatted: "Rp450.000",
          period: "/bulan",
          status: "Tersedia",
          highlights: [
            "Eksklusif hanya 3 kamar (tidak ramai)",
            "Kamar menyatu langsung dengan rumah pemilik",
            "Kamar mandi luar bersih & terawat",
            "Kasur, bantal, rak/lemari pakaian & akses Wi-Fi"
          ]
        }
      ],
      roomFacilities: [
        "Kasur & bantal nyaman",
        "Rak / lemari pakaian kayu",
        "Ventilasi udara lancar",
        "Suasana kamar tenang (hanya 3 kamar)"
      ],
      sharedFacilities: [
        "Kamar mandi luar bersih & terawat",
        "Kamar menyatu dengan rumah pemilik (aman & kekeluargaan)",
        "Akses Wi-Fi cepat",
        "Parkir motor aman di lingkungan rumah pemilik",
        "Lingkungan Watumas yang tenang & dekat kampus"
      ],
      rules: [
        "Khusus penghuni putra (mahasiswa / pekerja)",
        "Menjaga sopan santun, ketenangan & kebersihan bersama keluarga pemilik",
        "Tamu lawan jenis tidak diperkenankan masuk area kamar",
        "Konfirmasi kepada pemilik apabila membawa tamu atau pulang terlalu larut",
        "Menjaga kebersihan kamar mandi luar & area bersama"
      ]
    }
  ],

  // -----------------------------------------------------------------------
  // 3. 6 KEUNGGULAN & FASILITAS UTAMA
  // -----------------------------------------------------------------------
  sharedHighlights: [
    {
      icon: "wifi",
      title: "Wi-Fi Biznet Kencang",
      description:
        "Koneksi internet stabil di seluruh area untuk menunjang kuliah online, tugas kampus, maupun kerja remote."
    },
    {
      icon: "clock",
      title: "Akses 24 Jam Fleksibel",
      description:
        "Unit putra dilengkapi akses 24 jam yang praktis untuk jadwal kuliah malam atau shift kerja, dengan lingkungan tetap terjaga."
    },
    {
      icon: "bike",
      title: "Parkir Motor Luas & Aman",
      description:
        "Halaman parkir tertata rapi dan teduh khusus kendaraan roda dua agar motor penghuni aman dari panas maupun hujan."
    },
    {
      icon: "utensils",
      title: "Dapur Bersama Bersih",
      description:
        "Tersedia area memasak bersama yang rapi sehingga penghuni bisa lebih hemat menyiapkan makanan sehari-hari."
    },
    {
      icon: "leaf",
      title: "Lingkungan Asri & Nyaman",
      description:
        "Berada di kawasan pemukiman Watumas yang tenang dengan sirkulasi udara sejuk dan suasana hangat serasa di rumah."
    },
    {
      icon: "pin",
      title: "Lokasi Dekat Kampus",
      description:
        "Menit-menit singkat menuju AMIKOM, UIN Saizu, UNWIKU, UNSOED, laundry, minimarket, dan kuliner mahasiswa."
    }
  ],

  // -----------------------------------------------------------------------
  // 4. LOKASI STRATEGIS & ESTIMASI WAKTU TEMPUH
  // -----------------------------------------------------------------------
  nearbyPlaces: [
    {
      name: "Minimarket, Laundry & Kuliner Watumas",
      category: "Kebutuhan Harian",
      time: "± 2 menit"
    },
    {
      name: "Universitas Amikom Purwokerto",
      category: "Kampus",
      time: "± 5 menit"
    },
    {
      name: "UIN Saizu Purwokerto",
      category: "Kampus",
      time: "± 6 menit"
    },
    {
      name: "Universitas Wijaya Kusuma (UNWIKU)",
      category: "Kampus",
      time: "± 7 menit"
    },
    {
      name: "Universitas Jenderal Soedirman (UNSOED)",
      category: "Kampus",
      time: "± 10–12 menit"
    },
    {
      name: "Stasiun Purwokerto & Alun-Alun",
      category: "Akses Kota",
      time: "± 12–15 menit"
    }
  ],

  // -----------------------------------------------------------------------
  // 5. TESTIMONI PENGHUNI
  // -----------------------------------------------------------------------
  testimonials: [
    {
      name: "Nabila R.",
      unit: "Kost Batio Putri",
      role: "Mahasiswi UIN Saizu",
      quote:
        "Suasananya tenang banget buat belajar dan istirahat. Ibu Cahyaningsih juga ramah dan responsif kalau ada kebutuhan di kost. Rasanya nyaman seperti di rumah sendiri."
    },
    {
      name: "Raka Pratama",
      unit: "Kost Batio Putra 1",
      role: "Mahasiswa AMIKOM Purwokerto",
      quote:
        "Wi-Fi Biznet-nya lancar buat ngerjain tugas dan meeting. Ke kampus dekat, parkir motornya lega, dan mau cari makan malam juga gampang di sekitar Watumas."
    },
    {
      name: "Dimas Arya",
      unit: "Kost Batio Putra 2",
      role: "Karyawan Swasta",
      quote:
        "Suka karena lingkungannya nggak bising, kamar terang, dan sirkulasi udaranya enak. Cocok banget buat yang butuh istirahat maksimal sepulang kerja."
    }
  ],

  // -----------------------------------------------------------------------
  // 6. PERTANYAAN UMUM (FAQ)
  // -----------------------------------------------------------------------
  faqs: [
    {
      question: "Bagaimana cara cek kamar kosong dan menjadwalkan survei?",
      answer:
        "Silakan pilih unit kost yang diminati lalu isi formulir survei di halaman ini atau langsung hubungi Ibu Cahyaningsih melalui WhatsApp 0813-4953-5388. Survei dilayani setiap hari pukul 08.00 – 20.00 WIB dengan konfirmasi jadwal terlebih dahulu."
    },
    {
      question: "Apa perbedaan utama antara keempat unit Kost Batio?",
      answer:
        "Kost Batio Putri (Griya Batio Putri) dikhususkan bagi mahasiswi/karyawati dengan pengamanan gerbang lebih ketat dan area jemur tertutup. Kost Batio Putra 1 (Utama) cocok bagi yang menyukai akses 24 jam dan parkir luas di unit utama, Putra 2 (Kos Kakine) menawarkan suasana lebih tenang dan teduh dekat Jl. Letjend Pol. Soemarto, sedangkan Putra 3 hanya terdiri dari 3 kamar dengan kamar mandi luar yang menyatu langsung dengan rumah pemilik — lebih tenang, aman, dan kekeluargaan."
    },
    {
      question: "Apakah harga sewa sudah termasuk Wi-Fi dan listrik?",
      answer:
        "Fasilitas Wi-Fi dan air umumnya sudah termasuk dalam sewa bulanan. Untuk ketentuan pemakaian listrik kamar atau perangkat elektronik tambahan (seperti rice cooker/dispenser pribadi), detailnya akan dikonfirmasi langsung oleh Ibu Cahyaningsih sesuai tipe kamar yang dipilih."
    },
    {
      question: "Bagaimana sistem pembayaran sewa kost?",
      answer:
        "Pembayaran dapat dilakukan secara bulanan dengan opsi DP untuk mengunci kamar pilihan. Silakan tanyakan ketersediaan serta opsi pembayaran per 3/6/12 bulan melalui WhatsApp pengelola."
    },
    {
      question: "Apakah tersedia parkir untuk motor?",
      answer:
        "Ya, keempat unit Kost Batio dilengkapi area parkir khusus kendaraan roda dua yang rapi, teduh, dan aman di lingkungan kost."
    },
    {
      question: "Bagaimana aturan tamu dan keluarga yang berkunjung?",
      answer:
        "Tamu lawan jenis tidak diperkenankan masuk ke dalam kamar demi kenyamanan bersama. Keluarga atau kerabat sesama gender dapat berkunjung dengan menjaga ketertiban dan mengonfirmasi pengelola jika berencana menginap."
    }
  ],

  // -----------------------------------------------------------------------
  // 7. GALERI FOTO ASLI KOST BATIO
  // -----------------------------------------------------------------------
  gallery: [
    {
      image: "assets/images/galeri-01.jpg",
      category: "Parkir Motor",
      title: "Parkiran Motor Beratap & Teduh",
      alt: "Foto asli area parkir motor beratap di Kost Batio dengan aksen kisi kayu cokelat hangat"
    },
    {
      image: "assets/images/galeri-02.jpg",
      category: "Interior Kamar",
      title: "Kamar Berjendela & Kipas Angin",
      alt: "Foto asli interior kamar Kost Batio lengkap dengan kasur, kipas angin, lemari kayu, dan dua jendela ventilasi"
    },
    {
      image: "assets/images/galeri-03.jpg",
      category: "Area Atas",
      title: "Koridor & Tangga Lantai 2",
      alt: "Foto asli koridor lantai atas Kost Batio yang terang dengan pagar tangga rapi dan pintu kamar kayu"
    },
    {
      image: "assets/images/galeri-04.jpg",
      category: "Sirkulasi Udara",
      title: "Lorong Terang dengan Skylight",
      alt: "Foto asli lorong dalam Kost Batio yang bersih dengan pencahayaan alami dari skylight atas"
    },
    {
      image: "assets/images/galeri-05.jpg",
      category: "Area Parkir",
      title: "Carport & Halaman Parkir Luas",
      alt: "Foto asli area carport beratap Kost Batio yang dapat menampung motor dan kendaraan penghuni"
    },
    {
      image: "assets/images/galeri-06.jpg",
      category: "Kamar Mandi",
      title: "Kamar Mandi Bersih Keramik Krem",
      alt: "Foto asli kamar mandi Kost Batio yang bersih dengan keramik bernuansa krem hangat"
    }
  ]
};
