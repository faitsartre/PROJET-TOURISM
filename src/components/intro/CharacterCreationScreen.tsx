import React, { useState } from 'react';
import { AvatarId, Language, PlayerProfile } from '../../types/game';
import { AVATARS_LIST } from '../../data/avatarsData';
import { AvatarSprite } from '../character/AvatarSprite';
import { TRANSLATIONS } from '../../i18n/translations';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, Sparkles, Check, ArrowLeft } from 'lucide-react';

interface CharacterCreationScreenProps {
  onConfirm: (profile: PlayerProfile) => void;
  onBackToTitle: () => void;
  language: Language;
}

const OUTFIT_PALETTE = [
  { name: 'Emerald', color: '#059669' },
  { name: 'Amber Gold', color: '#d97706' },
  { name: 'Sky Blue', color: '#0284c7' },
  { name: 'Crimson Rose', color: '#e11d48' },
  { name: 'Indigo Night', color: '#4f46e5' },
  { name: 'Forest Moss', color: '#65a30d' },
];

export const CharacterCreationScreen: React.FC<CharacterCreationScreenProps> = ({
  onConfirm,
  onBackToTitle,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const [nickname, setNickname] = useState('');
  const [selectedAvatarId, setSelectedAvatarId] = useState<AvatarId>('avatar_1');
  const [customOutfitColor, setCustomOutfitColor] = useState<string>(OUTFIT_PALETTE[0].color);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const currentAvatarIndex = AVATARS_LIST.findIndex((a) => a.id === selectedAvatarId);
  const currentAvatar = AVATARS_LIST[currentAvatarIndex] || AVATARS_LIST[0];

  const handlePrevAvatar = () => {
    const prev = (currentAvatarIndex - 1 + AVATARS_LIST.length) % AVATARS_LIST.length;
    setSelectedAvatarId(AVATARS_LIST[prev].id);
    sfx.playSelect();
  };

  const handleNextAvatar = () => {
    const next = (currentAvatarIndex + 1) % AVATARS_LIST.length;
    setSelectedAvatarId(AVATARS_LIST[next].id);
    sfx.playSelect();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (!trimmed) {
      setErrorMessage(t.nicknameRequired);
      sfx.playRemove();
      return;
    }
    if (trimmed.length < 2) {
      setErrorMessage(t.nicknameTooShort);
      sfx.playRemove();
      return;
    }
    if (trimmed.length > 14) {
      setErrorMessage(t.nicknameTooLong);
      sfx.playRemove();
      return;
    }

    const newProfile: PlayerProfile = {
      nickname: trimmed,
      avatarId: selectedAvatarId,
      outfitColor: customOutfitColor,
      createdAt: new Date().toISOString(),
      lastPlayedAt: new Date().toISOString(),
      badges: ['badge_newcomer'],
    };

    sfx.playQuestComplete();
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {
      // ignore
    }

    onConfirm(newProfile);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#78D5F0] text-[#253D2C] flex flex-col justify-between overflow-y-auto select-none p-4 sm:p-8">
      {/* Background Pixel Sunny Meadow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#78D5F0] via-[#BAE6FD] to-[#FFF9E6]" />
      
      {/* Decorative hills at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none opacity-40 bg-gradient-to-t from-[#55C83F] to-transparent" />

      {/* Top back navigation */}
      <header className="relative z-10 flex items-center justify-between max-w-4xl mx-auto w-full">
        <button
          onClick={() => {
            sfx.playClick();
            onBackToTitle();
          }}
          className="flex items-center gap-2 text-xs font-mono font-bold text-[#185B38] hover:text-[#253D2C] transition-colors cursor-pointer px-3.5 py-2 rounded-xl bg-[#FFF1C9] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]"
        >
          <ArrowLeft size={16} />
          <span>{t.backToTitle}</span>
        </button>

        <span className="font-pixel text-[11px] text-[#185B38] font-bold tracking-wider uppercase bg-[#FFF1C9]/90 px-3 py-1 rounded-full border border-[#253D2C]/30">
          RUANG DESA · PETUALANGAN BARU
        </span>
      </header>

      {/* Center Character Creation Flow */}
      <main className="relative z-10 max-w-xl mx-auto w-full my-auto py-6">
        <div className="bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-8 shadow-[0_12px_0_0_#253D2C] space-y-6">
          {/* Header Phrase: EXACT ENGLISH "What will we call you?" */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#55C83F]/20 border-2 border-[#185B38] text-[#185B38] text-xs font-mono font-bold">
              <Sparkles size={12} className="text-[#D96546]" />
              <span>KARAKTER PETUALANG</span>
            </div>

            <h1 className="font-pixel text-xl sm:text-2xl md:text-3xl font-black text-[#185B38] tracking-wider">
              {t.whatWillWeCallYou}
            </h1>

            <p className="text-xs text-[#253D2C]/80 font-mono font-medium">
              {language === 'id'
                ? 'Tentukan nama panggilan dan pilih wujud penjelajah desa wisatamu.'
                : 'Choisissez votre pseudo et l’apparence de votre aventurier rural.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nickname Input */}
            <div className="space-y-2">
              <label className="block text-xs font-pixel text-[#253D2C] uppercase tracking-wide">
                NICKNAME
              </label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={14}
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder={t.enterNicknamePlaceholder}
                  className="w-full px-4 py-3 bg-[#FFF9E6] border-3 border-[#253D2C] focus:bg-white focus:border-[#55C83F] rounded-xl font-mono text-sm sm:text-base text-[#253D2C] placeholder-[#98613C]/50 outline-none transition-colors shadow-inner"
                  autoFocus
                />
                <span className="absolute right-3 top-3 text-[11px] font-mono font-bold text-[#98613C]">
                  {nickname.length}/14
                </span>
              </div>
              {errorMessage && (
                <p className="text-xs font-mono text-[#D96546] font-bold animate-pulse">
                  ⚠ {errorMessage}
                </p>
              )}
            </div>

            {/* Avatar Selection & Large Live Preview */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-pixel text-[#253D2C] uppercase tracking-wide text-center">
                {t.chooseAvatar}
              </label>

              {/* Large Character Stage Frame */}
              <div className="relative flex items-center justify-between p-4 bg-[#E9E0B4] border-3 border-[#253D2C] rounded-2xl overflow-hidden shadow-inner">
                <button
                  type="button"
                  onClick={handlePrevAvatar}
                  className="w-10 h-10 rounded-xl bg-[#FFF1C9] hover:bg-[#FFD34F] border-2 border-[#253D2C] text-[#253D2C] flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-[0_2px_0_0_#253D2C]"
                  title={t.prevAvatar}
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Live Character Display */}
                <div className="flex flex-col items-center text-center space-y-2">
                  <div className="p-3 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow">
                    <AvatarSprite
                      avatarId={selectedAvatarId}
                      size="xl"
                      customOutfitColor={customOutfitColor}
                      isAnimated={true}
                    />
                  </div>

                  <div>
                    <h3 className="font-pixel text-sm font-bold text-[#185B38]">
                      {currentAvatar.name[language]}
                    </h3>
                    <p className="text-[11px] font-mono text-[#D96546] font-bold">
                      {currentAvatar.role[language]}
                    </p>
                    <p className="text-[11px] font-mono text-[#253D2C]/80 max-w-xs pt-1">
                      {currentAvatar.description[language]}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextAvatar}
                  className="w-10 h-10 rounded-xl bg-[#FFF1C9] hover:bg-[#FFD34F] border-2 border-[#253D2C] text-[#253D2C] flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-[0_2px_0_0_#253D2C]"
                  title={t.nextAvatar}
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* 8 Avatar Thumbnails Grid with Selection Indicator */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">
                {AVATARS_LIST.map((item) => {
                  const isSelected = item.id === selectedAvatarId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedAvatarId(item.id);
                        sfx.playSelect();
                      }}
                      className={`p-1.5 rounded-xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#253D2C] bg-[#FFD34F] scale-105 shadow-[0_3px_0_0_#253D2C]'
                          : 'border-[#253D2C]/40 bg-[#FFF9E6] hover:border-[#253D2C]'
                      }`}
                    >
                      <AvatarSprite avatarId={item.id} size="sm" />
                      <span className="text-[9px] font-mono font-bold text-[#253D2C] truncate w-full text-center mt-1">
                        {item.name[language].split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Outfit Color Selection */}
            <div className="space-y-2 pt-1">
              <label className="block text-[11px] font-pixel text-[#253D2C] uppercase tracking-wide">
                {t.customOutfitColor}
              </label>
              <div className="flex flex-wrap gap-2">
                {OUTFIT_PALETTE.map((pal) => {
                  const isSelected = customOutfitColor === pal.color;
                  return (
                    <button
                      key={pal.color}
                      type="button"
                      onClick={() => {
                        setCustomOutfitColor(pal.color);
                        sfx.playClick();
                      }}
                      className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-transform cursor-pointer ${
                        isSelected ? 'border-[#253D2C] scale-110 shadow-[0_2px_0_0_#253D2C]' : 'border-[#253D2C]/50'
                      }`}
                      style={{ backgroundColor: pal.color }}
                      title={pal.name}
                    >
                      {isSelected && <Check size={14} className="text-white drop-shadow" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* "LET'S GO!" Primary Action Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-3 border-[#253D2C] font-pixel text-sm sm:text-base font-black tracking-widest uppercase shadow-[0_6px_0_0_#253D2C] hover:shadow-[0_8px_0_0_#253D2C] active:translate-y-1 active:shadow-[0_2px_0_0_#253D2C] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles size={20} className="text-[#FFD34F]" />
                <span>{t.letsGo}</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer className="relative z-10 text-center text-[11px] font-mono text-[#253D2C]/70 font-semibold">
        Ruang Desa · Karaktermu tersimpan aman secara otomatis di browser lokal.
      </footer>
    </div>
  );
};
