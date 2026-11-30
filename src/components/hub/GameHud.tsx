import React from 'react';
import { HubTab, Language, PlayerProfile } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { AvatarSprite } from '../character/AvatarSprite';
import { sfx } from '../../utils/sfx';
import { 
  Volume2, 
  VolumeX, 
  MapPin, 
  Gamepad2, 
  Camera, 
  MessageSquare, 
  Scroll, 
  User, 
  Coins, 
  Sparkles,
  Home,
  Settings
} from 'lucide-react';

interface GameHudProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  playerProfile: PlayerProfile;
  xp: number;
  level: number;
  levelTitle: string;
  nextLevelXp: number;
  coins: number;
  activeTab: HubTab;
  onSelectTab: (tab: HubTab) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onReturnToTitle: () => void;
  onOpenOptions: () => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  language,
  onLanguageChange,
  playerProfile,
  xp,
  level,
  levelTitle,
  nextLevelXp,
  coins,
  activeTab,
  onSelectTab,
  isMuted,
  onToggleMute,
  onReturnToTitle,
  onOpenOptions,
}) => {
  const t = TRANSLATIONS[language];

  // Current level progress percentage
  const currentBaseXp = level === 1 ? 0 : level === 2 ? 100 : level === 3 ? 250 : level === 4 ? 450 : 700;
  const xpNeeded = nextLevelXp - currentBaseXp;
  const currentProgress = Math.max(0, Math.min(100, Math.round(((xp - currentBaseXp) / xpNeeded) * 100)));

  const navTabs: { id: HubTab; label: string; icon: React.ReactNode }[] = [
    { id: 'worlds', label: t.tabWorlds, icon: <MapPin size={15} /> },
    { id: 'minigames', label: t.tabMiniGames, icon: <Gamepad2 size={15} /> },
    { id: 'journal', label: t.tabJournal, icon: <Camera size={15} /> },
    { id: 'community', label: t.tabCommunity, icon: <MessageSquare size={15} /> },
    { id: 'quests', label: t.tabQuests, icon: <Scroll size={15} /> },
    { id: 'profile', label: t.tabProfile, icon: <User size={15} /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFF1C9] border-b-4 border-[#253D2C] text-[#253D2C] select-none shadow-[0_4px_0_0_#253D2C]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* Top Status Strip */}
        <div className="h-16 flex items-center justify-between gap-3">
          {/* Left Zone: Player Avatar & Level Pill */}
          <div
            onClick={() => {
              onSelectTab('profile');
              sfx.playClick();
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="p-1 rounded-xl bg-[#FFD34F] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] group-hover:scale-105 transition-transform">
              <AvatarSprite
                avatarId={playerProfile.avatarId}
                customOutfitColor={playerProfile.outfitColor}
                size="sm"
              />
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-xs sm:text-sm font-bold text-[#185B38] group-hover:text-[#253D2C] transition-colors">
                  {playerProfile.nickname}
                </span>
                <span className="px-2 py-0.2 rounded-full bg-[#55C83F] border border-[#253D2C] text-[#185B38] font-pixel text-[10px] font-bold">
                  Lv. {level}
                </span>
              </div>

              {/* XP Bar */}
              <div className="flex items-center gap-2">
                <div className="w-20 sm:w-28 h-2.5 rounded-full bg-[#E9E0B4] border border-[#253D2C] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#75D94B] to-[#FFD34F] transition-all duration-300"
                    style={{ width: `${currentProgress}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono font-bold text-[#78350F] hidden sm:inline">
                  {xp} XP
                </span>
              </div>
            </div>
          </div>

          {/* Right Zone: Coins, Language, Audio, Return to Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Koin Desa Pill */}
            <div className="px-3 py-1.5 rounded-xl bg-[#FFD34F] border-2 border-[#253D2C] flex items-center gap-1.5 text-xs font-mono shadow-[0_2px_0_0_#253D2C]">
              <Coins size={14} className="text-[#78350F]" />
              <span className="font-pixel text-[#78350F] font-bold">{coins}</span>
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => {
                const nextLang = language === 'id' ? 'fr' : 'id';
                onLanguageChange(nextLang);
                sfx.playClick();
              }}
              className="px-2.5 py-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-[11px] font-pixel text-[#185B38] font-bold shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
              title="Ganti Bahasa / Changer de Langue"
            >
              {language === 'id' ? '🇮🇩 ID' : '🇫🇷 FR'}
            </button>

            {/* Sound Toggle */}
            <button
              onClick={onToggleMute}
              title={isMuted ? 'Nyalakan Efek Suara' : 'Bisukan Suara'}
              className={`p-2 rounded-xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer ${
                isMuted
                  ? 'bg-[#E9E0B4] text-[#94A3B8]'
                  : 'bg-[#FFD34F] text-[#78350F] hover:bg-[#FFE07D]'
              }`}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>

            {/* Options Button */}
            <button
              onClick={() => {
                onOpenOptions();
                sfx.playClick();
              }}
              title="Pengaturan"
              className="p-2 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Settings size={15} />
            </button>

            {/* Return to Title */}
            <button
              onClick={() => {
                sfx.playClick();
                onReturnToTitle();
              }}
              title={t.backToTitle}
              className="px-2.5 py-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-[#185B38] font-pixel text-[10px] font-bold shadow-[0_2px_0_0_#253D2C] hidden sm:flex items-center gap-1.5 cursor-pointer active:translate-y-0.5 transition-all"
            >
              <Home size={13} />
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Bottom Navigation Tabs Bar */}
        <nav className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2.5 pb-2.5 overflow-x-auto scrollbar-none py-1">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onSelectTab(tab.id);
                  sfx.playClick();
                }}
                className={`px-3.5 py-1.5 rounded-xl font-pixel text-[11px] sm:text-xs tracking-wider flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 border-2 border-[#253D2C] ${
                  isActive
                    ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_3px_0_0_#253D2C] scale-102'
                    : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-[#FFFFFF] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
