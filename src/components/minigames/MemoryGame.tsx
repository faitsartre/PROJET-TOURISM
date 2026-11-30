import React, { useState, useEffect } from 'react';
import { Language } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { RotateCcw, Trophy, Sparkles, Clock, Check } from 'lucide-react';

interface MemoryGameProps {
  language: Language;
  onRewardXp: (amount: number, activityId: string) => void;
  isRewardClaimed: boolean;
  onBack: () => void;
}

interface CardItem {
  id: number;
  pairKey: string;
  name: { id: string; fr: string };
  iconSvg: React.ReactNode;
  isFlipped: boolean;
  isMatched: boolean;
}

const CARDS_DATA = [
  {
    key: 'joglo',
    name: { id: 'Pendopo Joglo', fr: 'Pavillon Joglo' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <polygon points="16,3 29,13 3,13" fill="#ea580c" />
        <rect x="7" y="13" width="18" height="12" fill="#78350f" />
        <rect x="13" y="17" width="6" height="8" fill="#fde047" />
      </svg>
    ),
  },
  {
    key: 'salak',
    name: { id: 'Salak Pondoh', fr: 'Fruit Salak' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="18" r="10" fill="#78350f" stroke="#451a03" strokeWidth="1" />
        <circle cx="16" cy="18" r="8" fill="#a16207" />
        <polygon points="16,6 14,12 18,12" fill="#15803d" />
      </svg>
    ),
  },
  {
    key: 'sawah',
    name: { id: 'Sawah Terasering', fr: 'Rizière en Terrasses' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <polygon points="4,24 16,14 28,24 16,30" fill="#16a34a" />
        <polygon points="8,16 16,9 24,16 16,21" fill="#22c55e" />
        <polygon points="12,9 16,5 20,9 16,12" fill="#4ade80" />
      </svg>
    ),
  },
  {
    key: 'gamelan',
    name: { id: 'Gong Gamelan', fr: 'Gong Gamelan' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12" fill="#d97706" stroke="#92400e" strokeWidth="2" />
        <circle cx="16" cy="16" r="8" fill="#f59e0b" />
        <circle cx="16" cy="16" r="3.5" fill="#451a03" />
      </svg>
    ),
  },
  {
    key: 'glamping',
    name: { id: 'Tenda Glamping', fr: 'Tente Glamping' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <polygon points="16,5 28,25 4,25" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
        <polygon points="16,5 22,25 10,25" fill="#e2e8f0" />
        <rect x="14" y="19" width="4" height="6" fill="#f59e0b" />
      </svg>
    ),
  },
  {
    key: 'sumbing',
    name: { id: 'Gunung Sumbing', fr: 'Mont Sumbing' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <polygon points="16,4 29,26 3,26" fill="#0284c7" />
        <polygon points="16,4 20,11 12,11" fill="#f8fafc" />
        <polygon points="23,15 31,26 15,26" fill="#0369a1" />
      </svg>
    ),
  },
  {
    key: 'kopi',
    name: { id: 'Kopi Temanggung', fr: 'Café de Montagne' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <rect x="8" y="12" width="14" height="12" rx="3" fill="#ea580c" />
        <path d="M 22 15 Q 27 18 22 21" stroke="#ea580c" strokeWidth="2" fill="none" />
        <path d="M 12 9 Q 14 6 13 4" stroke="#fed7aa" strokeWidth="1.5" fill="none" />
        <path d="M 17 9 Q 19 6 18 4" stroke="#fed7aa" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    key: 'caping',
    name: { id: 'Caping Bambu', fr: 'Chapeau Caping' },
    render: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <polygon points="16,4 29,22 3,22" fill="#ca8a04" stroke="#a16207" strokeWidth="1" />
        <polygon points="16,7 26,22 6,22" fill="#eab308" />
        <line x1="16" y1="7" x2="16" y2="22" stroke="#854d0e" strokeWidth="1" />
      </svg>
    ),
  },
];

export const MemoryGame: React.FC<MemoryGameProps> = ({
  language,
  onRewardXp,
  isRewardClaimed,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);

  // Initialize and shuffle 16 cards (8 pairs)
  const initGame = () => {
    const deck: CardItem[] = [];
    let idCounter = 0;
    CARDS_DATA.forEach((card) => {
      // Add pair 1
      deck.push({
        id: idCounter++,
        pairKey: card.key,
        name: card.name,
        iconSvg: card.render,
        isFlipped: false,
        isMatched: false,
      });
      // Add pair 2
      deck.push({
        id: idCounter++,
        pairKey: card.key,
        name: card.name,
        iconSvg: card.render,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Fisher-Yates shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
    setMatchedPairs(0);
    setIsWon(false);
    setTimerSeconds(0);
    setIsActive(true);
  };

  useEffect(() => {
    initGame();
  }, []);

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && !isWon) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, isWon]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2) return;
    if (cards[index].isFlipped || cards[index].isMatched) return;

    sfx.playCardFlip();
    const updated = [...cards];
    updated[index].isFlipped = true;
    setCards(updated);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = newFlipped;
      if (updated[firstIdx].pairKey === updated[secondIdx].pairKey) {
        // MATCH!
        setTimeout(() => {
          sfx.playMatchSuccess();
          const matchUpdated = [...cards];
          matchUpdated[firstIdx].isMatched = true;
          matchUpdated[secondIdx].isMatched = true;
          setCards(matchUpdated);
          setFlippedIndices([]);
          const nextMatchedCount = matchedPairs + 1;
          setMatchedPairs(nextMatchedCount);

          if (nextMatchedCount === 8) {
            setIsWon(true);
            setIsActive(false);
            sfx.playQuestComplete();
            try {
              confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
            } catch {
              // ignore
            }
            onRewardXp(20, 'minigame_memory');
          }
        }, 500);
      } else {
        // NO MATCH -> Flip back
        setTimeout(() => {
          const revertUpdated = [...cards];
          revertUpdated[firstIdx].isFlipped = false;
          revertUpdated[secondIdx].isFlipped = false;
          setCards(revertUpdated);
          setFlippedIndices([]);
        }, 900);
      }
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  return (
    <div className="space-y-6">
      {/* Mini-Game Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFF1C9] border-3 border-[#253D2C] shadow-[0_4px_0_0_#253D2C]">
        <div>
          <h3 className="font-pixel text-base font-bold text-[#185B38]">
            {t.memoryGameTitle}
          </h3>
          <p className="text-xs text-[#253D2C] font-mono mt-0.5 font-medium">
            {t.memoryGameDesc}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-xl bg-[#FFF9E6] border-2 border-[#253D2C] flex items-center gap-2 shadow-[0_2px_0_0_#253D2C]">
            <Clock size={15} className="text-[#185B38]" />
            <span className="text-[#253D2C] font-bold">{formatTime(timerSeconds)}</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
            <span className="text-[#253D2C] font-bold">{t.memoryMoves}: </span>
            <span className="text-[#D96546] font-bold font-pixel">{moves}</span>
          </div>

          <button
            onClick={() => {
              sfx.playClick();
              initGame();
            }}
            title={t.playAgain}
            className="p-2 rounded-xl bg-[#FFD34F] hover:bg-[#FFE07D] border-2 border-[#253D2C] text-[#78350F] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* 4x4 Grid Cards with Terracotta Backs and Warm Cream Fronts */}
      <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
        {cards.map((card, idx) => {
          const isRevealed = card.isFlipped || card.isMatched;
          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(idx)}
              className={`aspect-square rounded-2xl border-3 flex flex-col items-center justify-center p-2 transition-all duration-200 cursor-pointer select-none ${
                card.isMatched
                  ? 'bg-[#55C83F] border-[#253D2C] shadow-[0_2px_0_0_#253D2C] scale-98'
                  : isRevealed
                  ? 'bg-[#FFF9E6] border-[#253D2C] shadow-[0_4px_0_0_#253D2C] scale-102'
                  : 'bg-[#98613C] hover:bg-[#D96546] border-[#253D2C] shadow-[0_4px_0_0_#253D2C] hover:-translate-y-0.5'
              }`}
            >
              {isRevealed ? (
                <div className="flex flex-col items-center text-center space-y-1 animate-in zoom-in-75 duration-150">
                  <div className="shrink-0">{card.iconSvg}</div>
                  <span className="text-[10px] font-mono font-bold text-[#185B38] line-clamp-1">
                    {card.name[language]}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-[#FFD34F]">
                  <span className="font-pixel text-2xl font-bold drop-shadow">✦</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Victory Celebration Panel */}
      {isWon && (
        <div className="p-6 rounded-3xl bg-[#FFF1C9] border-4 border-[#253D2C] shadow-[0_8px_0_0_#253D2C] text-center space-y-4 animate-in fade-in zoom-in-95 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#FFD34F] text-[#78350F] mx-auto flex items-center justify-center border-3 border-[#253D2C] shadow-[0_3px_0_0_#253D2C]">
            <Trophy size={28} />
          </div>

          <div>
            <h4 className="font-pixel text-lg font-bold text-[#185B38]">
              {t.memoryWin}
            </h4>
            <p className="text-xs text-[#253D2C] font-mono mt-1 font-medium">
              {t.memoryWinDesc} (Selesai dalam {moves} langkah & waktu {formatTime(timerSeconds)})
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#55C83F]/25 border-2 border-[#185B38] text-[#185B38] text-xs font-mono font-bold">
            <Sparkles size={15} className="text-[#D96546]" />
            <span>+20 XP & +15 Koin Desa</span>
          </div>

          <div>
            <button
              onClick={() => {
                sfx.playClick();
                initGame();
              }}
              className="px-6 py-3 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider cursor-pointer shadow-[0_3px_0_0_#253D2C] transition-all"
            >
              {t.playAgain}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
