import { DestinationId } from '../types/village';

export interface FunFactItem {
  id: string;
  destinationId?: DestinationId;
  category: 'agro' | 'culture' | 'nature' | 'architecture';
  categoryLabelId: string;
  categoryLabelFr: string;
  iconName: 'salak' | 'volcano' | 'joglo' | 'irrigation' | 'coffee' | 'glamping' | 'gamelan' | 'batik' | 'pool' | 'eco';
  
  // Indonesian content
  questionId: string;
  titleId: string;
  explanationId: string;
  triviaId: string;
  locationId: string;
  
  // French content
  questionFr: string;
  titleFr: string;
  explanationFr: string;
  triviaFr: string;
  locationFr: string;

  relatedAttractionId?: string;
  xpReward: number;
}

export const FUN_FACTS_DATA: FunFactItem[] = [
  // 1. GABUGAN: Salak Pondoh Super
  {
    id: 'fact_gabugan_salak',
    destinationId: 'gabugan',
    category: 'agro',
    categoryLabelId: 'Agrowisata Merapi',
    categoryLabelFr: 'Agrotourisme du Merapi',
    iconName: 'salak',
    questionId: 'Mengapa salak pondoh Turi rasanya manis segar walau masih muda?',
    titleId: 'Keunikan Salak Pondoh Organik Turi',
    explanationId:
      'Salak pondoh dari lereng barat daya Gunung Merapi memiliki kadar tanin yang sangat rendah dibandingkan salak jenis lain. Kandungan abu vulkanik Merapi yang kaya mineral silika dan kalium membuat salak ini tidak terasa kelat (sepat), melainkan langsung manis dan renyah sejak baru dipetik.',
    triviaId: 'Setiap pohon salak betina membutuhkan bantuan tangan petani terampil untuk proses penyerbukan silang agar dapat berbuah lebat.',
    locationId: 'Kebun Salak Desa Wisata Gabugan, Turi, Sleman',
    questionFr: 'Pourquoi le salak pondoh de Turi est-il doux et sucré dès sa jeunesse ?',
    titleFr: 'La Douceur Unique du Salak de Turi',
    explanationFr:
      'Cultivé sur les contreforts volcaniques du mont Merapi, le salak pondoh possède une très faible teneur en tanins. Les sols enrichis en cendres volcaniques confèrent aux fruits une saveur croquante et naturellement sucrée sans aucune amertume.',
    triviaFr: 'Chaque fleur femelle de salak nécessite la pollinisation manuelle experte des villageois pour donner de beaux régimes.',
    locationFr: 'Vergers de Salak de Gabugan, Sleman, Yogyakarta',
    relatedAttractionId: 'gabugan_salak',
    xpReward: 10,
  },

  // 2. GABUGAN: Rumah Joglo Anti-Gempa
  {
    id: 'fact_gabugan_joglo',
    destinationId: 'gabugan',
    category: 'architecture',
    categoryLabelId: 'Arsitektur Vernakular',
    categoryLabelFr: 'Architecture Vernaculaire',
    iconName: 'joglo',
    questionId: 'Bagaimana rumah joglo kuno dapat bertahan dari gempa tanpa paku besi?',
    titleId: 'Saka Guru & Sistem Pasak Kayu Fleksibel',
    explanationId:
      'Konstruksi joglo di Gabugan menggunakan sistem purus dan pasak kayu jati elastis (knock-down) tanpa sebatang pun paku logam. Saat gempa bumi mengguncang, sambungan pasak ini menyerap dan mendistribusikan getaran secara fleksibel seperti suspensi pegas, sehingga bangunan tidak patah.',
    triviaId: 'Empat pilar utama penyangga atap joglo disebut "Saka Guru", melambangkan empat arah mata angin penopang keseimbangan hidup manusia.',
    locationId: 'Pendopo Budaya & Homestay Joglo Gabugan',
    questionFr: 'Comment les maisons Joglo résistent-elles aux séismes sans le moindre clou métallique ?',
    titleFr: 'Le Génie Parasismique des Saka Guru',
    explanationFr:
      'L’architecture traditionnelle Joglo repose sur des assemblages tenons-mortaises et des chevilles en bois de teck. En cas de secousse tellurique, la structure absorbe et dissipe l’énergie vibratoire avec une souplesse remarquable.',
    triviaFr: 'Les 4 piliers centraux appelés "Saka Guru" symbolisent les 4 points cardinaux et l’équilibre universel.',
    locationFr: 'Pavillon Culturel Joglo de Gabugan',
    relatedAttractionId: 'gabugan_pendopo',
    xpReward: 10,
  },

  // 3. GABUGAN: Budidaya Mina Padi
  {
    id: 'fact_gabugan_minapadi',
    destinationId: 'gabugan',
    category: 'nature',
    categoryLabelId: 'Ekologi Pertanian',
    categoryLabelFr: 'Écologie Agricole',
    iconName: 'irrigation',
    questionId: 'Apa rahasia sawah terasering yang memelihara ikan bersamaan dengan padi?',
    titleId: 'Simbiosis Mutualisme Sistem Mina Padi',
    explanationId:
      'Petani Gabugan memanfaatkan air jernih mata air pegunungan untuk sistem "Mina Padi", yaitu membudidayakan ikan air tawar di sela-sela petak sawah. Ikan memakan serangga hama wereng dan lumut liar, sementara kotoran ikan menjadi pupuk organik alami bagi tanaman padi.',
    triviaId: 'Mina padi terbukti meningkatkan hasil panen beras organik hingga 15% sekaligus menyediakan sumber protein segar bagi warga desa.',
    locationId: 'Sawah Percontohan Gabugan, Sleman',
    questionFr: 'Quel est le secret des rizières qui élèvent des poissons au milieu du riz ?',
    titleFr: 'La Symbiose Durable du Système Mina Padi',
    explanationFr:
      'Les agriculteurs de Gabugan associent la pisciculture à la riziculture en terrasses. Les poissons se nourrissent des insectes nuisibles et des mauvaises herbes, tandis que leurs rejets fertilisent naturellement les plants de riz.',
    triviaFr: 'Ce système bio-circulaire augmente le rendement du riz de 15% tout en fournissant une alimentation saine au village.',
    locationFr: 'Rizières Modèles de Gabugan, Sleman',
    relatedAttractionId: 'gabugan_sawah',
    xpReward: 10,
  },

  // 4. GABUGAN: Gamelan Uyon-Uyon
  {
    id: 'fact_gabugan_gamelan',
    destinationId: 'gabugan',
    category: 'culture',
    categoryLabelId: 'Seni Karawitan',
    categoryLabelFr: 'Art Musical Karawitan',
    iconName: 'gamelan',
    questionId: 'Mengapa laras pelog dan slendro gamelan dipercaya menentramkan pikiran?',
    titleId: 'Harmoni Frekuensi & Meditasi Nada Desa',
    explanationId:
      'Gamelan perunggu Jawa ditempa secara manual dengan interval tangga nada slendro (lima nada) dan pelog (tujuh nada). Getaran logam gong dan bonang menghasilkan resonansi gelombang akustik frekuensi rendah yang menurunkan detak jantung dan meredakan kecemasan pikiran.',
    triviaId: 'Pemain gamelan tidak bermain solo, melainkan belajar meleburkan ego demi terciptanya satu kesatuan nada harmoni bersama warga.',
    locationId: 'Sanggar Karawitan Balai Warga Gabugan',
    questionFr: 'Pourquoi les gamelans de bronze apaisent-ils l’esprit et le rythme cardiaque ?',
    titleFr: 'L’Harmonie Méditative des Échelles Pelog et Slendro',
    explanationFr:
      'Forgés à la main en bronze, les instruments de gamelan émettent des résonances profondes à basse fréquence. Cette acoustique enveloppante favorise le calme mental et la cohésion communautaire.',
    triviaFr: 'Dans le gamelan, nul n’est soliste : chaque musicien efface son ego pour faire résonner l’harmonie collective.',
    locationFr: 'Atelier de Gamelan de Gabugan, Sleman',
    relatedAttractionId: 'gabugan_gamelan',
    xpReward: 10,
  },

  // 5. PENGILON: Panorama Siluet Gunung Sumbing
  {
    id: 'fact_pengilon_sumbing',
    destinationId: 'pengilon',
    category: 'nature',
    categoryLabelId: 'Lanskap Gunung Api',
    categoryLabelFr: 'Paysage Volcanique',
    iconName: 'volcano',
    questionId: 'Mengapa Gunung Sumbing terlihat begitu megah laksana piramida dari Pengilon?',
    titleId: 'Pesona Lereng Ketinggian 1.100 MDPL',
    explanationId:
      'Pengilon Edupark berada di lereng timur Gunung Sumbing pada ketinggian sejuk di atas 1.000 meter di atas permukaan laut. Posisi ketinggian ini menyajikan garis kontur kerucut vulkanik yang bersih dari kepulan polusi udara perkotaan, terutama saat fajar menyingsing.',
    triviaId: 'Nama Gunung Sumbing berasal dari celah kawah puncaknya yang menyerupai bibir sumbing dalam cerita rakyat Jawa kuno.',
    locationId: 'Gardu Pandang Pengilon Edupark, Bulu, Temanggung',
    questionFr: 'Pourquoi le mont Sumbing ressemble-t-il à une pyramide parfaite depuis Pengilon ?',
    titleFr: 'La Vue Majestueuse à 1 100 m d’Altitude',
    explanationFr:
      'Niché sur les pentes orientales du mont Sumbing, Pengilon Edupark bénéficie d’un air montagnard pur sans pollution urbaine, offrant un panorama saisissant sur le cône volcanique dès les premières lueurs de l’aube.',
    triviaFr: 'Le mont Sumbing est le troisième plus haut sommet de Java central (3 371 m), réputé pour ses mers de nuages spectaculaires.',
    locationFr: 'Belvédère Panoramique de Pengilon Edupark, Temanggung',
    relatedAttractionId: 'pengilon_viewpoint',
    xpReward: 10,
  },

  // 6. PENGILON: Sentra Tembakau Srintil Temanggung
  {
    id: 'fact_pengilon_tembakau',
    destinationId: 'pengilon',
    category: 'agro',
    categoryLabelId: 'Warisan Bumi Temanggung',
    categoryLabelFr: 'Terroir de Temanggung',
    iconName: 'coffee',
    questionId: 'Apa yang membuat tembakau lereng Sumbing menjadi salah satu yang paling dicari dunia?',
    titleId: 'Aroma Unik Tembakau Srintil Lereng Sumbing',
    explanationId:
      'Kombinasi cuaca kering di siang hari dan kelembapan kabut dingin di malam hari pada lereng perbukitan Temanggung menciptakan proses fermentasi getah daun tembakau alami yang harum. Jenis langka bernama "Srintil" bernilai sangat tinggi karena aroma khasnya.',
    triviaId: 'Kini kawasan Pengilon Edupark memadukan tradisi pertanian lereng dengan konservasi tanaman hortikultura dan agrowisata ramah alam.',
    locationId: 'Kawasan Agrowisata Bulu, Temanggung',
    questionFr: 'Qu’est-ce qui rend les terroirs de Sumbing si réputés pour leurs arômes naturels ?',
    titleFr: 'Le Microclimat Singulier des Pentes de Temanggung',
    explanationFr:
      'L’alternance entre soleil chaud de jour et brouillards froids de nuit crée un microclimat unique pour les cultures de colline, développant des huiles essentielles riches et parfumées.',
    triviaFr: 'Pengilon Edupark allie désormais la valorisation du terroir local à la préservation de la biodiversité végétale.',
    locationFr: 'Plateau Agricole de Pengilon, Bulu, Temanggung',
    relatedAttractionId: 'pengilon_taman',
    xpReward: 10,
  },

  // 7. PENGILON: Glamping Bintang Lima di Alam Bebas
  {
    id: 'fact_pengilon_glamping',
    destinationId: 'pengilon',
    category: 'nature',
    categoryLabelId: 'Wisata Berkelanjutan',
    categoryLabelFr: 'Tourisme Durable',
    iconName: 'glamping',
    questionId: 'Bagaimana konsep glamping modern menjaga keasrian tanah perbukitan Pengilon?',
    titleId: 'Ekowisata Tenda Rendah Jejak Karbon',
    explanationId:
      'Area glamping camp di Pengilon didirikan di atas panggung dek kayu berpancang tiang tanpa pengecoran beton masif. Hal ini mempertahankan daya resap air hujan ke dalam tanah dan menjaga lapisan humus lereng perbukitan tetap subur.',
    triviaId: 'Di malam hari tanpa lampu kota, pengunjung dapat melihat pita kabut Bima Sakti (Milky Way) dengan mata telanjang dari teras tenda.',
    locationId: 'Glamping Camp Pengilon Edupark, Bulu',
    questionFr: 'Comment le glamping moderne préserve-t-il les sols des collines de Pengilon ?',
    titleFr: 'L’Écotourisme sur Pilotis à Faible Empreinte',
    explanationFr:
      'Les tentes de glamping sont installées sur des estrades en bois sur pilotis sans coulage de béton massif, préservant la perméabilité des sols et la fertilité naturelle de la colline.',
    triviaFr: 'Loin de la pollution lumineuse des métropoles, la Voie Lactée y est visible à l’œil nu par nuit claire.',
    locationFr: 'Camp de Glamping de Pengilon Edupark, Temanggung',
    relatedAttractionId: 'pengilon_glamping',
    xpReward: 10,
  },

  // 8. PENGILON: Kolam Air Alami Segar Pegunungan
  {
    id: 'fact_pengilon_kolam',
    destinationId: 'pengilon',
    category: 'nature',
    categoryLabelId: 'Konservasi Air',
    categoryLabelFr: 'Conservation de l’Eau',
    iconName: 'pool',
    questionId: 'Dari mana asal air kolam renang rekreasi Pengilon yang begitu jernih dan segar?',
    titleId: 'Sumber Mata Air Gunung Tanpa Bahan Kimia Keras',
    explanationId:
      'Air kolam renang keluarga di Pengilon dialirkan secara gravitasi dari mata air pegunungan Sumbing yang terus mengalir berganti. Airnya sejuk alami tanpa klorin menyengat, aman bagi anak-anak dan ramah bagi lingkungan.',
    triviaId: 'Limpasan air kolam yang bersih dialirkan kembali ke parit pertanian warga di bagian bawah lereng untuk menyiram kebun sayur.',
    locationId: 'Kolam Rekreasi Pengilon Edupark, Bulu',
    questionFr: 'D’où provient l’eau limpide des bassins récréatifs de Pengilon ?',
    titleFr: 'L’Eau Pure des Sources du Mont Sumbing',
    explanationFr:
      'Les bassins familiaux sont alimentés par gravité par les sources naturelles fraîches de la montagne. L’eau s’y renouvelle en continu sans recours aux produits chlorés agressifs.',
    triviaFr: 'Le trop-plein d’eau pure est redirigé vers les canaux d’irrigation des potagers en contrebas de la colline.',
    locationFr: 'Piscine Écologique de Pengilon Edupark',
    relatedAttractionId: 'pengilon_pool',
    xpReward: 10,
  },

  // 9. BUDAYA NUSANTARA: Pranata Mangsa & Wiwit
  {
    id: 'fact_nusantara_pranatamangsa',
    category: 'culture',
    categoryLabelId: 'Kearifan Kosmologi Jawa',
    categoryLabelFr: 'Cosmologie Traditionnelle',
    iconName: 'eco',
    questionId: 'Bagaimana nenek moyang membaca bintang untuk menentukan musim tanam?',
    titleId: 'Pranata Mangsa & Tradisi Wiwit Syukur Panen',
    explanationId:
      'Pranata Mangsa adalah sistem kalender agraris berbasis pergerakan rasi bintang (seperti rasi Waluku / Orion) dan tanda-tanda alam flora-fauna. Sebelum sabit pertama memotong bulir padi, ritual "Wiwit" digelar sebagai ungkapan terima kasih kepada Dewi Sri sang pelindung pangan.',
    triviaId: 'Tradisi ini mengajarkan bahwa manusia adalah bagian kecil dari siklus alam semesta, bukan penguasa yang mengeksploitasi bumi.',
    locationId: 'Warisan Budaya Desa Wisata Jawa',
    questionFr: 'Comment les anciens lisaient-ils les constellations pour semer leurs grains ?',
    titleFr: 'Le Pranata Mangsa et le Rituel Wiwit de Récolte',
    explanationFr:
      'Le calendrier agricole traditionnel "Pranata Mangsa" décrypte la course des étoiles (notamment la constellation d’Orion) et les signaux des végétaux. La cérémonie du "Wiwit" célèbre la gratitude envers la Terre nourricière avant chaque moisson.',
    triviaFr: 'Cette tradition rappelle que l’humain fait partie du cycle cosmique et doit respecter le rythme de la nature.',
    locationFr: 'Patrimoine Culturel Rural Javanais',
    xpReward: 10,
  },

  // 10. BUDAYA NUSANTARA: Subak & Keadilan Air
  {
    id: 'fact_nusantara_subak',
    category: 'culture',
    categoryLabelId: 'Demokrasi Ekologi',
    categoryLabelFr: 'Démocratie Écologique',
    iconName: 'irrigation',
    questionId: 'Bagaimana ribuan petani membagi air irigasi tanpa pernah berselisih?',
    titleId: 'Filosofi Musyawarah Aliran Air Subak',
    explanationId:
      'Sistem pembagian air di sawah terasering Nusantara berpijak pada prinsip musyawarah hulu-ke-hilir. Pintu air dibuat proporsional menggunakan sekat bambu bertingkat sehingga sawah paling bawah tetap mendapatkan debit air yang sama adilnya dengan sawah paling atas.',
    triviaId: 'Sistem tata kelola air komunal Nusantara ini telah diakui dunia sebagai model demokrasi lingkungan terbaik di planet bumi.',
    locationId: 'Sistem Tata Air Pedesaan Nusantara',
    questionFr: 'Comment des milliers de paysans partagent-ils l’eau des rivières sans querelles ?',
    titleFr: 'La Philosophie Équitable du Partage de l’Eau',
    explanationFr:
      'Le système d’irrigation traditionnel repose sur une gouvernance partagée de l’amont à l’aval. Les vannes d’eau sont proportionnées pour que la parcelle la plus éloignée reçoive la même part vitale que la première.',
    triviaFr: 'Ce modèle de démocratie écologique communautaire est salué mondialement comme un chef-d’œuvre d’harmonie sociale.',
    locationFr: 'Traditions Hydrauliques Rurales d’Indonésie',
    xpReward: 10,
  },
];
