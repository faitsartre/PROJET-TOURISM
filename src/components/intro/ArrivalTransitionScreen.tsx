import React from 'react';
import { Language, PlayerProfile } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { AvatarSprite } from '../character/AvatarSprite';
import { sfx } from '../../utils/sfx';
import { Sparkles, ArrowRight, MapPin, Compass } from 'lucide-react';

interface ArrivalTransitionScreenProps {
  playerProfile: PlayerProfile;
  language: Language;
  onEnterHub: () => void;
}

export const ArrivalTransitionScreen: React.FC<ArrivalTransitionScreenProps> = ({
  playerProfile,
  language,
  onEnterHub,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="fixed inset-0 z-50 bg-[#064e3b] text-white flex flex-col justify-between overflow-hidden select-none p-6">
      {/* Background rural landscape diorama */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#064e3b] to-[#022c22]" />

        {/* Morning / Sunrise glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

        {/* Isometric path strip */}
        <div className="absolute bottom-28 left-0 right-0 flex justify-center opacity-85">
          <svg viewBox="0 0 800 240" className="w-full max-w-4xl h-auto" style={{ shapeRendering: 'crispEdges' }}>
            {/* Stepped green grass terrace */}
            <polygon points="100,160 400,20 700,160 400,240" fill="#047857" />
            <polygon points="120,160 400,35 680,160 400,230" fill="#059669" />
            {/* Winding stone path */}
            <polygon points="340,140 400,110 460,140 400,180" fill="#fef08a" opacity="0.8" />
          </svg>
        </div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between max-w-4xl mx-auto w-full">
        <div className="flex items-center gap-2 text-amber-300 font-pixel text-xs">
          <Compass size={16} />
          <span>RUANG DESA · KEDATANGAN</span>
        </div>
      </header>

      {/* Center Arrival Dialogue Card */}
      <main className="relative z-10 max-w-lg mx-auto w-full my-auto space-y-6 text-center">
        {/* Animated Avatar Walking into Village */}
        <div className="relative inline-flex flex-col items-center">
          <div className="p-4 rounded-3xl bg-slate-900/90 border-4 border-amber-400 shadow-2xl backdrop-blur">
            <AvatarSprite
              avatarId={playerProfile.avatarId}
              customOutfitColor={playerProfile.outfitColor}
              size="xl"
              isAnimated={true}
            />
          </div>

          <div className="mt-3 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-xs font-pixel text-amber-300 shadow">
            {playerProfile.nickname}
          </div>
        </div>

        {/* Dialogue Balloon */}
        <div className="bg-slate-900/95 border-4 border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs font-pixel text-emerald-400 uppercase">
            <Sparkles size={14} className="text-amber-400" />
            <span>PANDUAN DESA</span>
          </div>

          <h2 className="font-pixel text-lg sm:text-xl md:text-2xl font-black text-amber-300 leading-snug">
            "{t.welcomeDialogue}"
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
            {t.welcomeSubtitle}
          </p>

          <div className="pt-4">
            <button
              onClick={() => {
                sfx.playLevelUp();
                onEnterHub();
              }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 hover:from-emerald-500 hover:to-amber-400 text-slate-950 font-pixel text-xs sm:text-sm font-black tracking-widest uppercase shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
            >
              <span>{t.enterHubButton}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 text-center text-xs text-slate-400 font-mono">
        Tekan tombol untuk menjelajahi peta, mini-games, jurnal foto, dan buku misi.
      </footer>
    </div>
  );
};
