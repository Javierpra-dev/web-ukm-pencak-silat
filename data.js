/**
 * ============================================================================
 * PUSAT DATA WEBSITE UKM PENCAK SILAT UNIVERSITAS SEMARANG (USM)
 * ============================================================================
 * PETUNJUK PENGEDITAN:
 * 1. Seluruh isi website, daftar perguruan, dan path gambar/3D diatur di sini.
 * 2. Bagian bertanda [Isi ...] atau [Nama ...] adalah placeholder. Ganti teks
 *    di dalam tanda kutip "..." sesuai data asli tanpa menyentuh index.html.
 * 3. Jumlah logo perguruan yang melayang di Hero dan tampil di Grid Perguruan
 *    otomatis menyesuaikan jumlah item di dalam array `perguruan`.
 * ============================================================================
 */

const UKM_DATA = {
  // ==========================================================================
  // 1. IDENTITAS UKM & HERO
  // ==========================================================================
  identity: {
    ukmName: "UKM Pencak Silat",
    university: "Universitas Semarang (USM)",
    ukmLogo: "/assets/logos/ukm-usm.png", // Logo UKM Pencak Silat USM
    ipsiLogo: "/assets/logos/ipsi.png", // Taruh file logo IPSI di /assets/logos/ipsi.png (otomatis tampil placeholder lingkaran "IPSI" jika file belum ada)
    ipsiLabel: "IPSI",
    ipsiFullName: "Ikatan Pencak Silat Indonesia",
    heroEyebrow: "UKM PENCAK SILAT • UNIVERSITAS SEMARANG (USM)",
    heroHeadline: "Satu wadah untuk semua perguruan.",
    heroSubtext:
      "Semua perguruan pencak silat bisa join! UKM Pencak Silat Universitas Semarang (USM) menaungi seluruh aliran dan perguruan di bawah IPSI (termasuk perguruan lainnya/dll. yang belum tercantum gambarnya) maupun mahasiswa pemula.",
    primaryCtaText: "Gabung Sekarang",
    secondaryCtaText: "Lihat Prestasi",
    groupPhoto: "/assets/photos/foto-bersama-ukm.jpg", // Foto bersama seluruh anggota UKM
    groupPhotoCaption: "Keluarga Besar UKM Pencak Silat Universitas Semarang (USM)"
  },

  // ==========================================================================
  // 2. DAFTAR PERGURUAN NAUNGAN (MELAYANG DI HERO & TAMPIL DI SECTION 02)
  // Catatan:
  // - fullName    : Nama lengkap resmi perguruan (kosongkan agar pakai 'nama').
  // - description : Penjelasan singkat mengenai perguruan tersebut.
  // ==========================================================================
  perguruan: [
    {
      nama: "IKSPI Kera Sakti",
      logo: "/assets/logos/perguruan-1.png",
      fullName: "IKSPI Kera Sakti",
      description:
        "Ikatan Keluarga Silat Putra Indonesia (IKSPI) Kera Sakti adalah perguruan pencak silat asal Madiun yang memadukan jurus silat Nusantara dengan teknik kungfu aliran kera serta pembinaan kerohanian."
    },
    {
      nama: "Perisai Diri",
      logo: "/assets/logos/perguruan-2.png",
      fullName: "Perisai Diri",
      description:
        "Keluarga Silat Nasional Indonesia Perisai Diri adalah perguruan pencak silat asal Surabaya yang dikenal dengan teknik serang-hindar cepat, terukur, dan efektif."
    },
    {
      nama: "INSEBA",
      logo: "/assets/logos/perguruan-3.png",
      fullName: "INSEBA (Indonesia Seni Bela Diri)",
      description:
        "Indonesia Seni Bela Diri (INSEBA) adalah perguruan pencak silat modern asal Surakarta yang memadukan pencak silat dengan unsur karate, judo, dan bela diri praktis di bawah naungan IPSI."
    },
    {
      nama: "Setia Hati Terate",
      logo: "/assets/logos/perguruan-4.png",
      fullName: "Persaudaraan Setia Hati Terate (PSHT)",
      description:
        "Persaudaraan Setia Hati Terate (PSHT) adalah perguruan pencak silat asal Madiun yang menjunjung tinggi nilai persaudaraan, olah raga bela diri, serta pembentukan pribadi berbudi pekerti luhur."
    },
    {
      nama: "GABSIMO",
      logo: "/assets/logos/perguruan-5.png",
      fullName: "GABSIMO (Gabungan Silat Modern)",
      description:
        "Gabungan Silat Modern (GABSIMO) adalah perguruan pencak silat asal Jepara, Jawa Tengah, yang menggabungkan teknik bela diri modern untuk melatih ketahanan fisik, pertahanan diri, dan kedisiplinan."
    },
    {
      nama: "Pagar Nusa",
      logo: "/assets/logos/perguruan-6.png",
      fullName: "PSNU Pagar Nusa",
      description:
        "Pencak Silat Nahdlatul Ulama (PSNU) Pagar Nusa adalah perguruan pencak silat di bawah naungan NU yang memadukan seni bela diri tradisional Nusantara dengan akhlak mulia dan pengabdian kepada bangsa."
    },
    {
      nama: "Setia Hati Winongo",
      logo: "/assets/logos/perguruan-7.png",
      fullName: "Persaudaraan Setia Hati Winongo (PSHW)",
      description:
        "Persaudaraan Setia Hati Winongo Tunas Muda (PSHW) adalah perguruan pencak silat asal Madiun yang mengutamakan ikatan persaudaraan, olah kanuragan, dan olah batin untuk membentuk karakter ksatria."
    }
    /*
    // CONTOH MENAMBAH PERGURUAN BARU (Hapus komentar untuk mengaktifkan):
    ,{
      nama: "[Nama Perguruan]",
      logo: "/assets/logos/perguruan-8.png",
      fullName: "[Nama Lengkap Perguruan]",
      description: "[Deskripsi singkat satu kalimat tentang perguruan]"
    }
    */
  ],

  // ==========================================================================
  // 3. BARIS STATISTIK HERO
  // Catatan: Jumlah perguruan otomatis dihitung dari UKM_DATA.perguruan.length
  // ==========================================================================
  stats: {
    memberCount: 25, // Kurang lebih 25 orang anggota aktif
    generalChampionCount: 9, // Total 9 Gelar Juara Umum (2023 - 2026)
    generalChampionNote: "Semarang • Kendal • Surabaya • Magelang • Kebumen",
    foundedYear: "[Isi tahun berdiri]" // Ganti placeholder ini dengan tahun berdiri resmi UKM (misal: "1998")
  },

  // ==========================================================================
  // 4. PROFIL UKM (SECTION 01 - BENTO GRID)
  // ==========================================================================
  profile: {
    paragraphs: [
      "UKM Pencak Silat Universitas Semarang (USM) adalah unit kegiatan mahasiswa resmi di Universitas Semarang yang menjadi wadah bersama bagi mahasiswa dari seluruh aliran dan perguruan pencak silat di bawah naungan IPSI.",
      "Melalui pembinaan rutin dan kekompakan lintas perguruan, kontingen UKM Pencak Silat Universitas Semarang telah mencatatkan prestasi Juara Umum di Semarang, Juara Umum di Kendal, hingga kejuaraan terakhir yang diikuti di Surabaya."
    ],
    trainingPhoto: "/assets/photos/foto-latihan.jpg",
    trainingPhotoCaption: "Latihan Rutin UKM Pencak Silat Universitas Semarang",
    vision:
      "Menjadi wadah pembinaan pencak silat yang menyatukan seluruh perguruan di Universitas Semarang, melahirkan atlet berprestasi, berkarakter, dan menjunjung tinggi nilai luhur pencak silat.",
    missions: [
      "Menaungi dan mempersatukan seluruh perguruan pencak silat di lingkungan Universitas Semarang di bawah naungan IPSI.",
      "Membina atlet secara berjenjang dan disiplin untuk meraih prestasi di tingkat daerah, nasional, dan seterusnya.",
      "Menanamkan nilai pencak silat, yaitu sikap kesatria, sopan santun, sportivitas, dan rasa persaudaraan, dalam kehidupan sehari-hari anggota.",
      "Membangun organisasi yang solid, terbuka, dan profesional melalui regenerasi kepengurusan yang berkelanjutan.",
      "Kemitraan dan jejaring: Membangun kerja sama dengan pihak universitas, IPSI daerah, pemerintah, dan sponsor untuk mendukung sarana, prasarana, dan pendanaan kegiatan.",
      "Kesejahteraan dan keseimbangan akademik: Mendorong anggota agar berprestasi di bidang akademik maupun olahraga, serta menjaga kesehatan fisik dan mental."
    ],
    schedule: "Senin & Selasa, Pukul 18.00 WIB (Jadwal dapat menyesuaikan situasi & kondisi)",
    location: "Auditorium USM (Universitas Semarang)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Auditorium+Universitas+Semarang+USM"
  },

  // ==========================================================================
  // 5. PERGURUAN NAUNGAN (SECTION 02)
  // ==========================================================================
  perguruanSection: {
    title: "Satu Wadah dalam Satu Logo yaitu IPSI",
    description:
      "Semua perguruan pencak silat bisa bergabung di UKM Pencak Silat Universitas Semarang! Selain 7 perguruan yang logonya tampil di bawah, seluruh perguruan lainnya (dll.) di bawah naungan IPSI maupun mahasiswa baru yang belum pernah ikut perguruan mana pun sangat terbuka untuk join."
  },

  // ==========================================================================
  // 6. SECTION 3D: PENDEKAR IPSI INTERAKTIF (SECTION 03)
  // ==========================================================================
  model3D: {
    imagePath: "/assets/photos/pendekar-ipsi.png",
    glbPath: "/assets/models/pendekar-ipsi.glb",
    altText: "Karakter 3D Pendekar Seragam IPSI Lengkap",
    fallbackTitle: "Pendekar IPSI • UKM Pencak Silat USM",
    fallbackSubtitle: "Gerakkan kursor di area karakter untuk efek 3D Parallax, atau klik atribut di samping untuk fokus kamera.",
    hotspots: [
      {
        slot: "hotspot-lambang",
        badgeNum: "01",
        targetX: "56.5%",
        targetY: "36.5%",
        zoomScale: 1.46,
        panX: "-8%",
        panY: "14%",
        camRotY: -15,
        camRotX: 5,
        calloutPos: "bottom",
        title: "Lambang IPSI & Identitas Kontingen",
        shortExplain: "Ini adalah badge resmi IPSI di dada kiri — simbol satu wadah pemersatu seluruh perguruan silat di USM.",
        text: "Badge lambang resmi Ikatan Pencak Silat Indonesia (IPSI) di dada kiri yang melambangkan satu wadah pemersatu seluruh aliran dan perguruan pencak silat di Universitas Semarang."
      },
      {
        slot: "hotspot-baju",
        badgeNum: "02",
        targetX: "46%",
        targetY: "38%",
        zoomScale: 1.38,
        panX: "4%",
        panY: "12%",
        camRotY: 14,
        camRotX: 4,
        calloutPos: "bottom",
        title: "Baju Sakral Hitam Standar IPSI",
        shortExplain: "Ini adalah baju kurung hitam berkerah tegak kancing 3 standar IPSI — melambangkan keteguhan & jiwa ksatria.",
        text: "Seragam baju kurung hitam berlengan longgar dengan kerah tegak berkancing tiga serta celana komprang standar IPSI yang melambangkan keteguhan, kesederhanaan, dan jiwa ksatria."
      },
      {
        slot: "hotspot-sabuk",
        badgeNum: "03",
        targetX: "48.5%",
        targetY: "52.5%",
        zoomScale: 1.44,
        panX: "2%",
        panY: "-2%",
        camRotY: -12,
        camRotX: 8,
        calloutPos: "bottom",
        title: "Sabuk Simpul Pesilat",
        shortExplain: "Ini adalah sabuk pengikat pinggang pendekar — simbol ikatan persaudaraan, disiplin, dan kesiapan bertanding.",
        text: "Sabuk pengikat pinggang baju sakral pendekar dengan simpul khas pencak silat sebagai simbol ikatan persaudaraan lintas perguruan, kedisiplinan, dan kesiapan di atas matras."
      },
      {
        slot: "hotspot-sikap",
        badgeNum: "04",
        targetX: "50%",
        targetY: "86%",
        zoomScale: 1.34,
        panX: "0%",
        panY: "-20%",
        camRotY: 10,
        camRotX: 12,
        calloutPos: "top",
        title: "Sikap Siaga & Pijakan Matras",
        shortExplain: "Ini adalah pijakan kaki telanjang di atas matras — mencerminkan keseimbangan kuda-kuda, adab, & sportivitas.",
        text: "Sikap berdiri tegak bertelanjang kaki di atas matras gelanggang yang mencerminkan keseimbangan kuda-kuda, rasa hormat, sportivitas, dan kesiapan mental pendekar USM."
      }
    ]
  },

  // ==========================================================================
  // 7. PRESTASI (SECTION 04 - JUARA UMUM & ATLET UNGGULAN)
  // ==========================================================================
  achievements: {
    // 7a. Sorotan Juara Umum (9 Gelar Juara Umum Kontingen UKM Pencak Silat USM)
    generalChampions: [
      {
        number: "01",
        tag: "Juli 2026",
        labelRed: "Juara Umum II",
        city: "Surabaya",
        eventName: "Surabaya City of Heroes Championship 2026",
        year: "Juli 2026",
        links: [
          {
            label: "Berita Resmi USM",
            url: "https://usm.ac.id/id/ukm-pencak-silat-usm-raih-juara-umum-ii-pada-surabaya-city-of-heroes-championship-2026/"
          }
        ]
      },
      {
        number: "02",
        tag: "Februari 2026 • 7 Emas, 3 Perak",
        labelRed: "Juara Umum",
        city: "Kendal",
        eventName: "Kendal Open Championship 2026",
        year: "Februari 2026",
        links: [
          {
            label: "Berita Resmi USM",
            url: "https://usm.ac.id/id/ukm-pencak-silat-usm-juara-umum-kendal-open-championship-2026/"
          },
          {
            label: "Laporan Warta USM",
            url: "https://warta.usm.ac.id/ukm-pencaksilat-usm-raih-7-emas-dan-3-perak-juara-umum-kendal-open-championship-2026/"
          }
        ]
      },
      {
        number: "03",
        tag: "Tahun 2025",
        labelRed: "Juara Umum I",
        city: "Semarang",
        eventName: "Kejuaraan Pencak Silat Semarang Open Championship 2025",
        year: "2025"
      },
      {
        number: "04",
        tag: "Tahun 2025",
        labelRed: "Juara Umum I",
        city: "Jawa Tengah",
        eventName: "Kejuaraan Pencak Silat Piala Kapolda Jawa Tengah 2025",
        year: "2025"
      },
      {
        number: "05",
        tag: "Tingkat Nasional • 2025",
        labelRed: "Juara Umum I",
        city: "Kendal",
        eventName: "Kejuaraan Pencak Silat DPRD Kendal Open Tingkat Nasional 2025",
        year: "2025"
      },
      {
        number: "06",
        tag: "Tingkat Nasional • 2024",
        labelRed: "Juara Umum I",
        city: "Magelang",
        eventName: "Magelang Nasional Pencak Silat Tournament 2024",
        year: "2024"
      },
      {
        number: "07",
        tag: "Juli 2024 • 7 Emas",
        labelRed: "Juara Umum I",
        city: "Kebumen",
        eventName: "Kabumian Championship 1 / Piala Bupati Kebumen 2024",
        year: "Juli 2024",
        links: [
          {
            label: "Berita Resmi USM",
            url: "https://usm.ac.id/id/raih-7-emas-pencaksilat-usm-juara-umum-di-kejuaraan-piala-bupati-kebumen-2024/"
          }
        ]
      },
      {
        number: "08",
        tag: "Februari 2024",
        labelRed: "Juara Umum",
        city: "Kendal",
        eventName: "Kejuaraan Pencak Silat Piala Dandim dan IPSI Kabupaten Kendal 2024",
        year: "Februari 2024",
        links: [
          {
            label: "Berita Kemahasiswaan USM",
            url: "https://mahasiswa.usm.ac.id/usm-sikat-gelar-juara-umum-kejuaraan-pencak-silat-piala-dandim-cup-kendal/"
          }
        ]
      },
      {
        number: "09",
        tag: "Maret 2023 • 11 Emas",
        labelRed: "Juara Umum I",
        city: "Widuri Open 4",
        eventName: "Widuri Open 4 Pencak Silat Championship 2023 (Kelas Dewasa)",
        year: "Maret 2023",
        links: [
          {
            label: "Berita Resmi USM",
            url: "https://usm.ac.id/id/atlet-silat-usm-borong-11-emas-dan-raih-pesilat-terbaik-dalam-widuri-open-4-pencak-silat-championship/"
          }
        ]
      }
    ],

    // 7b. Daftar 10 Atlet Berprestasi USM
    // Catatan:
    // - Pada kartu profil di halaman depan otomatis hanya menampilkan 2 juara pertama.
    // - Ketika kartu profil atlet diklik, akan muncul pop-up berisi SELURUH daftar juara
    //   di dalam array `titles` (silakan tambah baris di dalam `titles` sebanyak apa pun).
    athletes: [
      {
        number: "01",
        badge: "Atlet Berprestasi USM",
        name: "Rengga Riski",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas A / Under Dewasa Putra",
        totalWins: "9 Medali (4 Emas, 2 Perak, 3 Perunggu)",
        titles: [
          "Juara 1 Kelas A Dewasa — Magelang Pencak Silat Tournament 2024",
          "Juara 1 Kelas Under Dewasa — Piala Kapolda Jateng 2025",
          "Juara 1 Kelas A Dewasa — DPRD Kendal Open 2025",
          "Juara 1 Kelas A Dewasa — Kendal Open Championship 2026",
          "Juara 2 Kelas A Dewasa — Kendal Championship 2024",
          "Juara 2 Kelas Under Dewasa — POMPROV Jateng 2025",
          "Juara 3 Kelas A Dewasa — SPOC 2023",
          "Juara 3 Kelas A Dewasa — SPOC 2025",
          "Juara 3 Kelas A Dewasa — Surabaya City of Heroes 2026"
        ]
      },
      {
        number: "02",
        badge: "Atlet Berprestasi USM",
        name: "Reza Ardhianto",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas Under/A Dewasa Putra",
        totalWins: "6 Medali (4 Emas, 1 Perak, 1 Perunggu)",
        titles: [
          "Juara 1 Kejuaraan Pencak Silat Piala Kapolda Jawa Tengah 2025",
          "Juara 1 Kendal Open Championship 2026",
          "Juara 1 Semarang Open Championship 2025",
          "Juara 2 Piala Walikota Surakarta 2026",
          "Juara 3 Lawang Sewu Championship 2026",
          "Juara 1 Surabaya City of Heroes Championship"
        ]
      },
      {
        number: "03",
        badge: "Atlet Berprestasi USM",
        name: "Sofia Aprilia Arimuti",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas B Dewasa Putri",
        totalWins: "[Isi total kemenangan]",
        titles: [
          "[Isi daftar juara 1 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 2 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 3 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 4 — nama kejuaraan, tingkat & tahun]"
        ]
      },
      {
        number: "04",
        badge: "Atlet Berprestasi USM",
        name: "Anzalina Kurniasari",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas C / D Dewasa Putri",
        totalWins: "14 Medali (4 Emas, 7 Perak, 3 Perunggu)",
        titles: [
          "Juara 1 Tanding Kelas C Putri — Kejuaraan Pencak Silat Semarang Open Championship 2025",
          "Juara 1 Tanding Kelas C Putri — Kejuaraan Pencak Silat Surabaya City of Heroes",
          "Juara 1 Tanding Kelas C Putri — Magelang Pencak Silat Nasional Tournament",
          "Juara 1 Tanding Kelas D Putri — Kejuaraan Pencak Silat Putech Tingkat Nasional",
          "Juara 2 Tanding Kelas C Putri — Tugumuda Championship V",
          "Juara 2 Tanding Kelas C Putri — Kejurnas Pencak Silat Semarang Open Championship 2024",
          "Juara 2 Tanding Kelas C Putri — Perisai Diri Cup IV 2025",
          "Juara 2 Tanding Kelas C Putri — Kejuaraan Pencak Silat DPRD Kendal Open Championship Tingkat Nasional 2025",
          "Juara 2 Tanding Kelas C Putri — Kejuaraan Pencak Silat Kota Wali Championship 2025",
          "Juara 2 Tanding Kelas C Putri — Kejuaraan Pencak Silat Kendal Open Championship 2026",
          "Juara 2 Tanding Kelas C Putri — Kota Wali Championship 4",
          "Juara 3 Tanding Kelas C Putri — Pekan Olahraga Mahasiswa Provinsi Jawa Tengah (POMPROV)",
          "Juara 3 Tanding Kelas C Putri — Kejuaraan Pencak Silat Piala Kapolda Jawa Tengah",
          "Juara 3 Tanding Kelas C Putri — Lawang Sewu Pencak Silat Open Championship 2026"
        ]
      },
      {
        number: "05",
        badge: "Atlet Berprestasi USM",
        name: "M. Javier Athaya Azka Pratama",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas F Dewasa Putra",
        totalWins: "6 Medali (1 Emas, 4 Perak, 1 Perunggu)",
        titles: [
          "Juara 2 Kelas F Dewasa Putra — Kejuaraan Pencak Silat Surabaya City of Heroes 2026",
          "Juara 2 Kelas F Dewasa Putra — Kejuaraan Pencak Silat Kendal Open Championship 2026",
          "Juara 1 Kelas F Dewasa Putra — Kejuaraan Pencak Silat DPRD Kendal Open Tingkat Nasional 2025",
          "Juara 2 Kelas F Dewasa Putra — Kejuaraan Pencak Silat Piala Kapolda Jawa Tengah 2025",
          "Juara 3 Kelas F Dewasa Putra — Kejuaraan Pencak Silat Semarang Open Championship 2025",
          "Juara 2 Kelas F Dewasa Putra — Magelang Nasional Pencak Silat Tournament 2024"
        ]
      },
      {
        number: "06",
        badge: "Atlet Berprestasi USM",
        name: "Axel Muhammad Faza",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas E Dewasa Putra",
        totalWins: "[Isi total kemenangan]",
        titles: [
          "[Isi daftar juara 1 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 2 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 3 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 4 — nama kejuaraan, tingkat & tahun]"
        ]
      },
      {
        number: "07",
        badge: "Atlet Berprestasi USM",
        name: "Devis Prabu Artha",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas I Dewasa Putra",
        totalWins: "2 Medali Emas",
        titles: [
          "Juara 1 Kelas I Dewasa — SPOC 2024",
          "Juara 1 Kelas I Dewasa — Kendal Championship 2025"
        ]
      },
      {
        number: "08",
        badge: "Atlet Berprestasi USM",
        name: "Ira Nur Juliana",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas F Dewasa Putri",
        totalWins: "[Isi total kemenangan]",
        titles: [
          "[Isi daftar juara 1 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 2 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 3 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 4 — nama kejuaraan, tingkat & tahun]"
        ]
      },
      {
        number: "09",
        badge: "Atlet Berprestasi USM",
        name: "Devi Nanda Irana",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas G Dewasa Putri",
        totalWins: "[Isi total kemenangan]",
        titles: [
          "[Isi daftar juara 1 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 2 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 3 — nama kejuaraan, tingkat & tahun]",
          "[Isi daftar juara 4 — nama kejuaraan, tingkat & tahun]"
        ]
      },
      {
        number: "10",
        badge: "Atlet Berprestasi USM",
        name: "Farhan Akif Wibowo",
        photo: "/assets/photos/placeholder-atlet.svg",
        categoryClass: "Kelas E Dewasa Putra",
        totalWins: "1 Medali (1 Perak)",
        titles: [
          "Juara 2 Kelas E Dewasa — PU Tech Open Championship II 2026"
        ]
      }
    ]
  },

  // ==========================================================================
  // 8. TIM PENGURUS (SECTION 05)
  // ==========================================================================
  team: {
    period: "Periode 2025–2026",
    // Ketua Umum & Wakil Ketua (Tampil menonjol dengan foto besar)
    leaders: [
      {
        role: "Ketua Umum",
        name: "Axel Muhammad Faza",
        photo: "/assets/photos/placeholder-pengurus.svg" // Ganti dengan "/assets/photos/axel.jpg"
      },
      {
        role: "Wakil Ketua",
        name: "Muhammad Javier Athaya Azka Pratama",
        photo: "/assets/photos/placeholder-pengurus.svg" // Ganti dengan "/assets/photos/javier.jpg"
      }
    ],
    // Sekretaris, Bendahara & Struktur Divisi Lain
    board: [
      {
        role: "Sekretaris",
        name: "Bunga Dara",
        photo: "/assets/photos/placeholder-pengurus.svg" // Ganti dengan "/assets/photos/bunga.jpg"
      },
      {
        role: "Bendahara",
        name: "Sofia Aprilia Arimuti",
        photo: "/assets/photos/placeholder-pengurus.svg" // Ganti dengan "/assets/photos/sofia.jpg"
      },
      {
        role: "Humas",
        name: "Ira Nur Juliana",
        photo: "/assets/photos/placeholder-pengurus.svg"
      },
      {
        role: "Acara",
        name: "Devis Prabu Artha",
        photo: "/assets/photos/placeholder-pengurus.svg"
      },
      {
        role: "Prestasi",
        name: "Anzalina Kurniasari",
        photo: "/assets/photos/placeholder-pengurus.svg"
      },
      {
        role: "Perkab",
        name: "Reza Ardhianto",
        photo: "/assets/photos/placeholder-pengurus.svg"
      },
      {
        role: "Media",
        name: "Puguh Setiawan",
        photo: "/assets/photos/placeholder-pengurus.svg"
      }
      /*
      // CONTOH MENAMBAH DIVISI LAIN (Hapus komentar ini untuk menambah pengurus divisi):
      ,{
        role: "[Isi nama jabatan / divisi]",
        name: "[Isi nama pengurus]",
        photo: "/assets/photos/placeholder-pengurus.svg"
      }
      */
    ]
  },

  // ==========================================================================
  // 9. JEJAK TANDING (SECTION 06 - TIMELINE VERTIKAL & MARQUEE KOTA)
  // ==========================================================================
  trackRecord: {
    marqueeCities: [
      "SURABAYA — JUARA UMUM",
      "SEMARANG OPEN 2025 — JUARA UMUM I",
      "PIALA KAPOLDA JATENG 2025 — JUARA UMUM I",
      "DPRD KENDAL OPEN NASIONAL 2025 — JUARA UMUM I",
      "KENDAL OPEN 2026 — JUARA UMUM",
      "MAGELANG NASIONAL 2024 — JUARA UMUM I",
      "PIALA BUPATI KEBUMEN 2024 — JUARA UMUM I",
      "WIDURI OPEN 4 — JUARA UMUM I"
    ],
    timeline: [
      {
        isLatest: true,
        badge: "Kejuaraan Terakhir • Juli 2026",
        city: "Surabaya",
        result: "Juara Umum II",
        officialEventName: "Surabaya City of Heroes Championship 2026",
        year: "Juli 2026",
        links: [
          {
            label: "Baca Berita Resmi USM",
            url: "https://usm.ac.id/id/ukm-pencak-silat-usm-raih-juara-umum-ii-pada-surabaya-city-of-heroes-championship-2026/"
          }
        ]
      },
      {
        isLatest: false,
        badge: "Februari 2026 • 7 Emas & 3 Perak",
        city: "Kendal",
        result: "Juara Umum",
        officialEventName: "Kendal Open Championship 2026",
        year: "Februari 2026",
        links: [
          {
            label: "Berita Resmi USM",
            url: "https://usm.ac.id/id/ukm-pencak-silat-usm-juara-umum-kendal-open-championship-2026/"
          },
          {
            label: "Laporan Warta USM",
            url: "https://warta.usm.ac.id/ukm-pencaksilat-usm-raih-7-emas-dan-3-perak-juara-umum-kendal-open-championship-2026/"
          }
        ]
      },
      {
        isLatest: false,
        badge: "Tahun 2025",
        city: "Semarang",
        result: "Juara Umum I",
        officialEventName: "Kejuaraan Pencak Silat Semarang Open Championship 2025",
        year: "2025"
      },
      {
        isLatest: false,
        badge: "Tahun 2025 • Tingkat Provinsi",
        city: "Jawa Tengah",
        result: "Juara Umum I",
        officialEventName: "Kejuaraan Pencak Silat Piala Kapolda Jawa Tengah 2025",
        year: "2025"
      },
      {
        isLatest: false,
        badge: "Tahun 2025 • Tingkat Nasional",
        city: "Kendal",
        result: "Juara Umum I",
        officialEventName: "Kejuaraan Pencak Silat DPRD Kendal Open Tingkat Nasional 2025",
        year: "2025"
      },
      {
        isLatest: false,
        badge: "Tahun 2024 • Tingkat Nasional",
        city: "Magelang",
        result: "Juara Umum I",
        officialEventName: "Magelang Nasional Pencak Silat Tournament 2024",
        year: "2024"
      },
      {
        isLatest: false,
        badge: "Juli 2024 • 7 Medali Emas",
        city: "Kebumen",
        result: "Juara Umum I",
        officialEventName: "Kabumian Championship 1 / Piala Bupati Kebumen 2024",
        year: "Juli 2024",
        links: [
          {
            label: "Baca Berita Resmi USM",
            url: "https://usm.ac.id/id/raih-7-emas-pencaksilat-usm-juara-umum-di-kejuaraan-piala-bupati-kebumen-2024/"
          }
        ]
      },
      {
        isLatest: false,
        badge: "Februari 2024",
        city: "Kendal",
        result: "Juara Umum",
        officialEventName: "Kejuaraan Pencak Silat Piala Dandim dan IPSI Kabupaten Kendal 2024",
        year: "Februari 2024",
        links: [
          {
            label: "Baca Berita Kemahasiswaan USM",
            url: "https://mahasiswa.usm.ac.id/usm-sikat-gelar-juara-umum-kejuaraan-pencak-silat-piala-dandim-cup-kendal/"
          }
        ]
      },
      {
        isLatest: false,
        badge: "Maret 2023 • 11 Emas & Pesilat Terbaik",
        city: "Widuri Open 4",
        result: "Juara Umum I Kelas Dewasa",
        officialEventName: "Widuri Open 4 Pencak Silat Championship 2023",
        year: "Maret 2023",
        links: [
          {
            label: "Baca Berita Resmi USM",
            url: "https://usm.ac.id/id/atlet-silat-usm-borong-11-emas-dan-raih-pesilat-terbaik-dalam-widuri-open-4-pencak-silat-championship/"
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // 10. AGENDA & PROGRAM KERJA UKM PENCAK SILAT USM (SECTION 07)
  // ==========================================================================
  agenda: [
    {
      badge: "Program Kerja",
      title: "STUDENT GATHERING",
      description:
        "Kegiatan seminar dan pengenalan bagi siswa SMA/sederajat untuk mengenalkan UKM Pencak Silat USM, berbagi wawasan seputar pencak silat dan dunia perkuliahan, sekaligus mempromosikan Universitas Semarang (USM) serta UKM Pencak Silat."
    },
    {
      badge: "Program Kerja",
      title: "MAKRAB (Malam Keakraban)",
      description:
        "Malam keakraban tahunan untuk mempererat persaudaraan, solidaritas, komunikasi, dan kekompakan seluruh keluarga besar UKM Pencak Silat Universitas Semarang."
    },
    {
      badge: "Program Kerja",
      title: "MUSKER (Musyawarah Kerja) & Pergantian Pengurus",
      description:
        "Musyawarah kerja tahunan untuk mengevaluasi program organisasi, menyusun rencana kerja periode selanjutnya, serta melaksanakan serah terima kepengurusan baru."
    }
  ],

  // ==========================================================================
  // 10b. TESTIMONI ANGGOTA (OPSIONAL — OTOMATIS DISEMBUNYIKAN BILA MASIH KOSONG/PLACEHOLDER)
  // Cara mengaktifkan: ganti teks bertanda [...] di bawah dengan testimoni asli anggota.
  // ==========================================================================
  testimonials: [
    {
      name: "[Isi nama anggota 1]",
      role: "[Isi program studi & angkatan / peran]",
      quote: "[Isi testimoni anggota 1 tentang pengalaman latihan dan kebersamaan di UKM Pencak Silat USM]"
    },
    {
      name: "[Isi nama anggota 2]",
      role: "[Isi program studi & angkatan / peran]",
      quote: "[Isi testimoni anggota 2 tentang pengalaman bertanding atau pembinaan di UKM Pencak Silat USM]"
    },
    {
      name: "[Isi nama anggota 3]",
      role: "[Isi program studi & angkatan / peran]",
      quote: "[Isi testimoni anggota 3 tentang kesan bergabung bersama lintas perguruan di USM]"
    }
  ],

  // ==========================================================================
  // 10c. FAQ (PERTANYAAN YANG SERING DIAJUKAN — SEBELUM CTA)
  // Catatan: Periksa poin bertanda [ISI] pada pertanyaan biaya dan ganti dengan info resmi.
  // ==========================================================================
  faq: [
    {
      question: "Harus punya dasar silat?",
      answer:
        "Tidak harus. UKM Pencak Silat USM terbuka bagi mahasiswa baru yang belum pernah berlatih pencak silat dari dasar maupun yang sudah berpengalaman dari perguruan mana pun."
    },
    {
      question: "Latihan di mana dan kapan?",
      answer:
        "Latihan rutin dilaksanakan setiap hari Senin dan Selasa pukul 18.00 WIB di Auditorium Universitas Semarang (USM). Jadwal dapat menyesuaikan situasi dan kondisi."
    },
    {
      question: "Apakah berbayar?",
      // [ISI] Mohon periksa dan ganti teks di bawah sesuai ketentuan resmi (gratis penuh / ada uang kas rutin)
      answer:
        "[ISI: Konfirmasi apakah pendaftaran dan latihan gratis sepenuhnya atau terdapat iuran kas rutin anggota]",
      fallbackAnswer:
        "Pendaftaran terbuka untuk semua mahasiswa USM. Untuk rincian ketentuan kas atau iuran kegiatan terbaru, silakan konfirmasi langsung via WhatsApp pengurus."
    },
    {
      question: "Dari perguruan mana saja boleh gabung?",
      answer:
        "Semua perguruan dan aliran pencak silat di bawah naungan IPSI boleh bergabung—termasuk IKSPI Kera Sakti, Perisai Diri, INSEBA, Setia Hati Terate, GABSIMO, Pagar Nusa, Setia Hati Winongo, serta perguruan lainnya."
    },
    {
      question: "Bagaimana cara daftar?",
      answer:
        "Klik tombol \"Daftar via WhatsApp\" di halaman ini atau ikon WhatsApp di pojok kanan bawah untuk menghubungi pengurus (Kak Sofia), kemudian kamu dapat langsung hadir pada jadwal latihan rutin di Auditorium USM."
    }
  ],

  // ==========================================================================
  // 11. CTA AKHIR & FOOTER
  // ==========================================================================
  cta: {
    heading: "Siap jadi bagian dari kami?",
    subtext:
      "Dari perguruan mana pun asalmu atau baru ingin mulai belajar dari dasar, matras UKM Pencak Silat Universitas Semarang siap menyambutmu.",
    buttonText: "Daftar via WhatsApp",
    buttonUrl:
      "https://wa.me/6289680755567?text=Halo%20Kak%20Sofia,%20saya%20ingin%20bergabung%20dengan%20UKM%20Pencak%20Silat%20Universitas%20Semarang%20(USM)."
  },

  footer: {
    address: "Auditorium USM, Kampus Universitas Semarang (USM)",
    schedule: "Senin & Selasa • Pukul 18.00 WIB di Auditorium USM (Dapat menyesuaikan situasi & kondisi)",
    socials: [
      {
        name: "Instagram",
        handle: "@ukmpencaksilat.usm",
        url: "https://www.instagram.com/ukmpencaksilat.usm/?hl=id"
      },
      {
        name: "WhatsApp (Sofia)",
        handle: "+62 896-8075-5567",
        url: "https://wa.me/6289680755567"
      },
      {
        name: "TikTok",
        handle: "@ukmpencaksilatusm",
        url: "https://www.tiktok.com/@ukmpencaksilatusm"
      }
    ],
    copyright: "© UKM Pencak Silat Universitas Semarang. Hak cipta dilindungi."
  }
};

// Kunci objek data secara rekursif (immutable) agar tidak bisa diubah lewat Console DevTools saat runtime
(function deepFreeze(obj) {
  if (!obj || typeof obj !== "object") return obj;
  Object.freeze(obj);
  Object.getOwnPropertyNames(obj).forEach((prop) => {
    const val = obj[prop];
    if (val && typeof val === "object" && !Object.isFrozen(val)) {
      deepFreeze(val);
    }
  });
  return obj;
})(UKM_DATA);
