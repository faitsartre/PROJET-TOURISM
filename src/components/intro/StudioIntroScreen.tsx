import React, { useEffect, useState } from 'react';
import { sfx } from '../../utils/sfx';

interface StudioIntroScreenProps {
  onFinish: () => void;
  isMuted: boolean;
}

/**
 * Pixel-art sprite for Monsieur Herman
 * - Neat slicked-back black hair
 * - Traditional Indonesian batik shirt
 * - Dignified, friendly teacher appearance
 */
const MonsieurHermanSprite: React.FC<{ isBlinking: boolean }> = ({ isBlinking }) => (
  <svg
    viewBox="0 0 32 44"
    width="80"
    height="110"
    className="pixel-art drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
    style={{ shapeRendering: 'crispEdges' }}
  >
    {/* Floor shadow */}
    <ellipse cx="16" cy="42" rx="10" ry="2" fill="#030712" opacity="0.6" />

    {/* Shoes / Pant legs */}
    <rect x="11" y="38" width="4" height="3" fill="#0f172a" />
    <rect x="17" y="38" width="4" height="3" fill="#0f172a" />
    <rect x="11" y="30" width="4" height="8" fill="#1e293b" />
    <rect x="17" y="30" width="4" height="8" fill="#1e293b" />

    {/* Batik Shirt Torso (Warm Ochre, Rich Sienna, Gold & Brown Parang Motif) */}
    <rect x="9" y="16" width="14" height="15" fill="#92400e" rx="1" />
    {/* Batik geometric patterns */}
    <rect x="11" y="17" width="2" height="2" fill="#d97706" />
    <rect x="15" y="17" width="2" height="2" fill="#fef08a" />
    <rect x="19" y="17" width="2" height="2" fill="#78350f" />
    <rect x="13" y="19" width="2" height="2" fill="#fef08a" />
    <rect x="17" y="19" width="2" height="2" fill="#b45309" />
    <rect x="10" y="21" width="2" height="2" fill="#fef3c7" />
    <rect x="14" y="21" width="2" height="2" fill="#78350f" />
    <rect x="18" y="21" width="2" height="2" fill="#fde047" />
    <rect x="12" y="23" width="2" height="2" fill="#b45309" />
    <rect x="16" y="23" width="2" height="2" fill="#fef08a" />
    <rect x="20" y="23" width="2" height="2" fill="#78350f" />
    <rect x="10" y="25" width="2" height="2" fill="#d97706" />
    <rect x="14" y="25" width="2" height="2" fill="#fef3c7" />
    <rect x="18" y="25" width="2" height="2" fill="#b45309" />
    <rect x="12" y="27" width="2" height="2" fill="#78350f" />
    <rect x="16" y="27" width="2" height="2" fill="#fef08a" />
    {/* Shirt center placket / buttons */}
    <line x1="16" y1="16" x2="16" y2="31" stroke="#451a03" strokeWidth="1" />
    <rect x="15.5" y="19" width="1" height="1" fill="#fef3c7" />
    <rect x="15.5" y="23" width="1" height="1" fill="#fef3c7" />
    <rect x="15.5" y="27" width="1" height="1" fill="#fef3c7" />

    {/* Sleeves & Hands */}
    <rect x="6" y="17" width="3" height="8" fill="#92400e" />
    <rect x="6" y="19" width="2" height="2" fill="#fef08a" />
    <rect x="6" y="22" width="2" height="2" fill="#78350f" />
    <rect x="6" y="25" width="3" height="3" fill="#fed7aa" />

    {/* Right Arm: holding a teacher's notebook */}
    <rect x="23" y="17" width="3" height="8" fill="#92400e" />
    <rect x="24" y="19" width="2" height="2" fill="#fef08a" />
    <rect x="23" y="22" width="2" height="2" fill="#78350f" />
    <rect x="23" y="25" width="3" height="3" fill="#fed7aa" />
    {/* Notebook */}
    <rect x="23" y="24" width="4" height="6" fill="#1e3a8a" rx="0.5" />
    <rect x="24" y="25" width="2" height="4" fill="#f8fafc" />

    {/* Neck */}
    <rect x="14" y="13" width="4" height="3" fill="#fbcfe8" />
    <polygon points="13,16 16,14 19,16" fill="#fed7aa" />

    {/* Head & Face */}
    <rect x="11" y="6" width="10" height="9" fill="#fed7aa" rx="1" />

    {/* Neat Slicked-Back Black Hair */}
    <rect x="10" y="4" width="12" height="4" fill="#18181b" rx="1" />
    <rect x="9" y="6" width="2" height="5" fill="#18181b" />
    <rect x="21" y="6" width="2" height="5" fill="#18181b" />
    {/* Hair sheen / slick line */}
    <rect x="12" y="4" width="4" height="1" fill="#3f3f46" />
    <rect x="18" y="5" width="3" height="1" fill="#3f3f46" />

    {/* Dignified Spectacles / Glasses */}
    <rect x="12" y="8" width="3" height="3" fill="none" stroke="#0284c7" strokeWidth="0.8" />
    <rect x="17" y="8" width="3" height="3" fill="none" stroke="#0284c7" strokeWidth="0.8" />
    <line x1="15" y1="9.5" x2="17" y2="9.5" stroke="#0284c7" strokeWidth="0.8" />

    {/* Eyes (Blinking behavior) */}
    {isBlinking ? (
      <>
        <line x1="12.5" y1="10" x2="14.5" y2="10" stroke="#0f172a" strokeWidth="1" />
        <line x1="17.5" y1="10" x2="19.5" y2="10" stroke="#0f172a" strokeWidth="1" />
      </>
    ) : (
      <>
        <rect x="13" y="9" width="1.5" height="1.8" fill="#09090b" />
        <rect x="18" y="9" width="1.5" height="1.8" fill="#09090b" />
        <rect x="13" y="9" width="0.7" height="0.7" fill="#ffffff" />
        <rect x="18" y="9" width="0.7" height="0.7" fill="#ffffff" />
      </>
    )}

    {/* Friendly warm smile */}
    <rect x="14.5" y="12.5" width="3" height="1" fill="#b91c1c" />
    <rect x="15" y="13.2" width="2" height="0.5" fill="#f87171" />
  </svg>
);

/**
 * Pixel-art sprite for Madame Nuning
 * - Neatly styled hijab
 * - Long skirt with a batik motif
 * - Friendly, dignified teacher appearance
 */
const MadameNuningSprite: React.FC<{ isBlinking: boolean }> = ({ isBlinking }) => (
  <svg
    viewBox="0 0 32 44"
    width="80"
    height="110"
    className="pixel-art drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
    style={{ shapeRendering: 'crispEdges' }}
  >
    {/* Floor shadow */}
    <ellipse cx="16" cy="42" rx="10" ry="2" fill="#030712" opacity="0.6" />

    {/* Shoes peeking from long skirt */}
    <rect x="13" y="40" width="3" height="2" fill="#0f172a" />
    <rect x="17" y="40" width="3" height="2" fill="#0f172a" />

    {/* Long Batik Skirt (Kain Batik Panjang) */}
    <polygon points="10,25 22,25 24,40 8,40" fill="#78350f" />
    {/* Batik pattern motifs on skirt */}
    <rect x="11" y="27" width="2" height="2" fill="#d97706" />
    <rect x="15" y="27" width="2" height="2" fill="#fef08a" />
    <rect x="19" y="27" width="2" height="2" fill="#b45309" />
    <rect x="9" y="30" width="2" height="2" fill="#fef3c7" />
    <rect x="13" y="30" width="2" height="2" fill="#d97706" />
    <rect x="17" y="30" width="2" height="2" fill="#fef08a" />
    <rect x="21" y="30" width="2" height="2" fill="#b45309" />
    <rect x="11" y="33" width="2" height="2" fill="#d97706" />
    <rect x="15" y="33" width="2" height="2" fill="#fef3c7" />
    <rect x="19" y="33" width="2" height="2" fill="#d97706" />
    <rect x="9" y="36" width="2" height="2" fill="#fef08a" />
    <rect x="13" y="36" width="2" height="2" fill="#b45309" />
    <rect x="17" y="36" width="2" height="2" fill="#fef08a" />
    <rect x="21" y="36" width="2" height="2" fill="#fef3c7" />

    {/* Blouse Torso (Coordinated Emerald/Jade Tone) */}
    <rect x="10" y="16" width="12" height="10" fill="#047857" rx="1" />
    {/* Golden teacher brooch */}
    <circle cx="16" cy="18" r="1.2" fill="#fbbf24" />

    {/* Sleeves & Hands */}
    <rect x="7" y="16" width="3" height="9" fill="#047857" />
    <rect x="7" y="25" width="3" height="3" fill="#fed7aa" />
    <rect x="22" y="16" width="3" height="9" fill="#047857" />
    <rect x="22" y="25" width="3" height="3" fill="#fed7aa" />

    {/* Neatly Styled Hijab (Framing face, draping smoothly over shoulders) */}
    <path d="M 8 9 Q 16 2 24 9 L 24 19 Q 20 22 16 22 Q 12 22 8 19 Z" fill="#059669" />
    {/* Hijab front drape folds */}
    <path d="M 12 17 Q 16 23 20 17" fill="none" stroke="#10b981" strokeWidth="1" />
    <rect x="10" y="4" width="12" height="3" fill="#10b981" rx="1" />

    {/* Face Inner Opening */}
    <rect x="12" y="7.5" width="8" height="7.5" fill="#fed7aa" rx="1.5" />

    {/* Eyes (Blinking behavior) */}
    {isBlinking ? (
      <>
        <line x1="13" y1="10.5" x2="15" y2="10.5" stroke="#09090b" strokeWidth="1" />
        <line x1="17" y1="10.5" x2="19" y2="10.5" stroke="#09090b" strokeWidth="1" />
      </>
    ) : (
      <>
        <rect x="13.2" y="9.5" width="1.6" height="2" fill="#09090b" />
        <rect x="17.2" y="9.5" width="1.6" height="2" fill="#09090b" />
        <rect x="13.4" y="9.5" width="0.7" height="0.7" fill="#ffffff" />
        <rect x="17.4" y="9.5" width="0.7" height="0.7" fill="#ffffff" />
      </>
    )}

    {/* Rosy Cheeks */}
    <rect x="12.5" y="11.5" width="1.5" height="1" fill="#f43f5e" opacity="0.6" />
    <rect x="18" y="11.5" width="1.5" height="1" fill="#f43f5e" opacity="0.6" />

    {/* Encouraging Kind Smile */}
    <rect x="15" y="12.5" width="2" height="0.8" fill="#e11d48" />
  </svg>
);

export const StudioIntroScreen: React.FC<StudioIntroScreenProps> = ({ onFinish, isMuted }) => {
  const [opacity, setOpacity] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);

  // Play startup jingle and initiate fade
  useEffect(() => {
    const timerIn = setTimeout(() => {
      setOpacity(1);
      sfx.playStartup();
    }, 120);

    // Fade out smoothly at 4.2s, transition at 4.8s
    const timerOut = setTimeout(() => {
      setOpacity(0);
    }, 4200);

    const timerFinish = setTimeout(() => {
      onFinish();
    }, 4800);

    return () => {
      clearTimeout(timerIn);
      clearTimeout(timerOut);
      clearTimeout(timerFinish);
    };
  }, [onFinish]);

  // Periodic natural eye blinking for the teacher avatars
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 220);
    }, 2800);

    return () => clearInterval(blinkInterval);
  }, []);

  // Allow clicking or pressing space/enter/esc to skip
  const handleSkip = () => {
    sfx.playClick();
    onFinish();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div
      onClick={handleSkip}
      className="fixed inset-0 z-50 bg-[#070b16] flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden transition-opacity duration-700 ease-in-out"
      style={{ opacity }}
    >
      {/* 1. Twilight Sky & Pixel Stars Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 24px 32px, #ffffff, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 120px 80px, #a7f3d0, rgba(0,0,0,0)), radial-gradient(1px 1px at 280px 140px, #fde047, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 340px 260px, #93c5fd, rgba(0,0,0,0)), radial-gradient(1px 1px at 60px 320px, #f472b6, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 210px 380px, #38bdf8, rgba(0,0,0,0))',
          backgroundSize: '360px 360px',
        }}
      />

      {/* 2. Floating Fireflies (Animated glowing particles) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-2 h-2 rounded-full bg-emerald-400 blur-[2px] animate-pulse opacity-70" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-amber-300 blur-[1px] animate-pulse opacity-80" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 rounded-full bg-teal-300 blur-[2px] animate-pulse opacity-60" />
        <div className="absolute top-2/3 right-1/5 w-1.5 h-1.5 rounded-full bg-yellow-200 blur-[1px] animate-pulse opacity-75" />
      </div>

      {/* 3. Subtle Magical Aura behind avatars */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[32rem] h-[32rem] rounded-full bg-emerald-600/10 blur-[100px] animate-pulse" />
      </div>

      {/* 4. Central Content Block */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl px-6 space-y-7">
        {/* Pixel Rainbow / Constellation Emblem for "Des Potes-en-ciel" */}
        <div className="relative flex items-center justify-center">
          <svg
            width="56"
            height="40"
            viewBox="0 0 28 20"
            className="pixel-art overflow-visible drop-shadow-[0_0_14px_rgba(52,211,153,0.6)]"
            style={{ shapeRendering: 'crispEdges' }}
          >
            {/* Rainbow arc for Des Potes-en-ciel */}
            <rect x="4" y="14" width="2" height="3" fill="#ef4444" />
            <rect x="6" y="11" width="2" height="3" fill="#f97316" />
            <rect x="8" y="9" width="3" height="2" fill="#eab308" />
            <rect x="11" y="7" width="3" height="2" fill="#22c55e" />
            <rect x="14" y="7" width="3" height="2" fill="#06b6d4" />
            <rect x="17" y="9" width="3" height="2" fill="#3b82f6" />
            <rect x="20" y="11" width="2" height="3" fill="#6366f1" />
            <rect x="22" y="14" width="2" height="3" fill="#a855f7" />

            {/* Sparkle star at summit */}
            <polygon points="14,1 15,4 18,5 15,6 14,9 13,6 10,5 13,4" fill="#fef08a" />
          </svg>
        </div>

        {/* Studio Credit: Prominently displayed single coherent title in pixel typography */}
        <div>
          <h1 className="font-pixel text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-wider text-shadow-sm leading-relaxed">
            Des Potes-en-ciel Presents
          </h1>
        </div>

        {/* Two Pixel-Art Teacher Avatars Side-by-Side */}
        <div className="flex flex-col items-center space-y-3 pt-2">
          <div className="flex items-end justify-center gap-10 sm:gap-14">
            {/* NPC 1 — Monsieur Herman */}
            <div className="flex flex-col items-center group">
              <div className="animate-mascot-bob transition-transform">
                <MonsieurHermanSprite isBlinking={isBlinking} />
              </div>
              <div className="mt-2.5 px-2.5 py-1 rounded bg-slate-900/90 border border-amber-600/50 shadow-md">
                <span className="font-pixel text-[11px] text-amber-300 font-medium tracking-wider">
                  Monsieur Herman
                </span>
              </div>
            </div>

            {/* NPC 2 — Madame Nuning */}
            <div className="flex flex-col items-center group">
              <div className="animate-mascot-bob transition-transform" style={{ animationDelay: '0.4s' }}>
                <MadameNuningSprite isBlinking={isBlinking} />
              </div>
              <div className="mt-2.5 px-2.5 py-1 rounded bg-slate-900/90 border border-emerald-600/50 shadow-md">
                <span className="font-pixel text-[11px] text-emerald-300 font-medium tracking-wider">
                  Madame Nuning
                </span>
              </div>
            </div>
          </div>

          {/* Respectful Cultural Mentors Label */}
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-[10px] sm:text-[11px] font-mono text-emerald-400 tracking-wider">
              <span>✦</span>
              <span>Guru Pembimbing & Penjelajah Budaya • Mentors Culturels</span>
              <span>✦</span>
            </span>
          </div>
        </div>

        {/* Clean, Restrained Retro Skip Prompt */}
        <div className="pt-4">
          <span className="font-pixel text-[10px] sm:text-[11px] text-slate-400/80 tracking-widest hover:text-white transition-colors">
            [ Space / Click to Continue ]
          </span>
        </div>
      </div>
    </div>
  );
};
