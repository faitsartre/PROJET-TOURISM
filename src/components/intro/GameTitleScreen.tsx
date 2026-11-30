import React, { useState, useEffect } from 'react';
import { Language } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { sfx } from '../../utils/sfx';
import { Volume2, VolumeX, Sparkles, Settings, RotateCcw, X, Check } from 'lucide-react';

interface GameTitleScreenProps {
  onNewGame: () => void;
  onContinue: () => void;
  hasSavedProfile: boolean;
  savedNickname?: string;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onResetAllData: () => void;
}

type MenuItem = 'new_game' | 'continue' | 'options' | 'language';

export const GameTitleScreen: React.FC<GameTitleScreenProps> = ({
  onNewGame,
  onContinue,
  hasSavedProfile,
  savedNickname,
  language,
  onLanguageChange,
  isMuted,
  onToggleMute,
  onResetAllData,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedItem, setSelectedItem] = useState<MenuItem>(hasSavedProfile ? 'continue' : 'new_game');
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const menuItems: { id: MenuItem; label: string; disabled?: boolean }[] = [
    { id: 'new_game', label: t.newGame },
    {
      id: 'continue',
      label: hasSavedProfile ? `${t.continueGame} (${savedNickname})` : t.continueGame,
      disabled: !hasSavedProfile,
    },
    { id: 'options', label: t.options },
    {
      id: 'language',
      label: `${t.languageSelect}: ${language === 'id' ? 'INDONESIA' : 'FRANÇAIS'}`,
    },
  ];

  // Keyboard navigation (ArrowUp, ArrowDown, Enter)
  useEffect(() => {
    if (isOptionsOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const activeList = menuItems.filter((item) => !item.disabled);
      const currentIndex = activeList.findIndex((item) => item.id === selectedItem);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % activeList.length;
        setSelectedItem(activeList[nextIndex].id);
        sfx.playSelect();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + activeList.length) % activeList.length;
        setSelectedItem(activeList[prevIndex].id);
        sfx.playSelect();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleExecute(selectedItem);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, isOptionsOpen, hasSavedProfile, language]);

  const handleExecute = (item: MenuItem) => {
    if (item === 'new_game') {
      sfx.playClick();
      onNewGame();
    } else if (item === 'continue') {
      if (hasSavedProfile) {
        sfx.playClick();
        onContinue();
      }
    } else if (item === 'options') {
      sfx.playClick();
      setIsOptionsOpen(true);
    } else if (item === 'language') {
      const nextLang: Language = language === 'id' ? 'fr' : 'id';
      onLanguageChange(nextLang);
      sfx.playClick();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#78D5F0] text-[#253D2C] flex flex-col justify-between overflow-hidden select-none">
      {/* Vibrant Pixel Rural Backdrop with Sunny Sky & Rolling Green Hills */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Sky gradient: Soft Sky Blue to Sunny Pale Cream */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#78D5F0] via-[#BAE6FD] to-[#FFF9E6]" />

        {/* Pixel Sun & Soft Fluffy Clouds */}
        <div className="absolute top-8 right-16 w-16 h-16 rounded-full bg-[#FFD34F] shadow-[0_0_24px_#FFD34F] border-2 border-[#253D2C]/40 animate-pulse" />
        <div className="absolute top-12 left-20 opacity-80">
          <div className="h-6 w-24 bg-white rounded-full border border-[#253D2C]/20 shadow-sm" />
          <div className="h-8 w-16 bg-white rounded-full -mt-5 ml-4 border-t border-[#253D2C]/20" />
        </div>
        <div className="absolute top-20 right-48 opacity-75">
          <div className="h-5 w-20 bg-white rounded-full border border-[#253D2C]/20" />
          <div className="h-6 w-12 bg-white rounded-full -mt-4 ml-3" />
        </div>

        {/* Distant Mount Sumbing pixel silhouette in clear turquoise blue */}
        <div className="absolute bottom-28 left-0 right-0 flex justify-center opacity-90">
          <svg viewBox="0 0 1000 320" className="w-full max-w-6xl h-auto" style={{ shapeRendering: 'crispEdges' }}>
            {/* Distant majestic mountain in sky-blue & water-blue */}
            <polygon
              points="100,320 320,120 480,240 680,80 880,260 1000,320"
              fill="#39B9D0"
              stroke="#253D2C"
              strokeWidth="1.5"
            />
            {/* Mountain peak highlights */}
            <polygon points="680,80 660,110 700,110" fill="#FFFFFF" opacity="0.9" />
            <polygon points="320,120 305,145 335,145" fill="#FFFFFF" opacity="0.9" />

            {/* Highland hill terraces in Leaf Green & Bright Spring Green */}
            <polygon points="0,320 220,200 520,260 820,190 1000,320" fill="#319447" stroke="#253D2C" strokeWidth="1" />
            <polygon points="0,320 180,240 450,290 760,230 1000,320" fill="#55C83F" stroke="#253D2C" strokeWidth="1" />
            <polygon points="0,320 350,270 700,280 1000,320" fill="#75D94B" />
          </svg>
        </div>

        {/* Foreground lush village scenery: Terracotta roofs, lush fruit trees, chamomile meadow */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#55C83F] to-transparent">
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-end gap-10 opacity-95">
            {/* Tree with red fruit */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-14 bg-[#75D94B] border-2 border-[#253D2C] rounded-full relative shadow-sm">
                <div className="w-2 h-2 rounded-full bg-[#F07870] absolute top-2 left-2" />
                <div className="w-2 h-2 rounded-full bg-[#FFD34F] absolute top-5 right-2" />
                <div className="w-2 h-2 rounded-full bg-[#F07870] absolute bottom-2 left-4" />
              </div>
              <div className="w-3.5 h-6 bg-[#98613C] border-x-2 border-b-2 border-[#253D2C]" />
            </div>

            {/* Traditional Joglo Cottage with Terracotta Roof */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-8 bg-[#D96546] border-2 border-[#253D2C] rounded-t relative">
                <div className="w-6 h-3 bg-[#FFD34F] mx-auto border-t-2 border-[#253D2C] -mt-2" />
              </div>
              <div className="w-14 h-9 bg-[#FFF1C9] border-2 border-t-0 border-[#253D2C] flex items-center justify-center gap-2">
                <div className="w-3 h-5 bg-[#98613C] border border-[#253D2C]" />
                <div className="w-3 h-3 bg-[#78D5F0] border border-[#253D2C]" />
              </div>
            </div>

            {/* Glamping Tent in Warm Cream with Bunting Flags */}
            <div className="flex flex-col items-center">
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[28px] border-b-[#FFF1C9] relative drop-shadow-[0_2px_0_#253D2C]">
                <div className="absolute top-4 -left-2 flex gap-1">
                  <div className="w-1.5 h-1.5 bg-[#F07870]" />
                  <div className="w-1.5 h-1.5 bg-[#FFD34F]" />
                  <div className="w-1.5 h-1.5 bg-[#78D5F0]" />
                </div>
              </div>
              <div className="w-12 h-2 bg-[#98613C] border border-[#253D2C]" />
            </div>

            {/* Tree 2 */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-16 bg-[#55C83F] border-2 border-[#253D2C] rounded-full relative shadow-sm">
                <div className="w-2 h-2 rounded-full bg-[#FFD34F] absolute top-3 left-3" />
                <div className="w-2 h-2 rounded-full bg-[#F07870] absolute top-4 right-3" />
              </div>
              <div className="w-4 h-5 bg-[#98613C] border-x-2 border-b-2 border-[#253D2C]" />
            </div>
          </div>
        </div>

        {/* Sunny Daisy & Meadow Sparkles */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 40px 60px, #ffffff 2px, transparent 2.5px), radial-gradient(circle at 40px 60px, #FFD34F 1px, transparent 1.5px), radial-gradient(circle at 180px 140px, #75D94B 2px, transparent 2.5px), radial-gradient(circle at 300px 90px, #ffffff 2px, transparent 2.5px)',
            backgroundSize: '240px 240px',
          }}
        />
      </div>

      {/* Top Bar: Sound, Language & Brand */}
      <header className="relative z-10 px-6 py-4 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2 bg-[#FFF1C9] border-2 border-[#253D2C] px-3 py-1 rounded-full shadow-[0_2px_0_0_#253D2C]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#55C83F] border border-[#253D2C] animate-pulse" />
          <span className="font-pixel text-[10px] tracking-wider uppercase text-[#185B38] font-bold">
            DES POTES-EN-CIEL
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => {
              const next: Language = language === 'id' ? 'fr' : 'id';
              onLanguageChange(next);
              sfx.playClick();
            }}
            className="px-3 py-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-[11px] font-pixel text-[#185B38] font-bold shadow-[0_2px_0_0_#253D2C] transition-all cursor-pointer active:translate-y-0.5"
          >
            {language === 'id' ? '🇮🇩 ID' : '🇫🇷 FR'}
          </button>

          <button
            onClick={onToggleMute}
            title={isMuted ? 'Nyalakan Suara' : 'Bisukan Suara'}
            className="p-2 rounded-xl bg-[#FFD34F] hover:bg-[#FFE07D] border-2 border-[#253D2C] text-[#78350F] shadow-[0_2px_0_0_#253D2C] transition-all cursor-pointer active:translate-y-0.5"
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      </header>

      {/* Main Title & Menu Section */}
      <main className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center space-y-6 my-auto">
        {/* Title Header with Cheerful Pixel Banner */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF1C9] border-2 border-[#253D2C] text-[#185B38] text-xs font-pixel font-bold shadow-[0_2px_0_0_#253D2C]">
            <Sparkles size={13} className="text-[#FFD34F]" />
            <span>KEMBARA PETUALANGAN PIXEL DESA</span>
          </div>

          <h1 className="font-pixel text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#185B38] tracking-wider drop-shadow-[0_4px_0_#253D2C] stroke-[#253D2C]">
            {t.gameTitle}
          </h1>

          <div className="inline-block bg-[#FFD34F] px-4 py-1 rounded-xl border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C]">
            <p className="font-pixel text-xs sm:text-sm font-bold text-[#78350F] tracking-widest uppercase">
              {t.gameSubtitle}
            </p>
          </div>

          <p className="text-xs text-[#185B38] font-bold font-mono pt-1">
            🌾 Desa Wisata Gabugan (Sleman) · ⛰️ Pengilon Edupark (Temanggung)
          </p>
        </div>

        {/* Retro RPG Menu Card in Warm Cream #FFF1C9 */}
        <div className="w-full max-w-sm bg-[#FFF1C9] border-4 border-[#253D2C] rounded-2xl p-5 sm:p-6 shadow-[0_8px_0_0_#253D2C] space-y-3">
          {menuItems.map((item) => {
            const isSelected = selectedItem === item.id;
            return (
              <button
                key={item.id}
                disabled={item.disabled}
                onClick={() => {
                  setSelectedItem(item.id);
                  handleExecute(item.id);
                }}
                className={`w-full py-3 px-4 rounded-xl font-pixel text-xs sm:text-sm tracking-wider flex items-center justify-between transition-all duration-150 border-3 border-[#253D2C] cursor-pointer ${
                  item.disabled
                    ? 'opacity-40 cursor-not-allowed bg-[#E9E0B4] text-[#7A4C2E]'
                    : isSelected
                    ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_4px_0_0_#253D2C] -translate-y-0.5'
                    : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-[#FFE07D] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`text-[#D96546] ${isSelected ? 'opacity-100 font-bold' : 'opacity-0'}`}>
                    ▶
                  </span>
                  <span>{item.label}</span>
                </div>
                {isSelected && <span className="text-xs">✨</span>}
              </button>
            );
          })}
        </div>

        {/* Navigation hint */}
        <div className="text-[11px] font-mono text-[#185B38] font-bold bg-[#FFF9E6]/80 px-3 py-1 rounded-full border border-[#253D2C]/30 flex items-center gap-2">
          <span>Gunakan mouse atau tombol [↑] [↓] [ENTER] untuk memilih</span>
        </div>
      </main>

      {/* Footer credits */}
      <footer className="relative z-10 px-6 py-4 text-center text-xs text-[#253D2C]/80 font-mono font-medium">
        © 2026 Des Potes-en-ciel · Ruang Desa RPG Experience · Berdasarkan Data Destinasi Resmi
      </footer>

      {/* Options Modal in warm cream RPG styling */}
      {isOptionsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#253D2C]/70 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#FFF1C9] border-4 border-[#253D2C] rounded-2xl p-6 text-[#253D2C] space-y-6 shadow-[0_12px_0_0_#253D2C]">
            <div className="flex items-center justify-between border-b-2 border-[#253D2C]/20 pb-3">
              <div className="flex items-center gap-2">
                <Settings size={20} className="text-[#D96546]" />
                <h3 className="font-pixel text-sm font-bold text-[#185B38]">
                  {t.optionsTitle}
                </h3>
              </div>
              <button
                onClick={() => setIsOptionsOpen(false)}
                className="p-1 rounded-lg text-[#253D2C]/60 hover:text-[#253D2C] hover:bg-[#E9E0B4] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 text-xs font-mono">
              {/* Sound toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FFF9E6] border-2 border-[#253D2C]">
                <span className="font-bold text-[#253D2C]">{t.soundEffects}</span>
                <button
                  onClick={onToggleMute}
                  className={`px-3 py-1.5 rounded-lg font-pixel text-[10px] font-bold cursor-pointer transition-colors border-2 border-[#253D2C] ${
                    !isMuted ? 'bg-[#55C83F] text-[#185B38]' : 'bg-[#E9E0B4] text-[#7A4C2E]'
                  }`}
                >
                  {!isMuted ? 'ON' : 'MUTED'}
                </button>
              </div>

              {/* Language Selector */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FFF9E6] border-2 border-[#253D2C]">
                <span className="font-bold text-[#253D2C]">{t.languageOption}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onLanguageChange('id');
                      sfx.playClick();
                    }}
                    className={`px-3 py-1.5 rounded-lg font-pixel text-[10px] font-bold cursor-pointer border-2 border-[#253D2C] ${
                      language === 'id' ? 'bg-[#FFD34F] text-[#253D2C]' : 'bg-[#E9E0B4] text-[#7A4C2E]'
                    }`}
                  >
                    ID (Indonesia)
                  </button>
                  <button
                    onClick={() => {
                      onLanguageChange('fr');
                      sfx.playClick();
                    }}
                    className={`px-3 py-1.5 rounded-lg font-pixel text-[10px] font-bold cursor-pointer border-2 border-[#253D2C] ${
                      language === 'fr' ? 'bg-[#FFD34F] text-[#253D2C]' : 'bg-[#E9E0B4] text-[#7A4C2E]'
                    }`}
                  >
                    FR (Français)
                  </button>
                </div>
              </div>

              {/* Reset Save Data */}
              <div className="pt-2 border-t-2 border-[#253D2C]/20">
                {!showResetConfirm ? (
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#F07870]/20 hover:bg-[#F07870]/40 border-2 border-[#D96546] text-[#D96546] text-xs font-mono font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <RotateCcw size={14} />
                    <span>{t.resetSaveData}</span>
                  </button>
                ) : (
                  <div className="space-y-2 p-3 rounded-xl bg-[#F07870]/20 border-2 border-[#D96546] text-center">
                    <p className="text-xs text-[#D96546] font-bold">{t.resetConfirm}</p>
                    <div className="flex justify-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          onResetAllData();
                          setShowResetConfirm(false);
                          setIsOptionsOpen(false);
                          sfx.playRemove();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#D96546] text-white font-pixel text-[10px] font-bold cursor-pointer border-2 border-[#253D2C]"
                      >
                        Ya, Hapus
                      </button>
                      <button
                        onClick={() => setShowResetConfirm(false)}
                        className="px-3 py-1.5 rounded-lg bg-[#E9E0B4] text-[#253D2C] font-pixel text-[10px] cursor-pointer border-2 border-[#253D2C]"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setIsOptionsOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#253D2C] hover:bg-[#185B38] font-pixel text-xs text-[#FFF1C9] cursor-pointer"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
