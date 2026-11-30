import { 
  AttractionInfo, 
  DestinationId, 
  DestinationMeta, 
  InventoryItem, 
  MapTile, 
  Quest 
} from '../types/village';

export const DESTINATIONS_META: Record<DestinationId, DestinationMeta> = {
  gabugan: {
    id: 'gabugan',
    name: 'Desa Wisata Gabugan',
    subtitle: 'Budaya, Agrowisata & Kehidupan Desa',
    location: 'Turi, Sleman, D.I. Yogyakarta',
    badgeTitle: 'Lencana Sahabat Gabugan',
    description:
      'Desa wisata berbasis masyarakat di lereng Gunung Merapi yang terkenal dengan hamparan kebun salak pondoh organik, seni karawitan gamelan, lokakarya batik canting, dan keramahan homestay warga.',
    tags: ['Agrowisata Salak Pondoh', 'Karawitan Gamelan', 'Workshop Batik', 'Homestay Pedesaan'],
    officialUrl: 'https://www.desawisatagabugan.com/en',
    accentColor: 'emerald',
  },
  pengilon: {
    id: 'pengilon',
    name: 'Pengilon Edupark',
    subtitle: 'Alam, Edukasi & Rekreasi',
    location: 'Bulu, Temanggung, Jawa Tengah',
    badgeTitle: 'Lencana Penjelajah Pengilon',
    description:
      'Destinasi wisata dataran tinggi dengan lanskap megah berlatar Gunung Sumbing, dilengkapi glamping camp nyaman, kolam renang keluarga, cafe highland berpanorama, dan taman edukasi alam yang sejuk.',
    tags: ['Panorama Gn. Sumbing', 'Glamping Alam', 'Kolam Renang', 'Highland Cafe & Resto'],
    officialUrl: 'https://smartvillage.temanggungkab.go.id/frontend/wisata_read/188',
    accentColor: 'sky',
  },
};

export const ALL_ATTRACTIONS: Record<string, AttractionInfo> = {
  // GABUGAN ATTRACTIONS
  gabugan_salak: {
    id: 'gabugan_salak',
    destinationId: 'gabugan',
    destinationName: 'Desa Wisata Gabugan',
    region: 'Turi, Sleman, D.I. Yogyakarta',
    name: 'Kebun Salak Pondoh Organik',
    categoryName: 'Agrowisata Unggulan',
    badge: 'Ikon Turi',
    tagline: 'Pengalaman memetik salak pondoh manis langsung dari pohonnya di lereng Merapi.',
    description:
      'Kawasan Turi di Sleman dikenal sebagai sentra salak pondoh termanis di Indonesia. Di Desa Wisata Gabugan, wisatawan dapat menyusuri kebun salak rindang, mempelajari proses penyerbukan bunga salak secara tradisional, dan menikmati buah salak segar yang dipetik sendiri.',
    culturalNote:
      'Salak pondoh telah menjadi urat nadi perekonomian warga Gabugan selama beberapa generasi dengan metode budidaya ramah lingkungan.',
    experienceType: 'Agrowisata Petik Buah & Edukasi Tani',
    activities: ['Petik salak pondoh langsung dari pohon', 'Belajar teknik penyerbukan bunga salak', 'Mencicipi olahan dodol & keripik salak'],
    suggestedDuration: '45 - 60 Menit',
    localProduct: 'Salak pondoh segar pilihan & olahan keripik salak',
    ticketPrice: 'Informasi reservasi resmi tersedia di website pengelola',
    openingHours: '08:00 - 17:00 WIB',
    facilities: ['Jalur Kebun Teduh', 'Pondok Timbang Salak', 'Pemandu Petani Lokal', 'Area Parkir'],
    tips: 'Kenakan pakaian berlengan panjang dan sepatu tertutup saat menjelajah kebun salak.',
    officialSourceUrl: 'https://www.desawisatagabugan.com/en',
    verificationStatus: 'verified',
    imageTheme: 'salak',
  },
  gabugan_sawah: {
    id: 'gabugan_sawah',
    destinationId: 'gabugan',
    destinationName: 'Desa Wisata Gabugan',
    region: 'Turi, Sleman, D.I. Yogyakarta',
    name: 'Sawah & Edukasi Tanam Padi',
    categoryName: 'Edukasi Pertanian',
    badge: 'Praktik Tradisi',
    tagline: 'Merasakan langsung lumpur sawah, menanam bibit padi, dan membajak tanah.',
    description:
      'Petak sawah percontohan di mana pengunjung diajak bertelanjang kaki menyusuri lumpur gembur, belajar menancapkan bibit padi muda (tanam mundur / tandur), serta mengenal sistem saluran irigasi air jernih yang bersumber dari lereng perbukitan.',
    culturalNote:
      'Warga mengedepankan tradisi gotong royong sambatan saat musim tanam dan panen untuk memupuk kerukunan antar warga.',
    experienceType: 'Edukasi Praktik Tani & Outbound Pedesaan',
    activities: ['Praktik menanam bibit padi (tandur)', 'Membajak sawah bersama kerbau', 'Menangkap ikan di kolam lumpur'],
    suggestedDuration: '60 - 90 Menit',
    localProduct: 'Beras sehat hasil panen sawah Gabugan',
    ticketPrice: 'Paket edukasi kelompok (konfirmasi via pengelola)',
    openingHours: '07:30 - 16:30 WIB',
    facilities: ['Kamar Bilas Bersih', 'Caping Petani', 'Instruktur Tani'],
    tips: 'Bawalah pakaian ganti cadangan dan kantong pakaian basah.',
    officialSourceUrl: 'https://www.desawisatagabugan.com/en',
    verificationStatus: 'verified',
    imageTheme: 'sawah',
  },
  gabugan_pendopo: {
    id: 'gabugan_pendopo',
    destinationId: 'gabugan',
    destinationName: 'Desa Wisata Gabugan',
    region: 'Turi, Sleman, D.I. Yogyakarta',
    name: 'Pendopo Budaya Gabugan',
    categoryName: 'Pusat Adat & Komunitas',
    badge: 'Warisan Jawa',
    tagline: 'Ruang keterbukaan warga untuk musyawarah, penyambutan tamu, dan kesenian.',
    description:
      'Pendopo joglo berarsitektur Jawa klasik dengan tiang kayu jati kokoh yang menjadi jantung kebersamaan warga Gabugan. Digunakan untuk menyambut rombongan wisatawan, rembug desa, dan pertunjukan seni rakyat.',
    culturalNote:
      'Arsitektur pendopo tanpa dinding melambangkan sifat masyarakat Jawa yang senantiasa terbuka menerima silaturahmi tamu dari mana pun.',
    experienceType: 'Temu Warga & Apresiasi Arsitektur',
    activities: ['Penyambutan tamu dengan tarian selamat datang', 'Mendengarkan kisah sejarah desa dari sesepuh', 'Menikmati teh poci gula batu'],
    suggestedDuration: '30 - 45 Menit',
    localProduct: 'Teh melati sangrai arang & kue tradisional jadah tempe',
    ticketPrice: 'Gratis untuk kunjungan umum / sesuai paket wisata',
    openingHours: '08:00 - 17:00 WIB',
    facilities: ['Pendopo Terbuka', 'Toilet', 'Area Parkir Bus & Mobil', 'Papan Peta Desa'],
    tips: 'Ucapkan salam santun saat melangkah masuk ke dalam pendopo.',
    officialSourceUrl: 'https://www.desawisatagabugan.com/en',
    verificationStatus: 'verified',
    imageTheme: 'balai',
  },
  gabugan_gamelan: {
    id: 'gabugan_gamelan',
    destinationId: 'gabugan',
    destinationName: 'Desa Wisata Gabugan',
    region: 'Turi, Sleman, D.I. Yogyakarta',
    name: 'Area Karawitan & Gamelan',
    categoryName: 'Kesenian Tradisional',
    badge: 'Harmoni Bunyi',
    tagline: 'Mencoba memukul bilah saron, bonang, dan gong perunggu warisan leluhur.',
    description:
      'Ruang latihan kesenian karawitan di mana seperangkat instrumen gamelan Jawa tertata apik. Wisatawan dibimbing langsung oleh pengrawit desa untuk mempelajari ketukan nada dasar dan memainkan tembang dolanan Jawa sederhana.',
    culturalNote:
      'Bermain gamelan melatih rasa kepekaan, kesabaran, dan harmoni karena setiap instrumen saling melengkapi tanpa ada yang menonjolkan diri sendiri.',
    experienceType: 'Lokakarya Musik Tradisional',
    activities: ['Mencoba memainkan saron, kendang, dan gong', 'Belajar laras slendro dan pelog', 'Menyaksikan warga berlatih karawitan'],
    suggestedDuration: '45 - 60 Menit',
    localProduct: 'Miniatur kendang & kaset rekaman karawitan desa',
    ticketPrice: 'Tercakup dalam paket wisata budaya Gabugan',
    openingHours: '09:00 - 16:30 WIB',
    facilities: ['Perangkat Gamelan Perunggu Lengkap', 'Tikar Duduk Bersila', 'Pemandu Karawitan'],
    tips: 'Lepaskan alas kaki sebelum naik ke panggung gamelan sebagai wujud tata krama adat.',
    officialSourceUrl: 'https://www.desawisatagabugan.com/en',
    verificationStatus: 'verified',
    imageTheme: 'gamelan',
  },
  gabugan_batik: {
    id: 'gabugan_batik',
    destinationId: 'gabugan',
    destinationName: 'Desa Wisata Gabugan',
    region: 'Turi, Sleman, D.I. Yogyakarta',
    name: 'Lokakarya Batik Canting',
    categoryName: 'Kerajinan Kriya Tradisional',
    badge: 'Karya Canting',
    tagline: 'Menorehkan malam panas di atas kain mori untuk menciptakan motif khas.',
    description:
      'Workshop kriya di mana pengunjung belajar teknik memegang canting, meniup cucuk canting agar aliran malam lancar, dan mewarnai kain batik dengan inspirasi motif dedaunan salak dan flora lereng Merapi.',
    culturalNote:
      'Batik adalah warisan kemanusiaan tak benda dunia (UNESCO). Setiap guratan lilin mencerminkan ketenangan batin pembuatnya.',
    experienceType: 'Lokakarya Kreatif & Kerajinan Tangan',
    activities: ['Menggambar pola di kain mori putih', 'Menorehkan cairan malam dengan canting', 'Mencelup warna dan melorot kain'],
    suggestedDuration: '60 - 90 Menit',
    localProduct: 'Kain batik motif salak & bandana batik buatan sendiri',
    ticketPrice: 'Termasuk dalam paket kriya (kain hasil buatan dibawa pulang)',
    openingHours: '08:30 - 16:00 WIB',
    facilities: ['Wajan Lilin Malam & Kompor Batik', 'Canting Berbagai Ukuran', 'Bak Pewarnaan'],
    tips: 'Kain batik yang selesai Anda canting dan warnai dapat langsung dibawa pulang sebagai kenang-kenangan!',
    officialSourceUrl: 'https://www.desawisatagabugan.com/en',
    verificationStatus: 'verified',
    imageTheme: 'batik',
  },
  gabugan_homestay: {
    id: 'gabugan_homestay',
    destinationId: 'gabugan',
    destinationName: 'Desa Wisata Gabugan',
    region: 'Turi, Sleman, D.I. Yogyakarta',
    name: 'Homestay & Omah Warga Gabugan',
    categoryName: 'Akomodasi Desa Ramah',
    badge: 'Live-In Warga',
    tagline: 'Tinggal bersama keluarga petani, menyantap sarapan pawon, dan menyelami ritme desa.',
    description:
      'Deretan rumah warga Gabugan yang ditata menjadi homestay bersih dan berstandar ramah wisatawan. Pengunjung diajak tinggal bersama tuan rumah, sarapan bersama di meja makan keluarga, dan merasakan kedamaian malam pedesaan.',
    culturalNote:
      'Konsep "Live-in" di Gabugan memposisikan tamu bukan sebagai penyewa kamar semata, melainkan sebagai saudara jauh yang pulang berkunjung.',
    experienceType: 'Penginapan Berkelanjutan & Interaksi Warga',
    activities: ['Menginap di kamar tradisional yang nyaman', 'Sarapan masakan pawon bersama induk semang', 'Bersepeda ontel menyusuri jalan desa'],
    suggestedDuration: '1 - 2 Malam',
    localProduct: 'Keripik tempe pawon & minyak kelapa murni',
    ticketPrice: 'Tarif inap sesuai paket desa (konfirmasi ke pengelola)',
    openingHours: 'Check-in 14:00, Check-out 12:00 WIB',
    facilities: ['Kamar Bersih Kasur Nyaman', 'Kamar Mandi Air Hangat', 'Sarapan Masakan Rumah', 'Sepeda Ontel'],
    tips: 'Pesan terlebih dahulu sebelum akhir pekan melalui kontak resmi pengelola Gabugan.',
    officialSourceUrl: 'https://www.desawisatagabugan.com/en',
    verificationStatus: 'verified',
    imageTheme: 'homestay',
  },
  gabugan_sungai: {
    id: 'gabugan_sungai',
    destinationId: 'gabugan',
    destinationName: 'Desa Wisata Gabugan',
    region: 'Turi, Sleman, D.I. Yogyakarta',
    name: 'Jalur Eksplorasi Sungai & Alam',
    categoryName: 'Wisata Alam & Konservasi',
    badge: 'Alam Asri',
    tagline: 'Menikmati gemercik air jernih dan rindang vegetasi sungai lereng Merapi.',
    description:
      'Aliran sungai kecil berarus tenang dan berair bening yang melintasi kawasan Desa Gabugan. Wisatawan dapat berjalan melintasi jembatan kayu, bermain air, atau menyusuri bebatuan sungai yang dinaungi rumpun bambu.',
    culturalNote:
      'Kelestarian sumber air sungai dijaga ketat oleh warga melalui tradisi bersih sungai gotong royong secara berkala.',
    experienceType: 'Jelajah Alam Santai & Fotografi',
    activities: ['Bermain air di tepi sungai yang dangkal', 'Menyeberangi jembatan kayu tradisional', 'Menikmati suara gemericik air alami'],
    suggestedDuration: '30 - 45 Menit',
    localProduct: 'Foto kenangan lanskap sungai desa',
    ticketPrice: 'Gratis kunjungan alam',
    openingHours: '07:00 - 17:00 WIB',
    facilities: ['Jembatan Kayu Terawat', 'Jalur Setapak Pinggir Sungai', 'Batu Istirahat'],
    tips: 'Gunakan alas kaki anti selip saat melangkah di sekitar bebatuan sungai.',
    officialSourceUrl: 'https://www.desawisatagabugan.com/en',
    verificationStatus: 'verified',
    imageTheme: 'sungai',
  },

  // PENGILON EDUPARK ATTRACTIONS
  pengilon_glamping: {
    id: 'pengilon_glamping',
    destinationId: 'pengilon',
    destinationName: 'Pengilon Edupark',
    region: 'Bulu, Temanggung, Jawa Tengah',
    name: 'Area Glamping Camp Pengilon',
    categoryName: 'Akomodasi Alam Terbuka',
    badge: 'Tenda Glamor',
    tagline: 'Bermalam di tenda glamping mewah di perbukitan hijau dengan panorama Gunung Sumbing.',
    description:
      'Area penginapan bertema kemah mewah (glamour camping) yang dibangun di atas dek kayu menghadap lembah hijau Temanggung. Dilengkapi fasilitas kasur empuk, pencahayaan hangat, dan teras santai untuk menikmati kabut pagi.',
    culturalNote:
      'Pengilon Edupark memanfaatkan potensi alam perbukitan Desa Pengilon untuk mendorong ekonomi pariwisata ramah lingkungan.',
    experienceType: 'Menginap di Alam Bebas & Relaksasi',
    activities: ['Bermalam di tenda glamping eksklusif', 'Menikmati pemandangan matahari terbit lereng Sumbing', 'Menyalakan api unggun santai malam hari'],
    suggestedDuration: '1 - 2 Malam',
    localProduct: 'Kopi robusta/arabika lereng Gunung Sumbing',
    ticketPrice: 'Informasi tarif menginap hubungi pengelola resmi',
    openingHours: 'Layanan reservasi 24 jam untuk tamu menginap',
    facilities: ['Tenda Glamping Nyaman', 'Dek Kayu Pribadi', 'Toilet & Shower Bersih', 'Colokan Listrik'],
    tips: 'Bawalah jaket hangat karena udara malam di perbukitan Temanggung cukup dingin.',
    officialSourceUrl: 'https://smartvillage.temanggungkab.go.id/frontend/wisata_read/188',
    verificationStatus: 'verified',
    imageTheme: 'glamping',
  },
  pengilon_kolam: {
    id: 'pengilon_kolam',
    destinationId: 'pengilon',
    destinationName: 'Pengilon Edupark',
    region: 'Bulu, Temanggung, Jawa Tengah',
    name: 'Kolam Renang Rekreasi Keluarga',
    categoryName: 'Rekreasi Air & Keluarga',
    badge: 'Air Sejuk',
    tagline: 'Berenang di kolam air jernih dengan udara segar perbukitan pegunungan.',
    description:
      'Fasilitas kolam renang terbuka dengan air jernih dan segar yang dikelilingi pepohonan hijau perbukitan Bulu. Tempat rekreasi favorit bagi keluarga dan anak-anak untuk bermain air sambil menikmati panorama alam.',
    culturalNote:
      'Fasilitas rekreasi ini dirancang terintegrasi dengan alam sekitar tanpa merusak kontur lereng perbukitan.',
    experienceType: 'Olahraga Air & Rekreasi Keluarga',
    activities: ['Berenang santai di kolam terbuka', 'Bermain air bersama anak dan keluarga', 'Bersantai di tepi kolam'],
    suggestedDuration: '60 - 90 Menit',
    localProduct: 'Minuman teh hangat & camilan lokal',
    ticketPrice: 'Informasi tiket tertera pada loket resmi pengelola',
    openingHours: '08:00 - 17:00 WIB',
    facilities: ['Kolam Renang Dewasa & Anak', 'Kamar Bilas & Ganti', 'Pelampung', 'Bale Santai Tepi Kolam'],
    tips: 'Bawalah pakaian renang yang nyaman dan handuk kering sendiri.',
    officialSourceUrl: 'https://smartvillage.temanggungkab.go.id/frontend/wisata_read/188',
    verificationStatus: 'verified',
    imageTheme: 'kolam',
  },
  pengilon_cafe: {
    id: 'pengilon_cafe',
    destinationId: 'pengilon',
    destinationName: 'Pengilon Edupark',
    region: 'Bulu, Temanggung, Jawa Tengah',
    name: 'Cafe & Resto Highland Pengilon',
    categoryName: 'Kuliner & Tempat Nongkrong',
    badge: 'Kopi Temanggung',
    tagline: 'Menyeruput kopi khas Temanggung ditemani hidangan lezat dan angin sejuk pegunungan.',
    description:
      'Cafe bergaya kabin kayu modern dengan area tempat duduk dalam ruangan dan teras terbuka. Menyajikan seduhan kopi asli Temanggung, minuman hangat rempah, aneka camilan renyah, dan makanan khas pedesaan.',
    culturalNote:
      'Temanggung terkenal sebagai salah satu penghasil kopi robusta dan tembakau terbaik di Pulau Jawa.',
    experienceType: 'Kuliner Santai & Pemandangan Alam',
    activities: ['Menikmati seduhan kopi lokal Temanggung', 'Santap siang bersama keluarga di teras terbuka', 'Bersantai sambil menikmati panorama bukit'],
    suggestedDuration: '45 - 60 Menit',
    localProduct: 'Kopi kemasan asli Temanggung siap seduh',
    ticketPrice: 'Harga menu tertera di daftar cafe resmi',
    openingHours: '09:00 - 20:00 WIB',
    facilities: ['Area Duduk Terbuka & Tertutup', 'Musholla', 'Colokan Charger', 'Toilet Bersih'],
    tips: 'Cobalah varian kopi robusta tubruk khas lereng Sumbing dengan pisang goreng keju.',
    officialSourceUrl: 'https://smartvillage.temanggungkab.go.id/frontend/wisata_read/188',
    verificationStatus: 'verified',
    imageTheme: 'cafe',
  },
  pengilon_gardu: {
    id: 'pengilon_gardu',
    destinationId: 'pengilon',
    destinationName: 'Pengilon Edupark',
    region: 'Bulu, Temanggung, Jawa Tengah',
    name: 'Gardu Pandang Gunung Sumbing',
    categoryName: 'Lanskap Alam & Spot Foto',
    badge: 'Spot Ikonik',
    tagline: 'Panggung kayu bertingkat dengan pemandangan langsung ke megahnya Gunung Sumbing.',
    description:
      'Spot gardu pandang kayu yang dibangun di titik ketinggian strategis. Menawarkan pemandangan dramatis deretan perbukitan hijau dan siluet gagah Gunung Sumbing yang menembus lapisan awan putih.',
    culturalNote:
      'Gunung Sumbing dihormati sebagai benteng alam yang memberikan kesuburan tanah bagi pertanian masyarakat Temanggung.',
    experienceType: 'Fotografi Panorama & Menikmati Alam',
    activities: ['Mengabadikan foto berlatar Gunung Sumbing', 'Menghirup udara segar pegunungan bebas polusi', 'Menikmati matahari terbit di pagi hari'],
    suggestedDuration: '30 - 45 Menit',
    localProduct: 'Kartu pos foto panorama Pengilon',
    ticketPrice: 'Termasuk dalam tiket masuk kawasan Pengilon Edupark',
    openingHours: '07:00 - 17:30 WIB',
    facilities: ['Panggung Kayu Kokoh Berpagar Pengaman', 'Spot Foto Instagramable', 'Bangku Duduk'],
    tips: 'Datanglah pagi hari sebelum pukul 09:00 WIB saat langit cerah dan puncak gunung belum tertutup awan tebal.',
    officialSourceUrl: 'https://smartvillage.temanggungkab.go.id/frontend/wisata_read/188',
    verificationStatus: 'verified',
    imageTheme: 'gardu',
  },
  pengilon_taman: {
    id: 'pengilon_taman',
    destinationId: 'pengilon',
    destinationName: 'Pengilon Edupark',
    region: 'Bulu, Temanggung, Jawa Tengah',
    name: 'Taman Edukasi & Area Bersantai',
    categoryName: 'Taman Edukasi & Rekreasi',
    badge: 'Ruang Hijau',
    tagline: 'Jalur jalan santai di antara bunga warna-warni dan pepohonan perbukitan asri.',
    description:
      'Kawasan taman hijau terbuka yang ditata apik dengan tanaman hias, rumput hijau rapi, dan bangku-bangku taman untuk bersantai. Cocok untuk jalan santai anak-anak dan keluarga sambil mengenal berbagai jenis tanaman.',
    culturalNote:
      'Pendidikan lingkungan hidup diajarkan melalui pemeliharaan ruang hijau yang rapi dan bebas sampah plastik.',
    experienceType: 'Jalan Santai Edukatif & Rekreasi Alam',
    activities: ['Jalan santai di jalur setapak taman', 'Mengenal nama-nama tanaman hias', 'Duduk santai di bangku taman'],
    suggestedDuration: '30 - 45 Menit',
    localProduct: 'Bibit tanaman hias & souvenir ramah lingkungan',
    ticketPrice: 'Termasuk dalam tiket masuk kawasan',
    openingHours: '08:00 - 17:00 WIB',
    facilities: ['Jalur Setapak Ramah Pejalan', 'Tempat Sampah Terpilah', 'Bangku Taman'],
    tips: 'Bantulah menjaga kebersihan taman dengan membuang sampah pada tempat yang tersedia.',
    officialSourceUrl: 'https://smartvillage.temanggungkab.go.id/frontend/wisata_read/188',
    verificationStatus: 'verified',
    imageTheme: 'bunga',
  },
};

export const GABUGAN_QUESTS: Quest[] = [
  {
    id: 'gabugan_q_hidup',
    destinationId: 'gabugan',
    title: 'Temukan Cerita Kehidupan Desa',
    description: 'Buka informasi Pendopo Budaya atau Homestay Warga di Desa Wisata Gabugan.',
    hint: 'Klik Pendopo Budaya di alun-alun desa atau Homestay Warga di peta.',
    xpReward: 35,
    coinReward: 20,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'budaya',
    highlightTarget: 'gabugan_pendopo',
  },
  {
    id: 'gabugan_q_salak',
    destinationId: 'gabugan',
    title: 'Kenali Agrowisata Salak Pondoh',
    description: 'Pelajari kebun salak pondoh khas Turi Sleman dan tradisi penyerbukannya.',
    hint: 'Klik petak Kebun Salak Pondoh yang rimbun di sisi kiri peta desa.',
    xpReward: 40,
    coinReward: 25,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'eksplorasi',
    highlightTarget: 'gabugan_salak',
  },
  {
    id: 'gabugan_q_tani',
    destinationId: 'gabugan',
    title: 'Pelajari Aktivitas Pertanian',
    description: 'Kunjungi area Sawah & Edukasi Tanam Padi untuk mengenal tradisi tandur.',
    hint: 'Klik area sawah terasering berair di undakan sawah peta Gabugan.',
    xpReward: 35,
    coinReward: 20,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'eksplorasi',
    highlightTarget: 'gabugan_sawah',
  },
  {
    id: 'gabugan_q_budaya',
    destinationId: 'gabugan',
    title: 'Temukan Pengalaman Budaya',
    description: 'Buka informasi kesenian gamelan karawitan atau lokakarya batik canting.',
    hint: 'Klik Area Gamelan atau Lokakarya Batik di peta Gabugan.',
    xpReward: 40,
    coinReward: 25,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'budaya',
    highlightTarget: 'gabugan_gamelan',
  },
  {
    id: 'gabugan_q_arsitek',
    destinationId: 'gabugan',
    title: 'Jelajahi Pengalaman Desa',
    description: 'Gunakan Mode Bangun untuk menata 2 elemen tradisional baru di Gabugan.',
    hint: 'Beralih ke Mode Bangun, pilih elemen dari inventaris Gabugan, dan letakkan di petak rumput.',
    xpReward: 45,
    coinReward: 30,
    progress: 0,
    maxProgress: 2,
    completed: false,
    category: 'arsitek',
  },
];

export const PENGILON_QUESTS: Quest[] = [
  {
    id: 'pengilon_q_rekreasi',
    destinationId: 'pengilon',
    title: 'Temukan Area Rekreasi',
    description: 'Jelajahi Taman Rekreasi & Bersantai atau Gardu Pandang Pengilon Edupark.',
    hint: 'Klik Gardu Pandang Gunung Sumbing atau Taman Edukasi di peta Pengilon.',
    xpReward: 35,
    coinReward: 20,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'eksplorasi',
    highlightTarget: 'pengilon_gardu',
  },
  {
    id: 'pengilon_q_glamping',
    destinationId: 'pengilon',
    title: 'Jelajahi Area Glamping',
    description: 'Buka informasi tenda kemah glamor (glamping) di perbukitan Pengilon.',
    hint: 'Klik tenda Glamping putih beratap dek kayu di lereng perbukitan.',
    xpReward: 40,
    coinReward: 25,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'eksplorasi',
    highlightTarget: 'pengilon_glamping',
  },
  {
    id: 'pengilon_q_kolam',
    destinationId: 'pengilon',
    title: 'Temukan Kolam Renang',
    description: 'Periksa fasilitas Kolam Renang Rekreasi Keluarga di Pengilon Edupark.',
    hint: 'Klik kolam air biru toska jernih di bagian tengah peta.',
    xpReward: 35,
    coinReward: 20,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'eksplorasi',
    highlightTarget: 'pengilon_kolam',
  },
  {
    id: 'pengilon_q_kuliner',
    destinationId: 'pengilon',
    title: 'Kunjungi Area Kuliner',
    description: 'Pelajari Cafe & Resto Highland Pengilon penyedia kopi Temanggung.',
    hint: 'Klik bangunan Cafe kayu berpayung merah di peta Edupark.',
    xpReward: 35,
    coinReward: 20,
    progress: 0,
    maxProgress: 1,
    completed: false,
    category: 'kuliner',
    highlightTarget: 'pengilon_cafe',
  },
  {
    id: 'pengilon_q_tata',
    destinationId: 'pengilon',
    title: 'Temukan Sudut Pemandangan Alam',
    description: 'Gunakan Mode Bangun untuk menata 2 fasilitas rekreasi baru di Pengilon Edupark.',
    hint: 'Beralih ke Mode Bangun, pilih tenda, gazebo, atau bangku, lalu tempatkan di petak peta.',
    xpReward: 45,
    coinReward: 30,
    progress: 0,
    maxProgress: 2,
    completed: false,
    category: 'arsitek',
  },
];

// INVENTORY DEFINITIONS
export const GABUGAN_INVENTORY: InventoryItem[] = [
  {
    id: 'rumah_warga',
    destinationId: 'gabugan',
    name: 'Rumah Tradisional Warga',
    category: 'bangunan',
    description: 'Rumah beratap genteng terakota dan berhalaman sejuk untuk silaturahmi.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
  },
  {
    id: 'homestay',
    destinationId: 'gabugan',
    name: 'Homestay Desa',
    category: 'bangunan',
    description: 'Pondok asri ramah wisatawan untuk menginap bersama keluarga lokal.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
    attractionTemplate: ALL_ATTRACTIONS.gabugan_homestay,
  },
  {
    id: 'kebun_salak',
    destinationId: 'gabugan',
    name: 'Kebun Salak Pondoh',
    category: 'pertanian',
    description: 'Rumpun pohon salak berduri dengan buah salak pondoh manis khas Turi.',
    allowedOnTerrain: ['grass', 'farmland'],
    canRotate: false,
    attractionTemplate: ALL_ATTRACTIONS.gabugan_salak,
  },
  {
    id: 'sawah_padi',
    destinationId: 'gabugan',
    name: 'Petak Sawah Padi',
    category: 'pertanian',
    description: 'Hamparan sawah padi bertingkat untuk sarana edukasi tanam padi.',
    allowedOnTerrain: ['grass', 'farmland', 'path'],
    canRotate: false,
    attractionTemplate: ALL_ATTRACTIONS.gabugan_sawah,
  },
  {
    id: 'balai_warga',
    destinationId: 'gabugan',
    name: 'Pendopo Budaya',
    category: 'bangunan',
    description: 'Pendopo agung tiang kayu jati tempat berkumpul dan menyambut tamu.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
    attractionTemplate: ALL_ATTRACTIONS.gabugan_pendopo,
  },
  {
    id: 'area_gamelan',
    destinationId: 'gabugan',
    name: 'Area Gamelan & Karawitan',
    category: 'bangunan',
    description: 'Pendopo kesenian dilengkapi seperangkat gamelan perunggu lengkap.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
    attractionTemplate: ALL_ATTRACTIONS.gabugan_gamelan,
  },
  {
    id: 'lokakarya_batik',
    destinationId: 'gabugan',
    name: 'Lokakarya Batik Canting',
    category: 'bangunan',
    description: 'Sanggar kriya anyaman dan membatik dengan kompor lilin canting.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
    attractionTemplate: ALL_ATTRACTIONS.gabugan_batik,
  },
  {
    id: 'kebun_sayur',
    destinationId: 'gabugan',
    name: 'Kebun Sayur Warga',
    category: 'pertanian',
    description: 'Bedengan sayuran hijau segar organik pekarangan desa.',
    allowedOnTerrain: ['grass', 'farmland'],
    canRotate: false,
  },
  {
    id: 'pohon',
    destinationId: 'gabugan',
    name: 'Pohon Peneduh',
    category: 'alam',
    description: 'Pohon beringin rindang peneduh jalan desa.',
    allowedOnTerrain: ['grass'],
    canRotate: false,
  },
  {
    id: 'jembatan_kayu',
    destinationId: 'gabugan',
    name: 'Jembatan Kayu',
    category: 'fasilitas',
    description: 'Jembatan kayu di atas sungai jernih lereng bukit.',
    allowedOnTerrain: ['water', 'path'],
    canRotate: false,
    attractionTemplate: ALL_ATTRACTIONS.gabugan_sungai,
  },
];

export const PENGILON_INVENTORY: InventoryItem[] = [
  {
    id: 'glamping_tent',
    destinationId: 'pengilon',
    name: 'Tenda Glamping Camp',
    category: 'bangunan',
    description: 'Tenda A-frame mewah di atas dek kayu dengan pemandangan pegunungan.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
    attractionTemplate: ALL_ATTRACTIONS.pengilon_glamping,
  },
  {
    id: 'kolam_renang',
    destinationId: 'pengilon',
    name: 'Kolam Renang Edupark',
    category: 'fasilitas',
    description: 'Kolam air jernih bertepi batu alam untuk rekreasi anak dan keluarga.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: false,
    attractionTemplate: ALL_ATTRACTIONS.pengilon_kolam,
  },
  {
    id: 'cafe_edupark',
    destinationId: 'pengilon',
    name: 'Highland Cafe & Resto',
    category: 'bangunan',
    description: 'Kabin kayu modern penyedia kopi Temanggung dan santapan lezat.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
    attractionTemplate: ALL_ATTRACTIONS.pengilon_cafe,
  },
  {
    id: 'gardu_pandang',
    destinationId: 'pengilon',
    name: 'Gardu Pandang Sumbing',
    category: 'fasilitas',
    description: 'Panggung kayu tinggi berpagar aman menghadap lanskap Gunung Sumbing.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: false,
    attractionTemplate: ALL_ATTRACTIONS.pengilon_gardu,
  },
  {
    id: 'gazebo',
    destinationId: 'pengilon',
    name: 'Gazebo Santai',
    category: 'fasilitas',
    description: 'Pondok istirahat keluarga di antara semilir angin perbukitan.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: false,
  },
  {
    id: 'kebun_bunga',
    destinationId: 'pengilon',
    name: 'Taman Bunga Warna-Warni',
    category: 'pertanian',
    description: 'Hamparan bunga mekar cerah penghias kawasan edukasi Pengilon.',
    allowedOnTerrain: ['grass'],
    canRotate: false,
    attractionTemplate: ALL_ATTRACTIONS.pengilon_taman,
  },
  {
    id: 'bangku',
    destinationId: 'pengilon',
    name: 'Bangku Taman Rekreasi',
    category: 'fasilitas',
    description: 'Bangku kayu santai untuk duduk memandangi pemandangan alam.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
  },
  {
    id: 'dekorasi_jalan',
    destinationId: 'pengilon',
    name: 'Penunjuk Arah Jalur',
    category: 'fasilitas',
    description: 'Rambu penunjuk arah kayu khas kawasan rekreasi pegunungan.',
    allowedOnTerrain: ['grass', 'path'],
    canRotate: true,
  },
  {
    id: 'pohon',
    destinationId: 'pengilon',
    name: 'Pohon Pinus / Cemara',
    category: 'alam',
    description: 'Pohon dataran tinggi yang menambah kesejukan hawa perbukitan.',
    allowedOnTerrain: ['grass'],
    canRotate: false,
  },
];

/**
 * Generate coherent 12 x 8 isometric world for Desa Wisata Gabugan
 * Emphasizes Javanese rural life, salak orchards, rice fields, pendopo, gamelan, batik, homestays, and river.
 */
export function generateGabuganTiles(): MapTile[] {
  const tiles: MapTile[] = [];

  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 12; x++) {
      let elevation = 0;
      let terrain: MapTile['terrain'] = 'grass';
      let obj: MapTile['object'] = null;

      // Upper agricultural terrace on top-left
      if (y <= 2 && x <= 4) {
        elevation = 1;
      }
      if (x === 0 && y === 0) {
        elevation = 2;
      }

      // River winding from (9,0) down to (3,7)
      const isRiver =
        (x === 9 && y === 0) ||
        (x === 8 && (y === 1 || y === 2)) ||
        (x === 7 && y === 3) ||
        (x === 6 && y === 4) ||
        (x === 5 && (y === 4 || y === 5)) ||
        (x === 4 && y === 6) ||
        (x === 3 && y === 7);

      if (isRiver) {
        terrain = 'water';
        elevation = 0;
      }

      // Interconnected village walking paths
      const isPath =
        (x === 2 && y >= 2 && y <= 5) ||
        (y === 3 && x >= 2 && x <= 6) ||
        (x === 6 && y === 4) || // Bridge crossing tile!
        (y === 4 && x >= 6 && x <= 10) ||
        (x === 10 && y >= 2 && y <= 6) ||
        (y === 5 && x >= 2 && x <= 5);

      if (isPath && !isRiver) {
        terrain = 'path';
      }

      // Farmland soil for rice terraces
      if (x >= 0 && x <= 2 && y >= 0 && y <= 2) {
        terrain = 'farmland';
      }

      // GABUGAN REAL ATTRACTIONS & BUILDINGS PLACEMENT
      // 1. Sawah & Belajar Tanam Padi on terrace (x: 1, y: 1)
      if (x === 1 && y === 1) {
        obj = {
          id: 'obj_gabugan_sawah',
          type: 'sawah_padi',
          name: 'Sawah & Edukasi Tanam Padi',
          category: 'pertanian',
          attractionId: 'gabugan_sawah',
        };
      }

      // 2. Kebun Salak Pondoh Organik (x: 1, y: 4) & (x: 0, y: 2)
      if (x === 1 && y === 4) {
        obj = {
          id: 'obj_gabugan_salak',
          type: 'kebun_salak',
          name: 'Kebun Salak Pondoh Organik',
          category: 'pertanian',
          attractionId: 'gabugan_salak',
        };
      }
      if (x === 0 && y === 2) {
        obj = {
          id: 'obj_gabugan_salak_2',
          type: 'kebun_salak',
          name: 'Kebun Salak Pondoh Lereng',
          category: 'pertanian',
        };
      }

      // 3. Pendopo Budaya Gabugan (Central cultural hub) (x: 3, y: 2)
      if (x === 3 && y === 2) {
        obj = {
          id: 'obj_gabugan_pendopo',
          type: 'balai_warga',
          name: 'Pendopo Budaya Gabugan',
          category: 'bangunan',
          attractionId: 'gabugan_pendopo',
          rotation: 0,
        };
      }

      // 4. Area Gamelan & Karawitan Jawa (x: 5, y: 2)
      if (x === 5 && y === 2) {
        obj = {
          id: 'obj_gabugan_gamelan',
          type: 'area_gamelan',
          name: 'Area Karawitan & Gamelan',
          category: 'bangunan',
          attractionId: 'gabugan_gamelan',
          rotation: 0,
        };
      }

      // 5. Wooden Bridge across river (x: 6, y: 4)
      if (x === 6 && y === 4) {
        terrain = 'water';
        obj = {
          id: 'obj_gabugan_jembatan',
          type: 'jembatan_kayu',
          name: 'Jembatan Kayu Sungai Gabugan',
          category: 'fasilitas',
          attractionId: 'gabugan_sungai',
        };
      }

      // 6. Lokakarya Batik Canting (x: 7, y: 4)
      if (x === 7 && y === 4) {
        obj = {
          id: 'obj_gabugan_batik',
          type: 'lokakarya_batik',
          name: 'Lokakarya Batik Canting',
          category: 'bangunan',
          attractionId: 'gabugan_batik',
          rotation: 0,
        };
      }

      // 7. Homestay & Omah Warga Gabugan (x: 9, y: 5)
      if (x === 9 && y === 5) {
        obj = {
          id: 'obj_gabugan_homestay',
          type: 'homestay',
          name: 'Homestay & Omah Warga Gabugan',
          category: 'bangunan',
          attractionId: 'gabugan_homestay',
          rotation: 0,
        };
      }

      // 8. Traditional Javanese Village House (x: 10, y: 2)
      if (x === 10 && y === 2) {
        obj = {
          id: 'obj_gabugan_omah_desa',
          type: 'rumah_warga',
          name: 'Omah Tradisional Warga',
          category: 'bangunan',
          rotation: 0,
        };
      }

      // 9. Shady village trees & cat mascot
      if (x === 4 && y === 0) {
        obj = {
          id: 'obj_gabugan_pohon_1',
          type: 'pohon',
          name: 'Pohon Peneduh Desa',
          category: 'alam',
        };
      }
      if (x === 11 && y === 4) {
        obj = {
          id: 'obj_gabugan_pohon_2',
          type: 'pohon',
          name: 'Pohon Beringin Pekarangan',
          category: 'alam',
        };
      }
      if (x === 2 && y === 4) {
        obj = {
          id: 'obj_gabugan_mascot',
          type: 'maskot_kucing',
          name: 'Maskot Kucing "Si Manis"',
          category: 'fasilitas',
        };
      }

      tiles.push({ x, y, elevation, terrain, object: obj });
    }
  }

  return tiles;
}

/**
 * Generate coherent 12 x 8 isometric world for Pengilon Edupark
 * Emphasizes highland recreation, Mount Sumbing viewpoint, glamping camp, swimming pool, cafe & resto, gardens.
 */
export function generatePengilonTiles(): MapTile[] {
  const tiles: MapTile[] = [];

  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 12; x++) {
      let elevation = 0;
      let terrain: MapTile['terrain'] = 'grass';
      let obj: MapTile['object'] = null;

      // Highland terraces rising towards the mountain lookout (back-right and top-left)
      if (y <= 2 && x >= 7) {
        elevation = 1;
      }
      if (x >= 10 && y <= 1) {
        elevation = 2; // high lookout elevation!
      }
      if (y <= 1 && x <= 3) {
        elevation = 1;
      }

      // Decorative water channel / natural spring pool feeder on western edge
      const isWater = (x === 1 && y >= 4 && y <= 6) || (x === 2 && y === 6);
      if (isWater) {
        terrain = 'water';
        elevation = 0;
      }

      // Modern recreation paths paved with sand/stone gravel
      const isPath =
        (x === 4 && y >= 1 && y <= 6) ||
        (y === 3 && x >= 2 && x <= 9) ||
        (x === 8 && y >= 2 && y <= 6) ||
        (y === 5 && x >= 4 && x <= 8);

      if (isPath && !isWater) {
        terrain = 'path';
      }

      // PENGILON EDUPARK REAL ATTRACTIONS PLACEMENT
      // 1. Gardu Pandang Gunung Sumbing on highest elevation (x: 10, y: 1)
      if (x === 10 && y === 1) {
        obj = {
          id: 'obj_pengilon_gardu',
          type: 'gardu_pandang',
          name: 'Gardu Pandang Gunung Sumbing',
          category: 'fasilitas',
          attractionId: 'pengilon_gardu',
        };
      }

      // 2. Area Glamping Camp Pengilon (x: 8, y: 1) & (x: 6, y: 1)
      if (x === 8 && y === 1) {
        obj = {
          id: 'obj_pengilon_glamping',
          type: 'glamping_tent',
          name: 'Area Glamping Camp Pengilon',
          category: 'bangunan',
          attractionId: 'pengilon_glamping',
          rotation: 0,
        };
      }
      if (x === 6 && y === 1) {
        obj = {
          id: 'obj_pengilon_glamping_2',
          type: 'glamping_tent',
          name: 'Tenda Glamping Hillside',
          category: 'bangunan',
          rotation: 0,
        };
      }

      // 3. Kolam Renang Rekreasi Keluarga (Center recreation zone) (x: 6, y: 4)
      if (x === 6 && y === 4) {
        obj = {
          id: 'obj_pengilon_kolam',
          type: 'kolam_renang',
          name: 'Kolam Renang Rekreasi Keluarga',
          category: 'fasilitas',
          attractionId: 'pengilon_kolam',
        };
      }

      // 4. Cafe & Resto Highland Pengilon (x: 4, y: 3)
      if (x === 4 && y === 3) {
        obj = {
          id: 'obj_pengilon_cafe',
          type: 'cafe_edupark',
          name: 'Cafe & Resto Highland Pengilon',
          category: 'bangunan',
          attractionId: 'pengilon_cafe',
          rotation: 0,
        };
      }

      // 5. Taman Edukasi & Area Bersantai (x: 2, y: 3)
      if (x === 2 && y === 3) {
        obj = {
          id: 'obj_pengilon_taman',
          type: 'kebun_bunga',
          name: 'Taman Edukasi & Area Bersantai',
          category: 'pertanian',
          attractionId: 'pengilon_taman',
        };
      }

      // 6. Gazebo Rekreasi Keluarga (x: 2, y: 5)
      if (x === 2 && y === 5) {
        obj = {
          id: 'obj_pengilon_gazebo',
          type: 'gazebo',
          name: 'Gazebo Santai Panorama',
          category: 'fasilitas',
        };
      }

      // 7. Bangku Taman Santai (x: 8, y: 4)
      if (x === 8 && y === 4) {
        obj = {
          id: 'obj_pengilon_bangku',
          type: 'bangku',
          name: 'Bangku Taman Panorama',
          category: 'fasilitas',
          rotation: 0,
        };
      }

      // 8. Rambu Penunjuk Jalur (x: 4, y: 5)
      if (x === 4 && y === 5) {
        obj = {
          id: 'obj_pengilon_dekor',
          type: 'dekorasi_jalan',
          name: 'Rambu Penunjuk Jalur Edupark',
          category: 'fasilitas',
          rotation: 0,
        };
      }

      // 9. Highland Pine / Fir Trees
      if (x === 0 && y === 0) {
        obj = {
          id: 'obj_pengilon_pohon_1',
          type: 'pohon',
          name: 'Pohon Pinus Highland',
          category: 'alam',
        };
      }
      if (x === 11 && y === 5) {
        obj = {
          id: 'obj_pengilon_pohon_2',
          type: 'pohon',
          name: 'Pohon Peneduh Lereng',
          category: 'alam',
        };
      }

      tiles.push({ x, y, elevation, terrain, object: obj });
    }
  }

  return tiles;
}
