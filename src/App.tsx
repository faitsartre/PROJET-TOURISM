import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Language, 
  ScreenState, 
  HubTab, 
  PlayerProfile, 
  UserPhotoContribution, 
  AttractionReview 
} from './types/game';
import { 
  MapTile, 
  AttractionInfo, 
  Quest, 
  DestinationId 
} from './types/village';
import { 
  ALL_ATTRACTIONS, 
  GABUGAN_QUESTS, 
  PENGILON_QUESTS, 
  generateGabuganTiles, 
  generatePengilonTiles,
  DESTINATIONS_META
} from './data/destinationsData';
import { TRANSLATIONS } from './i18n/translations';
import { sfx } from './utils/sfx';
import confetti from 'canvas-confetti';

// RPG Intro & Title Screens
import { StudioIntroScreen } from './components/intro/StudioIntroScreen';
import { GameTitleScreen } from './components/intro/GameTitleScreen';
import { CharacterCreationScreen } from './components/intro/CharacterCreationScreen';
import { ArrivalTransitionScreen } from './components/intro/ArrivalTransitionScreen';

// RPG Game Hub & Navigation
import { GameHud } from './components/hub/GameHud';
import { WorldSelectSection } from './components/sections/WorldSelectSection';
import { VillageMapSection } from './components/sections/VillageMapSection';
import { MiniGamesArcade } from './components/minigames/MiniGamesArcade';
import { PhotoJournalSection } from './components/journal/PhotoJournalSection';
import { TravelJournalSection } from './components/journal/TravelJournalSection';
import { CommunityReviewsSection } from './components/community/CommunityReviewsSection';
import { PlayerProfileSection } from './components/profile/PlayerProfileSection';

// Village Tourism Sections (Explore Worlds)
import { AttractionsBento } from './components/sections/AttractionsBento';
import { VillageStoriesSection } from './components/sections/VillageStoriesSection';
import { PackagesSection } from './components/sections/PackagesSection';
import { LocalWisdomSection } from './components/sections/LocalWisdomSection';
import { VisitorGuideSection } from './components/sections/VisitorGuideSection';
import { Footer } from './components/sections/Footer';

// Modals
import { AttractionDetailModal } from './components/map/AttractionDetailModal';
import { QuestModal } from './components/map/QuestModal';
import { Settings, X, RotateCcw } from 'lucide-react';

export default function App() {
  // 1. Language State ('id' or 'fr', default 'id')
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ruangdesa_language');
      if (saved === 'id' || saved === 'fr') return saved;
    }
    return 'id';
  });

  const t = TRANSLATIONS[language];

  // 2. Full-Screen Intro Screen State ('intro' -> 'title' -> 'character_creation' -> 'arrival' -> 'hub')
  const [screenState, setScreenState] = useState<ScreenState>('intro');

  // 3. Game Hub Active Navigation Tab ('worlds' | 'minigames' | 'journal' | 'community' | 'quests' | 'profile')
  const [activeTab, setActiveTab] = useState<HubTab>('worlds');

  // 4. Saved Player Profile (nickname, avatar, outfitColor)
  const [playerProfile, setPlayerProfile] = useState<PlayerProfile | null>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_player_profile');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.nickname) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return null;
  });

  // 5. Active Destination World ('gabugan' or 'pengilon')
  const [currentDestinationId, setCurrentDestinationId] = useState<DestinationId>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ruangdesa_destination_active');
      if (saved === 'gabugan' || saved === 'pengilon') return saved;
    }
    return 'gabugan';
  });

  // 6. Persistent Map Tiles for Gabugan & Pengilon
  const [gabuganTiles, setGabuganTiles] = useState<MapTile[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_gabugan_tiles_12x8');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length === 96) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return generateGabuganTiles();
  });

  const [pengilonTiles, setPengilonTiles] = useState<MapTile[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_pengilon_tiles_12x8');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length === 96) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return generatePengilonTiles();
  });

  // 7. Persistent Quests for Gabugan & Pengilon
  const [gabuganQuests, setGabuganQuests] = useState<Quest[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_gabugan_quests_v2');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return GABUGAN_QUESTS;
  });

  const [pengilonQuests, setPengilonQuests] = useState<Quest[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_pengilon_quests_v2');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return PENGILON_QUESTS;
  });

  // 8. Persistent Attractions Dictionary (official + user contributed)
  const [attractions, setAttractions] = useState<Record<string, AttractionInfo>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_attractions_v4');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') return parsed;
        }
      } catch {
        // ignore
      }
    }
    return ALL_ATTRACTIONS;
  });

  // 9. Persistent User Photo Contributions
  const [photoContributions, setPhotoContributions] = useState<UserPhotoContribution[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_photo_contributions_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return [];
  });

  // 10. Persistent Reviews & Comments
  const [reviews, setReviews] = useState<AttractionReview[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_reviews_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return [
      {
        id: 'sample_rev_1',
        attractionId: 'gabugan_salak',
        rating: 5,
        reviewText: 'Pohon salaknya rimbun dan buahnya manis renyah sekali! Belajar langsung dari petani lokal.',
        commentText: 'Kenakan sepatu tertutup karena pekarangan kebun salak banyak duri kering.',
        contributorNickname: 'Pak Dhe',
        contributorAvatar: 'avatar_1',
        createdAt: '2026-10-08T09:00:00Z',
        helpfulCount: 4,
      },
      {
        id: 'sample_rev_2',
        attractionId: 'pengilon_glamping',
        rating: 5,
        reviewText: 'Udara perbukitan Temanggung sejuk luar biasa. Pagi hari buka tenda langsung lihat Gunung Sumbing!',
        commentText: 'Bawa jaket hangat untuk malam hari.',
        contributorNickname: 'Lestari',
        contributorAvatar: 'avatar_3',
        createdAt: '2026-10-09T14:30:00Z',
        helpfulCount: 6,
      },
    ];
  });

  // 11. Persistent Rewarded Activities (Prevents XP Farming)
  const [rewardedActivities, setRewardedActivities] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_rewarded_activities_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') return parsed;
        }
      } catch {
        // ignore
      }
    }
    return {};
  });

  // 12. Persistent XP & Leveling
  const [xp, setXp] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_user_xp_v3');
        if (saved) {
          const num = parseInt(saved, 10);
          if (!isNaN(num)) return num;
        }
      } catch {
        // ignore
      }
    }
    return 35;
  });

  // 13. Persistent Coins
  const [coins, setCoins] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_user_coins_v3');
        if (saved) {
          const num = parseInt(saved, 10);
          if (!isNaN(num)) return num;
        }
      } catch {
        // ignore
      }
    }
    return 30;
  });

  // 14. Persistent Favorites
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_favorites_v3');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return ['gabugan_salak', 'pengilon_glamping'];
  });

  // 15. Sound State
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ruangdesa_sfx_muted');
      if (saved !== null) return saved === 'true';
    }
    return true;
  });

  const [isOptionsModalOpen, setIsOptionsModalOpen] = useState(false);
  const [selectedAttractionModal, setSelectedAttractionModal] = useState<AttractionInfo | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_language', language);
    } catch {}
  }, [language]);

  useEffect(() => {
    if (playerProfile) {
      try {
        localStorage.setItem('ruangdesa_player_profile', JSON.stringify(playerProfile));
      } catch {}
    }
  }, [playerProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_destination_active', currentDestinationId);
    } catch {}
  }, [currentDestinationId]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_gabugan_tiles_12x8', JSON.stringify(gabuganTiles));
    } catch {}
  }, [gabuganTiles]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_pengilon_tiles_12x8', JSON.stringify(pengilonTiles));
    } catch {}
  }, [pengilonTiles]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_gabugan_quests_v2', JSON.stringify(gabuganQuests));
    } catch {}
  }, [gabuganQuests]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_pengilon_quests_v2', JSON.stringify(pengilonQuests));
    } catch {}
  }, [pengilonQuests]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_attractions_v4', JSON.stringify(attractions));
    } catch {}
  }, [attractions]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_photo_contributions_v1', JSON.stringify(photoContributions));
    } catch {}
  }, [photoContributions]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_reviews_v1', JSON.stringify(reviews));
    } catch {}
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_rewarded_activities_v1', JSON.stringify(rewardedActivities));
    } catch {}
  }, [rewardedActivities]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_user_xp_v3', String(xp));
    } catch {}
  }, [xp]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_user_coins_v3', String(coins));
    } catch {}
  }, [coins]);

  useEffect(() => {
    try {
      localStorage.setItem('ruangdesa_favorites_v3', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const handleToggleMute = () => {
    const updated = sfx.toggleMute();
    setIsMuted(updated);
  };

  // Level computation logic
  const getLevelInfo = useCallback((currentXp: number) => {
    if (currentXp < 100) {
      return { level: 1, title: language === 'id' ? 'Pengelana Baru' : 'Novice du Village', nextLevelXp: 100 };
    } else if (currentXp < 250) {
      return { level: 2, title: language === 'id' ? 'Penikmat Alam' : 'Ami de la Nature', nextLevelXp: 250 };
    } else if (currentXp < 450) {
      return { level: 3, title: language === 'id' ? 'Sahabat Warga' : 'Compagnon Rural', nextLevelXp: 450 };
    } else if (currentXp < 700) {
      return { level: 4, title: language === 'id' ? 'Duta RuangDesa' : 'Ambassadeur du Village', nextLevelXp: 700 };
    } else {
      return { level: 5, title: language === 'id' ? 'Sesepuh Kehormatan' : 'Vénérable Honoraire', nextLevelXp: 1000 };
    }
  }, [language]);

  const currentLevelInfo = getLevelInfo(xp);

  // Central Non-Farmable XP Reward Function
  const awardXp = (amount: number, activityId?: string, coinsReward = 0) => {
    if (activityId) {
      if (rewardedActivities[activityId]) {
        // Already claimed, avoid repeated farming
        return;
      }
      setRewardedActivities((prev) => ({ ...prev, [activityId]: true }));
    }

    setXp((prev) => {
      const updated = prev + amount;
      const prevLevel = getLevelInfo(prev).level;
      const newLevel = getLevelInfo(updated).level;

      if (newLevel > prevLevel) {
        sfx.playLevelUp();
        try {
          confetti({
            particleCount: 75,
            spread: 80,
            origin: { y: 0.6 },
          });
        } catch {}
      }
      return updated;
    });

    if (coinsReward > 0) {
      setCoins((c) => c + coinsReward);
    }
  };

  // Active Map Tiles & Quests for Current Destination
  const activeTiles = currentDestinationId === 'gabugan' ? gabuganTiles : pengilonTiles;
  const setActiveTiles: React.Dispatch<React.SetStateAction<MapTile[]>> = (updater) => {
    if (currentDestinationId === 'gabugan') {
      setGabuganTiles(updater);
    } else {
      setPengilonTiles(updater);
    }
  };

  const activeQuests = currentDestinationId === 'gabugan' ? gabuganQuests : pengilonQuests;
  const setActiveQuests: React.Dispatch<React.SetStateAction<Quest[]>> = (updater) => {
    if (currentDestinationId === 'gabugan') {
      setGabuganQuests(updater);
    } else {
      setPengilonQuests(updater);
    }
  };

  // Progress metrics
  const gabuganCompletedCount = gabuganQuests.filter((q) => q.completed).length;
  const gabuganProgress = Math.round((gabuganCompletedCount / gabuganQuests.length) * 100);
  const gabuganBadgeEarned = gabuganCompletedCount >= 3;

  const pengilonCompletedCount = pengilonQuests.filter((q) => q.completed).length;
  const pengilonProgress = Math.round((pengilonCompletedCount / pengilonQuests.length) * 100);
  const pengilonBadgeEarned = pengilonCompletedCount >= 3;

  // Village Happiness
  const villageHappiness = useMemo(() => {
    const placedBuildings = activeTiles.filter((t) => t.object).length;
    const completedQuests = activeQuests.filter((q) => q.completed).length;
    return Math.min(100, Math.max(50, 45 + placedBuildings * 3 + completedQuests * 6));
  }, [activeTiles, activeQuests]);

  // Photo Contribution Handler
  const handleAddContribution = (newContrib: UserPhotoContribution) => {
    setPhotoContributions((prev) => [newContrib, ...prev]);

    // Also register into attractions dictionary so it gets detail modal & review ability
    const newAttractionInfo: AttractionInfo = {
      id: newContrib.id,
      destinationId: newContrib.destinationId,
      destinationName:
        newContrib.destinationId === 'gabugan'
          ? 'Desa Wisata Gabugan'
          : 'Pengilon Edupark',
      region:
        newContrib.destinationId === 'gabugan'
          ? 'Turi, Sleman, D.I. Yogyakarta'
          : 'Bulu, Temanggung, Jawa Tengah',
      name: newContrib.placeName,
      categoryName: newContrib.category,
      badge: 'Kontribusi Warga',
      tagline: newContrib.caption,
      description: newContrib.description,
      culturalNote: `Didokumentasikan oleh ${newContrib.contributorNickname} pada ${newContrib.visitDate}.`,
      experienceType: 'Dokumentasi & Rekomendasi Wisatawan',
      activities: ['Melihat spot foto autentik', 'Membaca ulasan komunitas'],
      suggestedDuration: '30 Menit',
      localProduct: 'Foto kenangan',
      ticketPrice: 'Gratis kunjungan',
      openingHours: 'Sepanjang hari',
      facilities: ['Spot Foto Terbuka'],
      tips: 'Abadikan momen terbaik saat cahaya pagi atau senja.',
      officialSourceUrl:
        newContrib.destinationId === 'gabugan'
          ? 'https://www.desawisatagabugan.com/en'
          : 'https://smartvillage.temanggungkab.go.id/frontend/wisata_read/188',
      verificationStatus: 'needs_confirmation',
      imageTheme: 'rumah',
    };

    setAttractions((prev) => ({
      ...prev,
      [newContrib.id]: newAttractionInfo,
    }));

    // Place marker on destination tiles if coordinate given
    if (newContrib.tileCoord) {
      const { x, y } = newContrib.tileCoord;
      const targetSetter = newContrib.destinationId === 'gabugan' ? setGabuganTiles : setPengilonTiles;
      targetSetter((prevTiles) =>
        prevTiles.map((t) => {
          if (t.x === x && t.y === y && !t.object) {
            return {
              ...t,
              object: {
                id: `obj_${newContrib.id}`,
                type: 'dekorasi_jalan',
                name: newContrib.placeName,
                category: 'fasilitas',
                attractionId: newContrib.id,
              },
            };
          }
          return t;
        })
      );
    }

    // Award +20 XP
    awardXp(20, `contrib_${newContrib.id}`, 15);
  };

  const handleDeleteContribution = (id: string) => {
    setPhotoContributions((prev) => prev.filter((c) => c.id !== id));
  };

  // Review Submissions
  const handleAddReview = (newReview: AttractionReview) => {
    setReviews((prev) => [newReview, ...prev]);
    // Award +10 XP for review
    awardXp(10, `review_${newReview.id}`, 5);
  };

  const handleLikeReview = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  // Reset Everything Cleanly
  const handleResetAllData = () => {
    localStorage.clear();
    setPlayerProfile(null);
    setXp(35);
    setCoins(30);
    setGabuganTiles(generateGabuganTiles());
    setPengilonTiles(generatePengilonTiles());
    setGabuganQuests(GABUGAN_QUESTS);
    setPengilonQuests(PENGILON_QUESTS);
    setAttractions(ALL_ATTRACTIONS);
    setPhotoContributions([]);
    setFavorites(['gabugan_salak', 'pengilon_glamping']);
    setRewardedActivities({});
    setScreenState('title');
  };

  const handleResetCurrentWorld = () => {
    if (currentDestinationId === 'gabugan') {
      const defaultTiles = generateGabuganTiles();
      setGabuganTiles(defaultTiles);
      localStorage.removeItem('ruangdesa_gabugan_tiles_12x8');
    } else {
      const defaultTiles = generatePengilonTiles();
      setPengilonTiles(defaultTiles);
      localStorage.removeItem('ruangdesa_pengilon_tiles_12x8');
    }
  };

  // Badges collection
  const badgesList = [
    {
      id: 'badge_newcomer',
      title: language === 'id' ? 'Pengelana Pemula' : 'Jeune Aventurier',
      desc: language === 'id' ? 'Memulai petualangan di Ruang Desa.' : 'A débuté l’aventure dans Ruang Desa.',
      icon: '🌱',
      earned: true,
    },
    {
      id: 'badge_gabugan',
      title: language === 'id' ? 'Sahabat Gabugan' : 'Ami de Gabugan',
      desc: language === 'id' ? 'Menyelesaikan misi budaya di Turi, Sleman.' : 'A accompli les quêtes culturelles de Gabugan.',
      icon: '🥥',
      earned: gabuganBadgeEarned,
    },
    {
      id: 'badge_pengilon',
      title: language === 'id' ? 'Penjelajah Pengilon' : 'Explorateur de Pengilon',
      desc: language === 'id' ? 'Menjelajahi lereng Gunung Sumbing di Bulu.' : 'A arpenté les reliefs de Pengilon Edupark.',
      icon: '⛰️',
      earned: pengilonBadgeEarned,
    },
    {
      id: 'badge_memory',
      title: language === 'id' ? 'Pakar Memori Desa' : 'Maître de la Mémoire',
      desc: language === 'id' ? 'Menyelesaikan game memori keindahan desa.' : 'A réussi le défi de cartes mémoires.',
      icon: '🎴',
      earned: !!rewardedActivities['minigame_memory'],
    },
    {
      id: 'badge_garden',
      title: language === 'id' ? 'Petani Teladan' : 'Jardinier Modèle',
      desc: language === 'id' ? 'Menanam dan memanen hasil bumi pedesaan.' : 'A semé et récolté les produits du terroir.',
      icon: '🌾',
      earned: !!rewardedActivities['minigame_garden'],
    },
    {
      id: 'badge_photographer',
      title: language === 'id' ? 'Fotografer Desa' : 'Photographe Rural',
      desc: language === 'id' ? 'Mengunggah dokumentasi foto di Jurnal Foto.' : 'A enrichi le journal avec ses propres photos.',
      icon: '📸',
      earned: photoContributions.length > 0,
    },
  ];

  // 1. SCREEN 01: STUDIO INTRO
  if (screenState === 'intro') {
    return (
      <StudioIntroScreen
        onFinish={() => setScreenState('title')}
        isMuted={isMuted}
      />
    );
  }

  // 2. SCREEN 02: GAME TITLE SCREEN
  if (screenState === 'title') {
    return (
      <GameTitleScreen
        onNewGame={() => setScreenState('character_creation')}
        onContinue={() => setScreenState('hub')}
        hasSavedProfile={!!playerProfile}
        savedNickname={playerProfile?.nickname}
        language={language}
        onLanguageChange={setLanguage}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onResetAllData={handleResetAllData}
      />
    );
  }

  // 3. SCREEN 03: CHARACTER CREATION
  if (screenState === 'character_creation') {
    return (
      <CharacterCreationScreen
        language={language}
        onConfirm={(newProfile) => {
          setPlayerProfile(newProfile);
          setScreenState('arrival');
        }}
        onBackToTitle={() => setScreenState('title')}
      />
    );
  }

  // 4. SCREEN 04: ARRIVAL SCENE
  if (screenState === 'arrival') {
    return (
      <ArrivalTransitionScreen
        playerProfile={playerProfile || {
          nickname: 'Petualang',
          avatarId: 'avatar_1',
          outfitColor: '#059669',
          createdAt: new Date().toISOString(),
          lastPlayedAt: new Date().toISOString(),
          badges: ['badge_newcomer'],
        }}
        language={language}
        onEnterHub={() => setScreenState('hub')}
      />
    );
  }

  // 5. MAIN RPG GAME HUB
  const safeProfile = playerProfile || {
    nickname: 'Petualang',
    avatarId: 'avatar_1',
    outfitColor: '#059669',
    createdAt: new Date().toISOString(),
    lastPlayedAt: new Date().toISOString(),
    badges: ['badge_newcomer'],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* RPG HUD Top Header */}
      <GameHud
        language={language}
        onLanguageChange={setLanguage}
        playerProfile={safeProfile}
        xp={xp}
        level={currentLevelInfo.level}
        levelTitle={currentLevelInfo.title}
        nextLevelXp={currentLevelInfo.nextLevelXp}
        coins={coins}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onReturnToTitle={() => {
          sfx.playClick();
          setScreenState('title');
        }}
        onOpenOptions={() => setIsOptionsModalOpen(true)}
      />

      {/* Main Game Hub Content based on Active Tab */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-6 py-6">
        {/* TAB 1: WORLDS (Gabugan & Pengilon Village Maps & Lore) */}
        {activeTab === 'worlds' && (
          <div className="space-y-12">
            {/* World Selection Destination Switcher Hub */}
            <WorldSelectSection
              currentDestinationId={currentDestinationId}
              onSelectDestination={(destId) => {
                setCurrentDestinationId(destId);
                const el = document.getElementById('peta-desa');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              gabuganProgress={gabuganProgress}
              pengilonProgress={pengilonProgress}
              gabuganBadgeEarned={gabuganBadgeEarned}
              pengilonBadgeEarned={pengilonBadgeEarned}
            />

            {/* Interactive Isometric Village Map World */}
            <VillageMapSection
              destinationId={currentDestinationId}
              onSwitchDestination={(destId) => setCurrentDestinationId(destId)}
              tiles={activeTiles}
              setTiles={setActiveTiles}
              attractions={attractions}
              quests={activeQuests}
              setQuests={setActiveQuests}
              xp={xp}
              addXp={(amt, reason) => awardXp(amt, reason)}
              level={currentLevelInfo.level}
              levelTitle={currentLevelInfo.title}
              nextLevelXp={currentLevelInfo.nextLevelXp}
              coins={coins}
              addCoins={(amt) => setCoins((c) => c + amt)}
              happiness={villageHappiness}
              favorites={favorites}
              onToggleFavorite={(id) => {
                setFavorites((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                );
              }}
              onRemoveFavorite={(id) => setFavorites((prev) => prev.filter((x) => x !== id))}
              onResetWorld={handleResetCurrentWorld}
              onViewPackages={() => {
                const el = document.getElementById('paket-kunjungan');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
              playerProfile={safeProfile}
            />

            {/* Attractions Bento Grid */}
            <AttractionsBento
              attractions={attractions}
              currentDestinationId={currentDestinationId}
              onSelectAttraction={(attr) => {
                if (attr.destinationId !== currentDestinationId) {
                  setCurrentDestinationId(attr.destinationId);
                }
                const el = document.getElementById('peta-desa');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Village Stories & Itineraries */}
            <VillageStoriesSection
              onScrollToPlan={() => {
                const el = document.getElementById('paket-kunjungan');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onSelectDestinationMap={(destId) => {
                setCurrentDestinationId(destId);
                const el = document.getElementById('peta-desa');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Tourism Packages */}
            <PackagesSection />

            {/* Interactive Fun Facts & Local Wisdom */}
            <LocalWisdomSection
              language={language}
              currentDestinationId={currentDestinationId}
              onSelectDestination={(destId) => setCurrentDestinationId(destId)}
              onAwardXp={(amt, actId) => awardXp(amt, actId, 5)}
              rewardedActivities={rewardedActivities}
            />

            {/* Practical Visitor Guide */}
            <VisitorGuideSection />
          </div>
        )}

        {/* TAB 2: MINI-GAMES ARCADE */}
        {activeTab === 'minigames' && (
          <MiniGamesArcade
            language={language}
            onRewardXp={(amt, actId) => awardXp(amt, actId, 15)}
            rewardedActivities={rewardedActivities}
          />
        )}

        {/* TAB 3: PHOTO JOURNAL & CONTRIBUTIONS */}
        {activeTab === 'journal' && (
          <div className="space-y-12">
            <PhotoJournalSection
              language={language}
              playerProfile={safeProfile}
              contributions={photoContributions}
              onAddContribution={handleAddContribution}
              onDeleteContribution={handleDeleteContribution}
              onSelectContributionAttraction={(contrib) => {
                const attr = attractions[contrib.id];
                if (attr) setSelectedAttractionModal(attr);
              }}
            />

            <TravelJournalSection
              language={language}
              playerProfile={safeProfile}
              attractions={attractions}
              favorites={favorites}
              contributions={photoContributions}
              quests={[...gabuganQuests, ...pengilonQuests]}
              onOpenAttraction={(attr) => setSelectedAttractionModal(attr)}
              onOpenContribution={(c) => {
                const attr = attractions[c.id];
                if (attr) setSelectedAttractionModal(attr);
              }}
              onOpenPhotoUploadTab={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {/* TAB 4: COMMUNITY & REVIEWS */}
        {activeTab === 'community' && (
          <CommunityReviewsSection
            language={language}
            playerProfile={safeProfile}
            attractions={attractions}
            reviews={reviews}
            onAddReview={handleAddReview}
            onLikeReview={handleLikeReview}
          />
        )}

        {/* TAB 5: QUESTS NOTEBOOK */}
        {activeTab === 'quests' && (
          <div className="py-6 space-y-8 max-w-4xl mx-auto">
            <div className="p-6 rounded-3xl bg-slate-900 border-2 border-slate-800 shadow-xl space-y-2">
              <h2 className="font-pixel text-xl sm:text-2xl font-black text-white tracking-wider">
                {t.questsTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-mono">
                {t.questsSubtitle}
              </p>
            </div>

            {/* Gabugan Quests List */}
            <div className="space-y-4">
              <h3 className="font-pixel text-sm font-bold text-emerald-400 uppercase tracking-wide">
                ✦ {t.destinationGabugan}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gabuganQuests.map((q) => (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border-2 flex flex-col justify-between space-y-3 ${
                      q.completed
                        ? 'bg-emerald-950/40 border-emerald-500'
                        : 'bg-slate-900 border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-amber-400 font-bold uppercase">{q.category}</span>
                        <span className="text-slate-400">
                          +{q.xpReward} XP · +{q.coinReward} Koin
                        </span>
                      </div>
                      <h4 className="font-pixel text-xs font-bold text-white mt-1">
                        {q.title}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        {q.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Petunjuk: {q.hint}</span>
                      <span className={q.completed ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                        {q.completed ? '✓ Selesai' : 'Belum Selesai'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pengilon Quests List */}
            <div className="space-y-4 pt-4">
              <h3 className="font-pixel text-sm font-bold text-sky-400 uppercase tracking-wide">
                ✦ {t.destinationPengilon}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pengilonQuests.map((q) => (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border-2 flex flex-col justify-between space-y-3 ${
                      q.completed
                        ? 'bg-sky-950/40 border-sky-500'
                        : 'bg-slate-900 border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-amber-400 font-bold uppercase">{q.category}</span>
                        <span className="text-slate-400">
                          +{q.xpReward} XP · +{q.coinReward} Koin
                        </span>
                      </div>
                      <h4 className="font-pixel text-xs font-bold text-white mt-1">
                        {q.title}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        {q.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Petunjuk: {q.hint}</span>
                      <span className={q.completed ? 'text-sky-400 font-bold' : 'text-slate-500'}>
                        {q.completed ? '✓ Selesai' : 'Belum Selesai'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PLAYER PROFILE */}
        {activeTab === 'profile' && (
          <PlayerProfileSection
            language={language}
            playerProfile={safeProfile}
            onUpdateProfile={(updated) => {
              setPlayerProfile((prev) => (prev ? { ...prev, ...updated } : prev));
            }}
            xp={xp}
            level={currentLevelInfo.level}
            levelTitle={currentLevelInfo.title}
            nextLevelXp={currentLevelInfo.nextLevelXp}
            coins={coins}
            completedQuestsCount={gabuganCompletedCount + pengilonCompletedCount}
            photoCount={photoContributions.length}
            reviewCount={reviews.filter((r) => r.contributorNickname === safeProfile.nickname).length}
            badges={badgesList}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onScrollToMap={() => {
          setActiveTab('worlds');
          const el = document.getElementById('peta-desa');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onScrollToPackages={() => {
          setActiveTab('worlds');
          const el = document.getElementById('paket-kunjungan');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Selected Attraction Detail Modal */}
      {selectedAttractionModal && (
        <AttractionDetailModal
          attraction={selectedAttractionModal}
          onClose={() => setSelectedAttractionModal(null)}
          isFavorite={favorites.includes(selectedAttractionModal.id)}
          onToggleFavorite={(id) => {
            setFavorites((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            );
          }}
          onVisit={(id) => {
            awardXp(15, `visited_${id}`, 10);
            setSelectedAttractionModal(null);
          }}
          hasVisited={false}
          onViewPackages={() => {
            setSelectedAttractionModal(null);
            setActiveTab('worlds');
            const el = document.getElementById('paket-kunjungan');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      )}

      {/* Options & Settings Modal */}
      {isOptionsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border-4 border-slate-700 rounded-3xl p-6 text-white space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Settings size={18} className="text-amber-400" />
                <h3 className="font-pixel text-sm font-bold text-amber-300">
                  {t.optionsTitle}
                </h3>
              </div>
              <button
                onClick={() => setIsOptionsModalOpen(false)}
                className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span>{t.soundEffects}</span>
                <button
                  onClick={handleToggleMute}
                  className={`px-3 py-1.5 rounded-lg font-pixel text-[10px] font-bold cursor-pointer transition-colors ${
                    !isMuted ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {!isMuted ? 'ON' : 'MUTED'}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span>{t.languageOption}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setLanguage('id');
                      sfx.playClick();
                    }}
                    className={`px-3 py-1.5 rounded-lg font-pixel text-[10px] font-bold cursor-pointer ${
                      language === 'id' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    ID
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('fr');
                      sfx.playClick();
                    }}
                    className={`px-3 py-1.5 rounded-lg font-pixel text-[10px] font-bold cursor-pointer ${
                      language === 'fr' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    FR
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    if (window.confirm(t.resetConfirm)) {
                      handleResetAllData();
                      setIsOptionsModalOpen(false);
                      sfx.playRemove();
                    }
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-800 text-rose-300 text-xs font-mono flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <RotateCcw size={14} />
                  <span>{t.resetSaveData}</span>
                </button>
              </div>
            </div>

            <button
              onClick={() => setIsOptionsModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-pixel text-xs text-slate-200 cursor-pointer"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
