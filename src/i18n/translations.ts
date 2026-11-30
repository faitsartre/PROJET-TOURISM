import { Language } from '../types/game';

export interface Translations {
  // Brand strings that remain in English
  studioIntro: string;
  gameTitle: string;
  gameSubtitle: string;
  whatWillWeCallYou: string;

  // Title menu
  newGame: string;
  continueGame: string;
  options: string;
  languageSelect: string;
  noSavedGame: string;
  savedGameFound: string;

  // Options modal
  optionsTitle: string;
  soundEffects: string;
  musicAtmosphere: string;
  languageOption: string;
  resetSaveData: string;
  resetConfirm: string;
  close: string;

  // Character creation
  enterNicknamePlaceholder: string;
  nicknameTooShort: string;
  nicknameTooLong: string;
  nicknameRequired: string;
  chooseAvatar: string;
  customOutfitColor: string;
  letsGo: string;
  prevAvatar: string;
  nextAvatar: string;

  // Arrival scene
  welcomeDialogue: string;
  welcomeSubtitle: string;
  enterHubButton: string;

  // HUD & Navigation
  levelPrefix: string;
  coinsLabel: string;
  tabWorlds: string;
  tabMiniGames: string;
  tabJournal: string;
  tabCommunity: string;
  tabQuests: string;
  tabProfile: string;
  backToTitle: string;
  toggleAudio: string;

  // Worlds & Destinations
  selectDestination: string;
  world01Title: string;
  world01Subtitle: string;
  world01Location: string;
  world02Title: string;
  world02Subtitle: string;
  world02Location: string;
  activeWorld: string;
  enterWorldBtn: string;
  exploreMode: string;
  buildMode: string;
  rotateTool: string;
  deleteTool: string;
  moveTool: string;
  placeTool: string;
  timeMorning: string;
  timeSunset: string;
  timeNight: string;
  resetVillage: string;
  resetVillageConfirm: string;

  // Mini-Games Arcade
  miniGamesTitle: string;
  miniGamesSubtitle: string;
  playGame: string;
  backToArcade: string;
  rewardEarned: string;
  alreadyRewarded: string;

  // Game A: Memory
  memoryGameTitle: string;
  memoryGameDesc: string;
  memoryMoves: string;
  memoryPairsLeft: string;
  memoryWin: string;
  memoryWinDesc: string;
  playAgain: string;

  // Game B: Garden & Harvest
  gardenGameTitle: string;
  gardenGameDesc: string;
  chooseCrop: string;
  seedSalak: string;
  seedPadi: string;
  seedBunga: string;
  seedSayur: string;
  gardenPlant: string;
  gardenWater: string;
  gardenWait: string;
  gardenHarvest: string;
  harvestSuccess: string;

  // Game C: Pixel Explorer
  explorerGameTitle: string;
  explorerGameDesc: string;
  itemsToFind: string;
  itemsFoundCount: string;
  useHint: string;
  explorerWin: string;
  explorerWinDesc: string;

  // Game D: Village Quiz
  quizGameTitle: string;
  quizGameDesc: string;
  quizQuestionPrefix: string;
  quizScore: string;
  quizCorrect: string;
  quizIncorrect: string;
  quizComplete: string;
  quizCompleteDesc: string;

  // Photo Journal
  journalTitle: string;
  journalSubtitle: string;
  btnContributePhoto: string;
  formContributeTitle: string;
  fieldDestination: string;
  fieldName: string;
  fieldCategory: string;
  fieldDescription: string;
  fieldCaption: string;
  fieldDate: string;
  fieldPhoto: string;
  photoUploadPlaceholder: string;
  photoUploadHelp: string;
  btnSubmitContribution: string;
  submissionSuccess: string;
  localDraftNotice: string;
  myContributionsTitle: string;
  noContributionsYet: string;
  deleteContribution: string;

  // Reviews & Community
  communityTitle: string;
  communitySubtitle: string;
  reviewTitle: string;
  writeReview: string;
  ratingLabel: string;
  commentLabel: string;
  submitReview: string;
  reviewPlaceholder: string;
  noReviewsYet: string;
  helpfulBtn: string;
  reviewSavedToast: string;

  // Quests
  questsTitle: string;
  questsSubtitle: string;
  questCompleted: string;
  rewardXp: string;
  rewardCoins: string;
  destinationGabugan: string;
  destinationPengilon: string;

  // Profile
  profileTitle: string;
  profileSubtitle: string;
  editNickname: string;
  saveProfile: string;
  changeAvatar: string;
  statsTitle: string;
  statTotalXp: string;
  statLevel: string;
  statCoins: string;
  statCompletedQuests: string;
  statPhotosUploaded: string;
  statReviewsWritten: string;
  earnedBadgesTitle: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  id: {
    studioIntro: 'Des Potes-en-ciel Presents',
    gameTitle: 'RUANG DESA',
    gameSubtitle: 'Two Destinations. One Adventure.',
    whatWillWeCallYou: 'What will we call you?',

    newGame: 'GAME BARU',
    continueGame: 'LANJUTKAN',
    options: 'PENGATURAN',
    languageSelect: 'BAHASA',
    noSavedGame: 'Belum ada petualangan tersimpan.',
    savedGameFound: 'Data petualangan ditemukan!',

    optionsTitle: 'PENGATURAN GAME',
    soundEffects: 'Efek Suara (8-Bit)',
    musicAtmosphere: 'Suasana & Nada',
    languageOption: 'Pilihan Bahasa',
    resetSaveData: 'Hapus Semua Data & Mulai Ulang',
    resetConfirm: 'Apakah kamu yakin ingin menghapus profil dan progres?',
    close: 'Tutup',

    enterNicknamePlaceholder: 'Ketik nama karaktermu...',
    nicknameTooShort: 'Nama panggilan minimal 2 karakter.',
    nicknameTooLong: 'Nama panggilan maksimal 14 karakter.',
    nicknameRequired: 'Harap masukkan nama panggilan.',
    chooseAvatar: 'PILIH AVATAR PETUALANG',
    customOutfitColor: 'Warna Pakaian',
    letsGo: "LET'S GO!",
    prevAvatar: 'Sebelumnya',
    nextAvatar: 'Berikutnya',

    welcomeDialogue: 'Bienvenue dans ton aventure !',
    welcomeSubtitle: 'Selamat datang di Ruang Desa. Dua destinasi, beragam kisah, dan petualangan pixel menunggumu!',
    enterHubButton: 'Masuk ke Dunia Petualangan',

    levelPrefix: 'Lv.',
    coinsLabel: 'Koin',
    tabWorlds: 'PETA DESA',
    tabMiniGames: 'MINI-GAMES',
    tabJournal: 'JURNAL FOTO',
    tabCommunity: 'KOMUNITAS',
    tabQuests: 'BUKU MISI',
    tabProfile: 'PROFIL',
    backToTitle: 'Menu Utama',
    toggleAudio: 'Suara',

    selectDestination: 'PILIH DESTINASI',
    world01Title: 'Desa Wisata Gabugan',
    world01Subtitle: 'Budaya, Agrowisata & Kehidupan Desa',
    world01Location: 'Turi, Sleman, D.I. Yogyakarta',
    world02Title: 'Pengilon Edupark',
    world02Subtitle: 'Alam, Edukasi & Rekreasi',
    world02Location: 'Bulu, Temanggung, Jawa Tengah',
    activeWorld: 'Dunia Aktif',
    enterWorldBtn: 'Jelajahi Peta',
    exploreMode: 'Mode Jelajah',
    buildMode: 'Mode Bangun',
    rotateTool: 'Putar',
    deleteTool: 'Hapus',
    moveTool: 'Geser',
    placeTool: 'Pasang',
    timeMorning: 'Pagi Cerah',
    timeSunset: 'Senja Emas',
    timeNight: 'Malam Syahdu',
    resetVillage: 'Tata Ulang Desa',
    resetVillageConfirm: 'Kembalikan tata ruang ke bentuk awal?',

    miniGamesTitle: 'ARCADE MINI-GAMES PEDESAAN',
    miniGamesSubtitle: 'Mainkan berbagai mini-game santai untuk mengumpulkan Koin Desa dan menambah XP petualanganmu!',
    playGame: 'Mainkan Sekarang',
    backToArcade: 'Kembali ke Arcade',
    rewardEarned: 'Hadiah Diperoleh!',
    alreadyRewarded: 'Tantangan selesai! Kamu sudah mengklaim hadiah awal.',

    memoryGameTitle: 'Memori Keindahan Desa',
    memoryGameDesc: 'Buka dan cocokkan pasangan kartu bergambar ikon budaya, salak pondoh, kemah, dan alam pedesaan.',
    memoryMoves: 'Langkah',
    memoryPairsLeft: 'Pasangan Tersisa',
    memoryWin: 'Luar Biasa! Semua Kartu Terbuka',
    memoryWinDesc: 'Daya ingatmu luar biasa! Kamu mengenal keunikan kedua destinasi dengan sangat baik.',
    playAgain: 'Main Lagi',

    gardenGameTitle: 'Kebun Tani & Panen',
    gardenGameDesc: 'Tanam bibit salak pondoh, padi lereng Merapi, atau sayuran kebun. Siram hingga siap dipanen!',
    chooseCrop: 'Pilih Bibit Tanaman:',
    seedSalak: 'Salak Pondoh Turi',
    seedPadi: 'Padi Organik',
    seedBunga: 'Bunga Krisan Pegunungan',
    seedSayur: 'Sayur Kol & Sawi',
    gardenPlant: 'Tanam Bibit',
    gardenWater: 'Siram Air',
    gardenWait: 'Tunggu Bertumbuh...',
    gardenHarvest: 'Panen Hasil Bumi!',
    harvestSuccess: 'Panen Berhasil Melimpah!',

    explorerGameTitle: 'Jelajah Detail Tersembunyi',
    explorerGameDesc: 'Amati lukisan pemandangan desa dan temukan 5 objek tersembunyi yang tersebar.',
    itemsToFind: 'Objek yang Harus Ditemukan:',
    itemsFoundCount: 'Ditemukan',
    useHint: 'Bantuan Petunjuk',
    explorerWin: 'Semua Objek Ditemukan!',
    explorerWinDesc: 'Mata petualangmu sangat jeli mengamati detail lanskap pedesaan.',

    quizGameTitle: 'Kuis Pengetahuan Desa',
    quizGameDesc: 'Uji wawasanmu tentang agrowisata Gabugan dan rekreasi Pengilon Edupark.',
    quizQuestionPrefix: 'Pertanyaan',
    quizScore: 'Skor Akhir',
    quizCorrect: 'Jawaban Benar! +10 Poin',
    quizIncorrect: 'Belum Tepat!',
    quizComplete: 'Kuis Selesai!',
    quizCompleteDesc: 'Pengetahuanmu tentang kearifan lokal semakin kaya.',

    journalTitle: 'JURNAL FOTO PETUALANG',
    journalSubtitle: 'Dokumentasikan sudut favoritmu, unggah foto kunjungan, dan kontribusikan titik daya tarik baru di peta!',
    btnContributePhoto: '+ Tambah Titik Foto Baru',
    formContributeTitle: 'Formulir Kontribusi Titik Wisata',
    fieldDestination: 'Pilih Destinasi:',
    fieldName: 'Nama Tempat / Daya Tarik:',
    fieldCategory: 'Kategori Wisata:',
    fieldDescription: 'Deskripsi Pengalaman:',
    fieldCaption: 'Keterangan Foto:',
    fieldDate: 'Tanggal Kunjungan (Opsional):',
    fieldPhoto: 'Unggah Foto Destinasi:',
    photoUploadPlaceholder: 'Pilih foto (JPEG, PNG, WebP) maks 4MB',
    photoUploadHelp: 'Foto disimpan aman secara lokal di perangkatmu untuk pratinjau prototipe.',
    btnSubmitContribution: 'Simpan ke Jurnal & Pasang di Peta (+20 XP)',
    submissionSuccess: 'Foto berhasil disimpan dan ditandai di peta desa!',
    localDraftNotice: 'Status: Draf Lokal (Belum diverifikasi secara publik).',
    myContributionsTitle: 'Koleksi Foto & Titik Wisata Kontribusimu',
    noContributionsYet: 'Belum ada foto yang kamu unggah. Jadilah yang pertama mendokumentasikan sudut desa!',
    deleteContribution: 'Hapus Draf',

    communityTitle: 'ULASAN & SUARA PENGUNJUNG',
    communitySubtitle: 'Baca cerita dan bagikan kesan autentikmu tentang setiap daya tarik di Gabugan dan Pengilon Edupark.',
    reviewTitle: 'Tulis Ulasan & Catatan Pengalaman',
    writeReview: 'Tulis Ulasan',
    ratingLabel: 'Penilaian Bintang:',
    commentLabel: 'Komentar Pengalamanmu:',
    submitReview: 'Kirim Ulasan (+10 XP)',
    reviewPlaceholder: 'Ceritakan apa yang paling berkesan saat mengunjungi tempat ini...',
    noReviewsYet: 'Belum ada ulasan untuk tempat ini. Tulis ulasan pertamamu!',
    helpfulBtn: 'Membantu',
    reviewSavedToast: 'Ulasanmu berhasil disimpan! Terima kasih atas kontribusimu.',

    questsTitle: 'BUKU MISI & CATATAN PETUALANG',
    questsSubtitle: 'Selesaikan misi penjelajahan untuk membuka lencana kehormatan dari masing-masing desa.',
    questCompleted: 'Selesai!',
    rewardXp: 'XP',
    rewardCoins: 'Koin',
    destinationGabugan: 'Misi Desa Wisata Gabugan',
    destinationPengilon: 'Misi Pengilon Edupark',

    profileTitle: 'PROFIL PETUALANG',
    profileSubtitle: 'Kartu tanda pengenal penjelajah Ruang Desa dan pencapaian petualanganmu.',
    editNickname: 'Ubah Nama Panggilan',
    saveProfile: 'Simpan Perubahan',
    changeAvatar: 'Ganti Avatar',
    statsTitle: 'Statistik Petualang',
    statTotalXp: 'Total Pengalaman (XP)',
    statLevel: 'Tingkat Petualang',
    statCoins: 'Koleksi Koin Desa',
    statCompletedQuests: 'Misi Diselesaikan',
    statPhotosUploaded: 'Foto Dikontribusikan',
    statReviewsWritten: 'Ulasan Ditulis',
    earnedBadgesTitle: 'Lencana Kehormatan yang Diraih',
  },

  fr: {
    studioIntro: 'Des Potes-en-ciel Presents',
    gameTitle: 'RUANG DESA',
    gameSubtitle: 'Two Destinations. One Adventure.',
    whatWillWeCallYou: 'What will we call you?',

    newGame: 'NOUVELLE PARTIE',
    continueGame: 'CONTINUER',
    options: 'PARAMÈTRES',
    languageSelect: 'LANGUE',
    noSavedGame: 'Aucune sauvegarde existante.',
    savedGameFound: 'Aventure sauvegardée trouvée !',

    optionsTitle: 'PARAMÈTRES DU JEU',
    soundEffects: 'Effets Sonores (8-Bit)',
    musicAtmosphere: 'Ambiance & Mélodie',
    languageOption: 'Choix de la Langue',
    resetSaveData: 'Réinitialiser la Sauvegarde',
    resetConfirm: 'Voulez-vous vraiment effacer votre profil et votre progression ?',
    close: 'Fermer',

    enterNicknamePlaceholder: 'Entrez votre pseudo...',
    nicknameTooShort: 'Le pseudo doit comporter au moins 2 caractères.',
    nicknameTooLong: 'Le pseudo ne peut dépasser 14 caractères.',
    nicknameRequired: 'Veuillez renseigner un pseudo.',
    chooseAvatar: "CHOISISSEZ VOTRE AVATAR D'AVENTURIER",
    customOutfitColor: 'Couleur de Tenue',
    letsGo: "LET'S GO!",
    prevAvatar: 'Précédent',
    nextAvatar: 'Suivant',

    welcomeDialogue: 'Bienvenue dans ton aventure !',
    welcomeSubtitle: 'Explorez Ruang Desa : deux destinations réelles, des récits locaux et une odyssée en pixel-art vous attendent !',
    enterHubButton: "Entrer dans l'Aventure",

    levelPrefix: 'Niv.',
    coinsLabel: 'Pièces',
    tabWorlds: 'CARTE DU VILLAGE',
    tabMiniGames: 'MINI-JEUX',
    tabJournal: 'JOURNAL PHOTO',
    tabCommunity: 'COMMUNAUTÉ',
    tabQuests: 'LIVRE DE QUÊTES',
    tabProfile: 'PROFIL',
    backToTitle: 'Menu Principal',
    toggleAudio: 'Audio',

    selectDestination: 'CHOISIR UNE DESTINATION',
    world01Title: 'Village Touristique de Gabugan',
    world01Subtitle: 'Culture, Agrotourisme & Vie Rurale',
    world01Location: 'Turi, Sleman, D.I. Yogyakarta',
    world02Title: 'Pengilon Edupark',
    world02Subtitle: 'Nature, Éducation & Détente',
    world02Location: 'Bulu, Temanggung, Java Central',
    activeWorld: 'Monde Actif',
    enterWorldBtn: 'Explorer la Carte',
    exploreMode: 'Mode Exploration',
    buildMode: 'Mode Construction',
    rotateTool: 'Pivoter',
    deleteTool: 'Démolir',
    moveTool: 'Déplacer',
    placeTool: 'Placer',
    timeMorning: 'Matin Ensoleillé',
    timeSunset: 'Crépuscule Doré',
    timeNight: 'Nuit Paisible',
    resetVillage: 'Réorganiser le Village',
    resetVillageConfirm: 'Rétablir le plan initial du village ?',

    miniGamesTitle: 'ARCADE DE MINI-JEUX RURAUX',
    miniGamesSubtitle: 'Participez à des activités ludiques pour récolter des Pièces du Village et faire grandir votre expérience !',
    playGame: 'Jouer Maintenant',
    backToArcade: "Retour à l'Arcade",
    rewardEarned: 'Récompense Obtenue !',
    alreadyRewarded: 'Défi accompli ! Vous avez déjà réclamé la récompense initiale.',

    memoryGameTitle: 'Mémoire des Merveilles Rurales',
    memoryGameDesc: 'Retournez les cartes et associez les icônes traditionnelles, les fruits salak, les tentes et la nature.',
    memoryMoves: 'Coups',
    memoryPairsLeft: 'Paires Restantes',
    memoryWin: 'Bravo ! Toutes les Cartes sont Révélées',
    memoryWinDesc: 'Votre mémoire est remarquable ! Vous connaissez les deux destinations sur le bout des doigts.',
    playAgain: 'Rejouer',

    gardenGameTitle: 'Jardinage & Récolte',
    gardenGameDesc: 'Semez du salak pondoh, du riz de montagne ou des fleurs fraîches. Arrosez et récoltez vos produits !',
    chooseCrop: 'Choisir une semence :',
    seedSalak: 'Salak Pondoh de Turi',
    seedPadi: 'Riz Bio de Pente',
    seedBunga: 'Chrysanthèmes de Montagne',
    seedSayur: 'Chou & Légumes Frais',
    gardenPlant: 'Semer',
    gardenWater: 'Arroser',
    gardenWait: 'Pousse en cours...',
    gardenHarvest: 'Récolter les Produits !',
    harvestSuccess: 'Récolte généreuse et réussie !',

    explorerGameTitle: "L'Œil de l'Explorateur",
    explorerGameDesc: 'Observez la fresque bucolique et retrouvez les 5 éléments cachés dans le paysage.',
    itemsToFind: 'Objets à Retrouver :',
    itemsFoundCount: 'Trouvés',
    useHint: 'Indice',
    explorerWin: 'Tous les Objets ont été Trouvés !',
    explorerWinDesc: 'Votre regard attentif a su déceler toutes les subtilités du village.',

    quizGameTitle: 'Quiz Découverte des Villages',
    quizGameDesc: 'Testez vos connaissances sur la culture de Gabugan et les reliefs de Pengilon Edupark.',
    quizQuestionPrefix: 'Question',
    quizScore: 'Score Final',
    quizCorrect: 'Bonne Réponse ! +10 Pts',
    quizIncorrect: 'Ce n’est pas tout à fait cela !',
    quizComplete: 'Quiz Terminé !',
    quizCompleteDesc: 'Vos connaissances sur le patrimoine indonésien sont désormais bien étoffées.',

    journalTitle: 'JOURNAL PHOTO DE VOYAGE',
    journalSubtitle: 'Immortalisez vos lieux favoris, partagez vos photos et enrichissez la carte avec vos propres découvertes !',
    btnContributePhoto: '+ Ajouter un Point Photo',
    formContributeTitle: "Formulaire d'Ajout d'un Lieu",
    fieldDestination: 'Destination :',
    fieldName: 'Nom du Lieu / Attraction :',
    fieldCategory: 'Catégorie Touristique :',
    fieldDescription: 'Récit de votre expérience :',
    fieldCaption: 'Légende de la Photo :',
    fieldDate: 'Date de Visite (Facultatif) :',
    fieldPhoto: 'Téléverser une Photo :',
    photoUploadPlaceholder: 'Format JPEG, PNG, WebP (max 4Mo)',
    photoUploadHelp: 'La photo est conservée localement sur votre appareil pour ce prototype interactif.',
    btnSubmitContribution: 'Enregistrer dans le Journal & Placer sur la Carte (+20 XP)',
    submissionSuccess: 'Photo enregistrée avec succès et repérée sur la carte !',
    localDraftNotice: 'Statut : Brouillon Local (En attente de vérification publique).',
    myContributionsTitle: 'Vos Photographies & Lieux Contribués',
    noContributionsYet: 'Aucune photo téléversée pour l’instant. Soyez le premier à illustrer le village !',
    deleteContribution: 'Supprimer le Brouillon',

    communityTitle: 'AVIS & RETOURS DES VOYAGEURS',
    communitySubtitle: 'Consultez les anecdotes locales et déposez votre propre regard sur chaque site visité.',
    reviewTitle: 'Rédiger un Avis & Commentaire',
    writeReview: 'Écrire un Avis',
    ratingLabel: 'Note en Étoiles :',
    commentLabel: 'Votre Commentaire :',
    submitReview: 'Publier l’Avis (+10 XP)',
    reviewPlaceholder: 'Partagez ce qui vous a le plus émerveillé lors de cette étape...',
    noReviewsYet: 'Aucun avis pour l’instant. Soyez le premier à partager votre expérience !',
    helpfulBtn: 'Utile',
    reviewSavedToast: 'Votre avis a été enregistré ! Merci pour votre précieuse contribution.',

    questsTitle: 'CARNET DE QUÊTES & SAVOIR-FAIRE',
    questsSubtitle: 'Accomplissez les missions d’exploration pour débloquer les insignes honorifiques des deux villages.',
    questCompleted: 'Accomplie !',
    rewardXp: 'XP',
    rewardCoins: 'Pièces',
    destinationGabugan: 'Quêtes de Gabugan',
    destinationPengilon: 'Quêtes de Pengilon Edupark',

    profileTitle: 'PROFIL DE L’AVENTURIER',
    profileSubtitle: 'Votre carte d’identité de voyageur Ruang Desa et le récapitulatif de vos exploits.',
    editNickname: 'Modifier le Pseudo',
    saveProfile: 'Sauvegarder',
    changeAvatar: 'Changer d’Avatar',
    statsTitle: 'Statistiques de Jeu',
    statTotalXp: 'Expérience Totale (XP)',
    statLevel: 'Niveau d’Aventurier',
    statCoins: 'Pièces du Village',
    statCompletedQuests: 'Quêtes Complétées',
    statPhotosUploaded: 'Photos Ajoutées',
    statReviewsWritten: 'Avis Publiés',
    earnedBadgesTitle: 'Insignes Honorifiques Obtenus',
  },
};
