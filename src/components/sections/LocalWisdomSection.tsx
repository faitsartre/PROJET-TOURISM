import React, { useState } from 'react';
import { FUN_FACTS_DATA, FunFactItem } from '../../data/funFactsData';
import { DestinationId } from '../../types/village';
import { Language } from '../../types/game';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  Dices, 
  Compass, 
  MapPin, 
  CheckCircle2, 
  ChevronRight, 
  BookOpen, 
  Award,
  ExternalLink,
  RotateCcw
} from 'lucide-react';

interface LocalWisdomSectionProps {
  language?: Language;
  currentDestinationId?: DestinationId;
  onSelectDestination?: (destId: DestinationId) => void;
  onAwardXp?: (amount: number, activityId: string) => void;
  rewardedActivities?: Record<string, boolean>;
  onJumpToAttraction?: (attractionId: string) => void;
}

/**
 * Pixel-art category icons with shapeRendering crispEdges
 */
const PixelFactIcon: React.FC<{ icon: FunFactItem['iconName'] }> = ({ icon }) => {
  switch (icon) {
    case 'salak':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <polygon points="12,3 15,8 18,14 16,21 8,21 6,14 9,8" fill="#78350f" />
          <polygon points="12,5 14,9 16,14 15,19 9,19 8,14 10,9" fill="#92400e" />
          <rect x="11" y="9" width="2" height="2" fill="#ca8a04" />
          <rect x="13" y="12" width="2" height="2" fill="#d97706" />
          <rect x="9" y="13" width="2" height="2" fill="#ca8a04" />
          <rect x="11" y="1" width="2" height="3" fill="#15803d" />
        </svg>
      );
    case 'joglo':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <polygon points="12,2 17,9 7,9" fill="#92400e" />
          <polygon points="12,3 16,8 8,8" fill="#b45309" />
          <polygon points="7,9 17,9 22,14 2,14" fill="#78350f" />
          <rect x="5" y="14" width="2" height="7" fill="#451a03" />
          <rect x="17" y="14" width="2" height="7" fill="#451a03" />
          <rect x="9" y="14" width="2" height="7" fill="#ca8a04" />
          <rect x="13" y="14" width="2" height="7" fill="#ca8a04" />
          <rect x="3" y="20" width="18" height="2" fill="#1e293b" />
        </svg>
      );
    case 'volcano':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <polygon points="12,4 22,21 2,21" fill="#0284c7" />
          <polygon points="12,4 16,10 8,10" fill="#f8fafc" />
          <polygon points="12,7 18,17 6,17" fill="#0369a1" />
          <circle cx="12" cy="3" r="1.5" fill="#fef08a" />
          <circle cx="15" cy="2" r="1" fill="#fef08a" opacity="0.8" />
        </svg>
      );
    case 'irrigation':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <rect x="2" y="3" width="20" height="4" fill="#15803d" />
          <rect x="2" y="9" width="20" height="4" fill="#0284c7" />
          <rect x="2" y="15" width="20" height="4" fill="#166534" />
          <rect x="7" y="5" width="2" height="8" fill="#38bdf8" />
          <rect x="15" y="5" width="2" height="8" fill="#38bdf8" />
          <rect x="8" y="11" width="3" height="1.5" fill="#fef08a" />
        </svg>
      );
    case 'glamping':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <polygon points="12,3 21,19 3,19" fill="#0284c7" />
          <polygon points="12,3 15,19 9,19" fill="#f8fafc" />
          <polygon points="12,8 14,19 10,19" fill="#0369a1" />
          <rect x="2" y="19" width="20" height="3" fill="#78350f" />
          <circle cx="12" cy="1" r="1.2" fill="#fbbf24" />
        </svg>
      );
    case 'gamelan':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <circle cx="12" cy="12" r="9" fill="#b45309" />
          <circle cx="12" cy="12" r="7" fill="#d97706" />
          <circle cx="12" cy="12" r="4.5" fill="#fef08a" />
          <circle cx="12" cy="12" r="2" fill="#78350f" />
          <rect x="10" y="1" width="4" height="2" fill="#451a03" />
        </svg>
      );
    case 'pool':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <rect x="2" y="4" width="20" height="16" fill="#38bdf8" rx="2" />
          <rect x="4" y="6" width="16" height="12" fill="#0284c7" rx="1" />
          <rect x="7" y="9" width="6" height="2" fill="#bae6fd" />
          <rect x="11" y="13" width="6" height="2" fill="#bae6fd" />
          <rect x="18" y="4" width="2" height="6" fill="#f8fafc" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" className="pixel-art" style={{ shapeRendering: 'crispEdges' }}>
          <rect x="11" y="12" width="2" height="9" fill="#15803d" />
          <ellipse cx="9" cy="11" rx="4" ry="3" fill="#22c55e" />
          <ellipse cx="15" cy="11" rx="4" ry="3" fill="#22c55e" />
          <ellipse cx="12" cy="6" rx="4" ry="4" fill="#4ade80" />
          <circle cx="12" cy="6" r="1.5" fill="#fef08a" />
        </svg>
      );
  }
};

export const LocalWisdomSection: React.FC<LocalWisdomSectionProps> = ({
  language = 'id',
  currentDestinationId,
  onSelectDestination,
  onAwardXp,
  rewardedActivities = {},
  onJumpToAttraction,
}) => {
  const isFr = language === 'fr';

  // Filter state: 'all' | 'gabugan' | 'pengilon' | 'nusantara'
  const [filter, setFilter] = useState<'all' | 'gabugan' | 'pengilon' | 'nusantara'>('all');

  // Set of unlocked/revealed fact IDs in current session
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('ruangdesa_unlocked_facts');
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    // Default: first 2 facts already open to invite curiosity
    return {
      fact_gabugan_salak: true,
      fact_pengilon_sumbing: true,
    };
  });

  // Track highlighted card for the random dice generator
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  // Sync unlocked facts to storage
  const markUnlocked = (factId: string) => {
    setUnlockedIds((prev) => {
      const updated = { ...prev, [factId]: true };
      try {
        localStorage.setItem('ruangdesa_unlocked_facts', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  // Toggle card revelation
  const handleToggleFact = (item: FunFactItem) => {
    sfx.playCardFlip();
    const isCurrentlyUnlocked = !!unlockedIds[item.id];

    if (!isCurrentlyUnlocked) {
      markUnlocked(item.id);
      // Award XP the first time this fact is revealed
      if (onAwardXp) {
        onAwardXp(item.xpReward, `fact_${item.id}`);
      }
    } else {
      // Toggle close
      setUnlockedIds((prev) => {
        const copy = { ...prev };
        delete copy[item.id];
        try {
          localStorage.setItem('ruangdesa_unlocked_facts', JSON.stringify(copy));
        } catch {}
        return copy;
      });
    }
  };

  // Dice roll: pick a random fact, highlight it and scroll to it
  const handleRandomFact = () => {
    sfx.playSuccess();
    const randomIndex = Math.floor(Math.random() * FUN_FACTS_DATA.length);
    const chosen = FUN_FACTS_DATA[randomIndex];

    markUnlocked(chosen.id);
    if (onAwardXp) {
      onAwardXp(chosen.xpReward, `fact_${chosen.id}`);
    }

    setHighlightedId(chosen.id);

    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {}

    const el = document.getElementById(`fact-${chosen.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    setTimeout(() => {
      setHighlightedId(null);
    }, 3000);
  };

  // Filter items
  const filteredFacts = FUN_FACTS_DATA.filter((item) => {
    if (filter === 'gabugan') return item.destinationId === 'gabugan';
    if (filter === 'pengilon') return item.destinationId === 'pengilon';
    if (filter === 'nusantara') return !item.destinationId;
    return true;
  });

  const totalFactsCount = FUN_FACTS_DATA.length;
  const unlockedCount = Object.keys(unlockedIds).length;
  const progressPercent = Math.min(100, Math.round((unlockedCount / totalFactsCount) * 100));

  return (
    <section id="budaya-edukasi" className="py-12 md:py-16 bg-[#FFF9E6] text-[#253D2C] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-10 shadow-[0_8px_0_0_#253D2C] relative overflow-hidden">
      {/* Background subtle sprout pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 16px 16px, #55c83f 2px, transparent 2.5px), radial-gradient(circle at 38px 40px, #ffd34f 1.5px, transparent 2px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#55C83F]/25 border-2 border-[#253D2C] text-[#185B38] font-pixel text-xs tracking-wider uppercase mb-3 shadow-[0_2px_0_0_#253D2C]">
              <Sparkles size={14} className="text-[#319447] animate-pulse" />
              <span>{isFr ? 'FAITS INSOLITES & SAGESSE RURALE' : 'FAKTA UNIK & KEARIFAN DESA'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#185B38] tracking-tight leading-tight">
              {isFr ? 'Secrets et Sagesses de Nos Deux Terroirs' : 'Rahasia Tersembunyi & Pengetahuan Dua Desa'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#253D2C] leading-relaxed font-medium">
              {isFr
                ? 'Découvrez les curiosités agricoles de Gabugan, les reliefs volcaniques de Pengilon, et le génie écologique séculaire de l’Indonésie rurale. Chaque fait révélé rapporte +10 XP !'
                : 'Jelajahi keunikan agrowisata Gabugan di lereng Merapi, pesona vulkanik Pengilon di lereng Sumbing, serta filosofi hidup selaras dengan alam. Buka setiap rahasia untuk klaim +10 XP!'}
            </p>
          </div>

          {/* Random Fact Generator Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={handleRandomFact}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD34F] hover:bg-[#FFE07D] text-[#78350F] font-bold font-pixel text-xs tracking-wider border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Dices size={16} />
              <span>{isFr ? 'TIRER UN FAIT AU SORT' : 'ACAK FAKTA UNIK'}</span>
            </button>
          </div>
        </div>

        {/* Discovery Progress Bar & Badges in Warm Cream Panel */}
        <div className="bg-[#FFF1C9] border-3 border-[#253D2C] rounded-2xl p-4 sm:p-5 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_4px_0_0_#253D2C]">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-11 h-11 rounded-xl bg-[#55C83F]/30 border-2 border-[#253D2C] flex items-center justify-center text-[#185B38] shrink-0 shadow-[0_2px_0_0_#253D2C]">
              <BookOpen size={20} />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-[#78350F]">
                {isFr ? 'Progression de Découverte' : 'Progres Penjelajahan Fakta'}
              </div>
              <div className="text-sm font-bold text-[#253D2C] flex items-center gap-2">
                <span>{unlockedCount} / {totalFactsCount} {isFr ? 'Faits Révélés' : 'Fakta Terbuka'}</span>
                <span className="text-xs font-pixel text-[#185B38] font-bold">
                  (+{unlockedCount * 10} XP)
                </span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex items-center gap-3">
            <div className="flex-1 bg-[#E9E0B4] rounded-full h-3.5 p-0.5 border-2 border-[#253D2C] overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#75D94B] to-[#FFD34F] h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-mono text-xs font-bold text-[#185B38] min-w-[3rem] text-right">
              {progressPercent}%
            </span>
          </div>

          {unlockedCount >= 6 && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFD34F] border-2 border-[#253D2C] text-[#78350F] text-xs font-pixel font-bold shadow-[0_2px_0_0_#253D2C]">
              <Award size={15} />
              <span>{isFr ? 'Titre: Chercheur Rural' : 'Gelar: Peneliti Budaya'}</span>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 scrollbar-none">
          <button
            onClick={() => {
              sfx.playSelect();
              setFilter('all');
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-pixel tracking-wider whitespace-nowrap transition-all cursor-pointer border-2 border-[#253D2C] ${
              filter === 'all'
                ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_2px_0_0_#253D2C]'
                : 'bg-[#FFF1C9] text-[#253D2C] hover:bg-[#FFFFFF]'
            }`}
          >
            🌟 {isFr ? 'Tous les Faits' : 'Semua Fakta'} ({totalFactsCount})
          </button>
          <button
            onClick={() => {
              sfx.playSelect();
              setFilter('gabugan');
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-pixel tracking-wider whitespace-nowrap transition-all cursor-pointer border-2 border-[#253D2C] ${
              filter === 'gabugan'
                ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_2px_0_0_#253D2C]'
                : 'bg-[#FFF1C9] text-[#253D2C] hover:bg-[#FFFFFF]'
            }`}
          >
            🍃 Desa Wisata Gabugan
          </button>
          <button
            onClick={() => {
              sfx.playSelect();
              setFilter('pengilon');
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-pixel tracking-wider whitespace-nowrap transition-all cursor-pointer border-2 border-[#253D2C] ${
              filter === 'pengilon'
                ? 'bg-[#78D5F0] text-[#0C4A6E] font-bold shadow-[0_2px_0_0_#253D2C]'
                : 'bg-[#FFF1C9] text-[#253D2C] hover:bg-[#FFFFFF]'
            }`}
          >
            ⛰️ Pengilon Edupark
          </button>
          <button
            onClick={() => {
              sfx.playSelect();
              setFilter('nusantara');
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-pixel tracking-wider whitespace-nowrap transition-all cursor-pointer border-2 border-[#253D2C] ${
              filter === 'nusantara'
                ? 'bg-[#FFD34F] text-[#78350F] font-bold shadow-[0_2px_0_0_#253D2C]'
                : 'bg-[#FFF1C9] text-[#253D2C] hover:bg-[#FFFFFF]'
            }`}
          >
            🏛️ {isFr ? 'Sagesse de Java' : 'Kearifan Nusantara'}
          </button>
        </div>

        {/* Fact Cards Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFacts.map((fact) => {
            const isUnlocked = !!unlockedIds[fact.id];
            const isHighlighted = highlightedId === fact.id;
            const isRewarded = !!rewardedActivities[`fact_${fact.id}`];

            const categoryLabel = isFr ? fact.categoryLabelFr : fact.categoryLabelId;
            const question = isFr ? fact.questionFr : fact.questionId;
            const title = isFr ? fact.titleFr : fact.titleId;
            const explanation = isFr ? fact.explanationFr : fact.explanationId;
            const trivia = isFr ? fact.triviaFr : fact.triviaId;
            const location = isFr ? fact.locationFr : fact.locationId;

            return (
              <div
                id={`fact-${fact.id}`}
                key={fact.id}
                className={`rounded-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between border-3 border-[#253D2C] ${
                  isHighlighted
                    ? 'ring-4 ring-[#FFD34F] bg-[#FFFFFF] shadow-[0_6px_0_0_#253D2C] scale-[1.02]'
                    : isUnlocked
                    ? 'bg-[#FFF1C9] shadow-[0_4px_0_0_#253D2C]'
                    : 'bg-[#FFF9E6] hover:bg-[#FFF1C9] shadow-[0_3px_0_0_#253D2C]'
                }`}
              >
                {/* Card Top: Header & Badges */}
                <div className="p-5 sm:p-6 pb-3">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#FFFDF5] border-2 border-[#253D2C] flex items-center justify-center p-2 shadow-inner">
                        <PixelFactIcon icon={fact.iconName} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#185B38] font-bold block">
                          {categoryLabel}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-[#78350F] mt-0.5 font-medium">
                          <MapPin size={12} className="text-[#319447]" />
                          <span className="truncate max-w-[200px]">{location}</span>
                        </div>
                      </div>
                    </div>

                    {/* XP Tag */}
                    <div
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-pixel border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] ${
                        isRewarded || isUnlocked
                          ? 'bg-[#55C83F] text-[#185B38] font-bold'
                          : 'bg-[#FFD34F] text-[#78350F] font-bold animate-pulse'
                      }`}
                    >
                      {isRewarded ? (
                        <>
                          <CheckCircle2 size={12} />
                          <span>+10 XP</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={12} />
                          <span>+10 XP</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Question / Hook */}
                  <h3 className="text-base sm:text-lg font-bold text-[#185B38] leading-snug mt-2">
                    {question}
                  </h3>
                </div>

                {/* Card Middle: Revealed Content (Collapsible / Accordion style) */}
                {isUnlocked ? (
                  <div className="px-5 sm:px-6 pt-2 pb-5 space-y-4 border-t-2 border-[#253D2C]/20 bg-[#FFFDF5]/60">
                    {/* Deep dive explanation */}
                    <div className="pt-2">
                      <div className="text-xs font-bold text-[#185B38] font-mono uppercase tracking-wider mb-1.5">
                        {title}
                      </div>
                      <p className="text-xs sm:text-sm text-[#253D2C] leading-relaxed font-medium">
                        {explanation}
                      </p>
                    </div>

                    {/* Fun Trivia Callout Box */}
                    <div className="bg-[#FFD34F]/35 border-2 border-[#253D2C] rounded-xl p-3 sm:p-3.5 flex items-start gap-2.5 shadow-sm">
                      <span className="text-base">💡</span>
                      <div className="text-xs text-[#78350F] leading-relaxed font-medium">
                        <strong className="text-[#253D2C] font-bold">
                          {isFr ? 'Le Saviez-Vous ? ' : 'Tahukah Anda? '}
                        </strong>
                        {trivia}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                      {fact.destinationId && (
                        <button
                          onClick={() => {
                            sfx.playClick();
                            if (onSelectDestination && fact.destinationId) {
                              onSelectDestination(fact.destinationId);
                            }
                            const el = document.getElementById('peta-desa');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] border-2 border-[#253D2C] text-[#185B38] text-xs font-pixel font-bold tracking-wider transition-colors shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 cursor-pointer"
                        >
                          <Compass size={13} />
                          <span>
                            {isFr ? 'Explorer sur la Carte' : 'Kunjungi di Peta'}
                          </span>
                        </button>
                      )}

                      <button
                        onClick={() => handleToggleFact(fact)}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#78350F] hover:text-[#253D2C] transition-colors cursor-pointer ml-auto"
                      >
                        <RotateCcw size={12} />
                        <span>{isFr ? 'Refermer' : 'Tutup'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="px-5 sm:px-6 py-4 border-t-2 border-[#253D2C]/20 bg-[#FFFDF5]/30 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#78350F] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#FFD34F] animate-ping" />
                      <span>{isFr ? 'Fait secret non révélé' : 'Rahasia belum terbuka'}</span>
                    </span>

                    <button
                      onClick={() => handleToggleFact(fact)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] font-pixel text-xs font-bold border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
                    >
                      <span>{isFr ? 'Révéler' : 'Buka Rahasia'}</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
