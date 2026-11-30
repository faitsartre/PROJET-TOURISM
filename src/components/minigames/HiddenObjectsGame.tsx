import React, { useState } from 'react';
import { Language } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { Search, Sparkles, Check, RotateCcw, Lightbulb, Trophy } from 'lucide-react';

interface HiddenObjectsGameProps {
  language: Language;
  onRewardXp: (amount: number, activityId: string) => void;
  isRewardClaimed: boolean;
  onBack: () => void;
}

interface TargetObject {
  id: string;
  name: { id: string; fr: string };
  hint: { id: string; fr: string };
  found: boolean;
  xPercent: number; // Position on SVG canvas (0..100)
  yPercent: number; // Position on SVG canvas (0..100)
}

const INITIAL_TARGETS: TargetObject[] = [
  {
    id: 'target_salak',
    name: { id: 'Buah Salak Rimbun', fr: 'Fruit de Salak' },
    hint: { id: 'Tersembunyi di rumpun daun berduri dekat pematang kebun kiri.', fr: 'Caché parmi les épines du verger à gauche.' },
    found: false,
    xPercent: 18,
    yPercent: 62,
  },
  {
    id: 'target_caping',
    name: { id: 'Topi Caping Bambu', fr: 'Chapeau Caping' },
    hint: { id: 'Tergantung di pagar bambu dekat gazebo peristirahatan.', fr: 'Accroché à la barrière près du belvédère.' },
    found: false,
    xPercent: 46,
    yPercent: 44,
  },
  {
    id: 'target_tenda',
    name: { id: 'Tenda Glamping Mini', fr: 'Petite Tente Glamping' },
    hint: { id: 'Berada di lereng perbukitan hijau menghadap lembah.', fr: 'Située sur le versant verdoyant face à la vallée.' },
    found: false,
    xPercent: 78,
    yPercent: 32,
  },
  {
    id: 'target_kopi',
    name: { id: 'Cangkir Kopi Panas', fr: 'Tasse de Café Chaud' },
    hint: { id: 'Diletakkan di meja kayu teras pawon warga.', fr: 'Posée sur la table en bois de la terrasse.' },
    found: false,
    xPercent: 32,
    yPercent: 74,
  },
  {
    id: 'target_burung',
    name: { id: 'Burung Pipit Sawah', fr: 'Moineau des Rizières' },
    hint: { id: 'Hinggap di dahan pohon peneduh atas.', fr: 'Perché sur une branche d’arbre ombragé.' },
    found: false,
    xPercent: 62,
    yPercent: 18,
  },
];

export const HiddenObjectsGame: React.FC<HiddenObjectsGameProps> = ({
  language,
  onRewardXp,
  isRewardClaimed,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [targets, setTargets] = useState<TargetObject[]>(INITIAL_TARGETS);
  const [activeHintId, setActiveHintId] = useState<string | null>(null);
  const [isWon, setIsWon] = useState(false);

  const foundCount = targets.filter((t) => t.found).length;

  const handleSpotClick = (id: string) => {
    const target = targets.find((t) => t.id === id);
    if (!target || target.found) return;

    sfx.playMatchSuccess();
    const updated = targets.map((t) => (t.id === id ? { ...t, found: true } : t));
    setTargets(updated);
    setActiveHintId(null);

    const newFound = updated.filter((t) => t.found).length;
    if (newFound === targets.length) {
      setIsWon(true);
      sfx.playQuestComplete();
      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
      onRewardXp(25, 'minigame_explorer');
    }
  };

  const handleUseHint = () => {
    const unFound = targets.find((t) => !t.found);
    if (unFound) {
      setActiveHintId(unFound.id);
      sfx.playClick();
    }
  };

  const handleResetGame = () => {
    sfx.playClick();
    setTargets(INITIAL_TARGETS.map((t) => ({ ...t, found: false })));
    setIsWon(false);
    setActiveHintId(null);
  };

  const activeHintTarget = targets.find((t) => t.id === activeHintId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFF1C9] border-3 border-[#253D2C] shadow-[0_4px_0_0_#253D2C]">
        <div>
          <h3 className="font-pixel text-base font-bold text-[#185B38]">
            {t.explorerGameTitle}
          </h3>
          <p className="text-xs text-[#253D2C] font-mono mt-0.5 font-medium">
            {t.explorerGameDesc}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-[#FFF9E6] border-2 border-[#253D2C] text-xs font-mono shadow-[0_2px_0_0_#253D2C]">
            <span className="text-[#253D2C] font-bold">{t.itemsFoundCount}: </span>
            <span className="text-[#185B38] font-bold font-pixel">
              {foundCount} / {targets.length}
            </span>
          </div>

          <button
            onClick={handleUseHint}
            disabled={isWon || !targets.some((t) => !t.found)}
            className="px-3.5 py-1.5 rounded-xl bg-[#FFD34F] hover:bg-[#FFE07D] border-2 border-[#253D2C] text-[#78350F] text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all disabled:opacity-40"
          >
            <Lightbulb size={15} />
            <span>{t.useHint}</span>
          </button>
        </div>
      </div>

      {/* Hint Alert if Active */}
      {activeHintTarget && (
        <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-[#FFD34F] text-xs font-mono text-[#78350F] flex items-center justify-between shadow-[0_2px_0_0_#253D2C]">
          <div className="flex items-center gap-2">
            <Lightbulb size={18} className="text-[#D96546] shrink-0" />
            <span>
              Petunjuk untuk <strong>{activeHintTarget.name[language]}</strong>:{' '}
              {activeHintTarget.hint[language]}
            </span>
          </div>
          <button
            onClick={() => setActiveHintId(null)}
            className="text-[#78350F] hover:text-[#D96546] font-bold ml-2 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Interactive Illustrated Vibrant Sunlit Diorama Scene */}
      <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] rounded-3xl border-4 border-[#253D2C] bg-[#78D5F0] overflow-hidden shadow-[0_8px_0_0_#253D2C] select-none">
        {/* SVG Rural Landscape Background */}
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full object-cover"
          style={{ shapeRendering: 'crispEdges' }}
        >
          {/* Sunny Sky Gradient: Soft Sky Blue to Sunny Pale Cream */}
          <rect width="800" height="240" fill="#78D5F0" />
          <rect y="160" width="800" height="80" fill="#BAE6FD" opacity="0.6" />

          {/* Golden Sun & Fluffy Cloud */}
          <circle cx="120" cy="65" r="32" fill="#FFD34F" stroke="#253D2C" strokeWidth="2" />
          <ellipse cx="680" cy="60" rx="45" ry="16" fill="#FFFFFF" opacity="0.9" />
          <ellipse cx="660" cy="50" rx="25" ry="16" fill="#FFFFFF" opacity="0.9" />

          {/* Mount Sumbing in distance (Turquoise water blue) */}
          <polygon points="400,240 560,70 720,240" fill="#39B9D0" stroke="#253D2C" strokeWidth="1.5" />
          <polygon points="545,95 560,70 575,95" fill="#FFFFFF" />

          {/* Rolling Highland Hills in Leaf & Spring Green */}
          <polygon points="0,240 240,140 540,240" fill="#319447" stroke="#253D2C" strokeWidth="1" />
          <polygon points="200,260 500,160 800,260" fill="#55C83F" stroke="#253D2C" strokeWidth="1" />

          {/* Terraced Rice Fields in Fresh Grass Green & Warm Earth */}
          <polygon points="0,320 300,240 600,320 0,400" fill="#75D94B" stroke="#253D2C" strokeWidth="1" />
          <polygon points="0,360 400,280 800,360 0,450" fill="#55C83F" stroke="#253D2C" strokeWidth="1" />

          {/* Terracotta Village Houses & Pendopo */}
          <polygon points="200,280 270,235 340,280" fill="#D96546" stroke="#253D2C" strokeWidth="1.5" />
          <rect x="220" y="280" width="100" height="50" fill="#FFF1C9" stroke="#253D2C" strokeWidth="1.5" />
          <rect x="260" y="295" width="20" height="35" fill="#98613C" stroke="#253D2C" strokeWidth="1" />

          {/* Wooden Fences */}
          <line x1="320" y1="340" x2="480" y2="340" stroke="#98613C" strokeWidth="4" />
          <line x1="350" y1="330" x2="350" y2="355" stroke="#98613C" strokeWidth="3" />
          <line x1="410" y1="330" x2="410" y2="355" stroke="#98613C" strokeWidth="3" />
          <line x1="470" y1="330" x2="470" y2="355" stroke="#98613C" strokeWidth="3" />

          {/* Large Shady Tree on Right in layered greens */}
          <rect x="620" y="160" width="30" height="180" fill="#98613C" stroke="#253D2C" strokeWidth="1.5" />
          <circle cx="635" cy="150" r="75" fill="#185B38" stroke="#253D2C" strokeWidth="1" />
          <circle cx="600" cy="130" r="55" fill="#319447" />
          <circle cx="670" cy="130" r="55" fill="#55C83F" />
          {/* Red fruits in tree */}
          <circle cx="585" cy="135" r="5" fill="#D96546" />
          <circle cx="645" cy="115" r="5" fill="#D96546" />
          <circle cx="690" cy="145" r="5" fill="#D96546" />

          {/* Clear River Strip with bright foam */}
          <path d="M 0 420 Q 300 370 500 450" stroke="#39B9D0" strokeWidth="32" fill="none" />
          <path d="M 0 416 Q 300 366 500 446" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.8" />
        </svg>

        {/* Interactive Hotspots for Hidden Objects */}
        {targets.map((tgt) => (
          <button
            key={tgt.id}
            onClick={() => handleSpotClick(tgt.id)}
            style={{
              left: `${tgt.xPercent}%`,
              top: `${tgt.yPercent}%`,
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full transition-all cursor-pointer ${
              tgt.found
                ? 'scale-105 pointer-events-none'
                : 'hover:scale-125 focus:scale-125'
            } ${activeHintId === tgt.id ? 'ring-4 ring-[#FFD34F] animate-ping' : ''}`}
            title={tgt.found ? `${tgt.name[language]} (Ditemukan)` : 'Klik untuk periksa'}
          >
            {/* Object Graphic */}
            <div className="relative">
              {tgt.id === 'target_salak' && (
                <div className="w-9 h-9 rounded-2xl bg-[#98613C] border-2 border-[#253D2C] flex items-center justify-center text-sm shadow-[0_2px_0_0_#253D2C]">
                  🥥
                </div>
              )}
              {tgt.id === 'target_caping' && (
                <div className="w-9 h-9 rounded-2xl bg-[#FFD34F] border-2 border-[#253D2C] flex items-center justify-center text-sm shadow-[0_2px_0_0_#253D2C]">
                  👒
                </div>
              )}
              {tgt.id === 'target_tenda' && (
                <div className="w-9 h-9 rounded-2xl bg-[#FFF1C9] border-2 border-[#253D2C] flex items-center justify-center text-sm shadow-[0_2px_0_0_#253D2C]">
                  ⛺
                </div>
              )}
              {tgt.id === 'target_kopi' && (
                <div className="w-9 h-9 rounded-2xl bg-[#D96546] border-2 border-[#253D2C] flex items-center justify-center text-sm shadow-[0_2px_0_0_#253D2C]">
                  ☕
                </div>
              )}
              {tgt.id === 'target_burung' && (
                <div className="w-9 h-9 rounded-2xl bg-[#78D5F0] border-2 border-[#253D2C] flex items-center justify-center text-sm shadow-[0_2px_0_0_#253D2C]">
                  🐦
                </div>
              )}

              {/* Checkmark when Found */}
              {tgt.found && (
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#55C83F] border border-[#253D2C] text-[#185B38] flex items-center justify-center shadow">
                  <Check size={10} strokeWidth={3} />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Target Checklist in Warm Cream Panel */}
      <div className="bg-[#FFF1C9] border-3 border-[#253D2C] rounded-2xl p-4 shadow-[0_4px_0_0_#253D2C]">
        <h4 className="font-pixel text-xs text-[#185B38] font-bold uppercase tracking-wide mb-3">
          {t.itemsToFind}
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {targets.map((tgt) => (
            <div
              key={tgt.id}
              className={`p-2.5 rounded-xl border-2 text-xs font-mono flex items-center gap-2 transition-all ${
                tgt.found
                  ? 'bg-[#55C83F] border-[#253D2C] text-[#185B38] font-bold shadow-[0_2px_0_0_#253D2C]'
                  : 'bg-[#FFF9E6] border-[#253D2C]/40 text-[#253D2C]'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                  tgt.found ? 'bg-[#185B38] text-white' : 'border border-[#253D2C]/60'
                }`}
              >
                {tgt.found && <Check size={10} strokeWidth={3} />}
              </div>
              <span className="truncate">{tgt.name[language]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Victory Celebration */}
      {isWon && (
        <div className="p-6 rounded-3xl bg-[#FFF1C9] border-4 border-[#253D2C] shadow-[0_8px_0_0_#253D2C] text-center space-y-4 animate-in fade-in zoom-in-95 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#FFD34F] text-[#78350F] mx-auto flex items-center justify-center border-3 border-[#253D2C] shadow-[0_3px_0_0_#253D2C]">
            <Trophy size={28} />
          </div>

          <div>
            <h4 className="font-pixel text-lg font-bold text-[#185B38]">
              {t.explorerWin}
            </h4>
            <p className="text-xs text-[#253D2C] font-mono mt-1 font-medium">
              {t.explorerWinDesc}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#55C83F]/25 border-2 border-[#185B38] text-[#185B38] text-xs font-mono font-bold">
            <Sparkles size={15} className="text-[#D96546]" />
            <span>+25 XP & +20 Koin Desa</span>
          </div>

          <div>
            <button
              onClick={handleResetGame}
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
