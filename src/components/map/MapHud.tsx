import React from 'react';
import { MapMode, TimeOfDay, Quest } from '../../types/village';
import { 
  Compass, 
  Hammer, 
  Sun, 
  Sunset, 
  Moon, 
  Volume2, 
  VolumeX, 
  Scroll, 
  RotateCcw,
  Coins,
  Smile,
  SlidersHorizontal,
  Bookmark
} from 'lucide-react';
import { sfx } from '../../utils/sfx';

interface MapHudProps {
  mode: MapMode;
  onModeChange: (mode: MapMode) => void;
  timeOfDay: TimeOfDay;
  onTimeChange: (time: TimeOfDay) => void;
  xp: number;
  level: number;
  levelTitle: string;
  nextLevelXp: number;
  coins: number;
  happiness: number;
  favoritesCount: number;
  quests: Quest[];
  onOpenQuests: () => void;
  onOpenFavorites: () => void;
  onOpenEditor: () => void;
  onResetVillage: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const MapHud: React.FC<MapHudProps> = ({
  mode,
  onModeChange,
  timeOfDay,
  onTimeChange,
  xp,
  level,
  levelTitle,
  nextLevelXp,
  coins,
  happiness,
  favoritesCount,
  quests,
  onOpenQuests,
  onOpenFavorites,
  onOpenEditor,
  onResetVillage,
  isMuted,
  onToggleMute,
}) => {
  const completedCount = quests.filter((q) => q.completed).length;
  const xpPercentage = Math.min(100, Math.round((xp / nextLevelXp) * 100));

  return (
    <div className="w-full bg-[#FFF1C9] border-4 border-[#253D2C] rounded-2xl p-3.5 md:p-4 text-[#253D2C] shadow-[0_6px_0_0_#253D2C] flex flex-col lg:flex-row items-center justify-between gap-4">
      {/* Left: XP Level Bar, Coins, Happiness */}
      <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
        {/* Retro Pixel Avatar in Sunflower Box */}
        <div className="w-11 h-11 rounded-xl bg-[#FFD34F] border-2 border-[#253D2C] flex items-center justify-center shrink-0 shadow-[0_2px_0_0_#253D2C]">
          <span className="text-xl select-none" role="img" aria-label="avatar">🐱</span>
        </div>

        {/* Level and XP Progress */}
        <div className="min-w-[140px] max-w-[210px] flex-1 sm:flex-initial">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-pixel text-[#185B38] font-bold tracking-wider">
              LV.{level} <span className="font-sans font-semibold text-[#78350F] text-[10px]">· {levelTitle}</span>
            </span>
            <span className="font-mono text-[#78350F] font-bold text-[10px] tabular-nums">
              {xp}/{nextLevelXp} XP
            </span>
          </div>
          <div className="w-full h-3 bg-[#E9E0B4] rounded-full overflow-hidden border-2 border-[#253D2C] relative">
            <div
              className="h-full bg-gradient-to-r from-[#75D94B] to-[#FFD34F] rounded-full transition-all duration-300 ease-out"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>

        {/* Collectible Coins (Koin Desa) in Sunflower Yellow */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFD34F] border-2 border-[#253D2C] rounded-xl text-xs font-mono font-bold text-[#78350F] shadow-[0_2px_0_0_#253D2C]">
          <Coins size={15} className="text-[#98613C]" />
          <span className="tabular-nums font-pixel text-sm">{coins}</span>
          <span className="text-[10px] text-[#78350F] font-sans font-semibold">Koin</span>
        </div>

        {/* Village Happiness / Exploration Index in Fresh Green */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl text-xs font-mono font-bold text-[#185B38] shadow-[0_2px_0_0_#253D2C]">
          <Smile size={15} className="text-[#319447]" />
          <span className="tabular-nums font-pixel text-sm">{happiness}%</span>
          <span className="text-[10px] text-[#185B38] font-sans font-semibold">Asri</span>
        </div>

        {/* Quests Button */}
        <button
          onClick={onOpenQuests}
          className="relative px-3 py-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-xs font-bold text-[#185B38] flex items-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
        >
          <Scroll size={14} className="text-[#B45309]" />
          <span className="hidden sm:inline font-pixel">Misi</span>
          <span className="bg-[#55C83F] text-[#185B38] border border-[#253D2C] font-bold px-1.5 py-0.2 rounded-full text-[10px]">
            {completedCount}/{quests.length}
          </span>
        </button>

        {/* Favorites Button */}
        <button
          onClick={onOpenFavorites}
          title="Lihat Lokasi Favorit Tersimpan"
          className="px-2.5 py-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-xs font-bold text-[#F07870] flex items-center gap-1 transition-all cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
        >
          <Bookmark size={14} />
          <span className="text-[11px] font-mono font-bold">{favoritesCount}</span>
        </button>
      </div>

      {/* Middle: Mode Switcher (Mode Jelajah vs Mode Bangun) */}
      <div className="flex items-center p-1 bg-[#E9E0B4] rounded-xl border-2 border-[#253D2C] shrink-0 shadow-[0_2px_0_0_#253D2C]">
        <button
          onClick={() => {
            onModeChange('explore');
            sfx.playClick();
          }}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            mode === 'explore'
              ? 'bg-[#55C83F] text-[#185B38] border border-[#253D2C] shadow-[0_2px_0_0_#253D2C]'
              : 'text-[#253D2C] hover:text-[#185B38]'
          }`}
        >
          <Compass size={14} />
          <span className="font-pixel">Mode Jelajah</span>
        </button>
        <button
          onClick={() => {
            onModeChange('build');
            sfx.playClick();
          }}
          className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            mode === 'build'
              ? 'bg-[#FFD34F] text-[#78350F] border border-[#253D2C] shadow-[0_2px_0_0_#253D2C]'
              : 'text-[#253D2C] hover:text-[#78350F]'
          }`}
        >
          <Hammer size={14} />
          <span className="font-pixel">Mode Bangun</span>
        </button>
      </div>

      {/* Right: Controls & Toggles */}
      <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
        {/* Time of Day */}
        <div className="flex items-center p-1 bg-[#E9E0B4] rounded-xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
          <button
            onClick={() => onTimeChange('pagi')}
            title="Pagi Cerah"
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              timeOfDay === 'pagi' ? 'bg-[#FFD34F] text-[#78350F] border border-[#253D2C]' : 'text-[#253D2C] hover:text-[#78350F]'
            }`}
          >
            <Sun size={14} />
          </button>
          <button
            onClick={() => onTimeChange('senja')}
            title="Senja Emas"
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              timeOfDay === 'senja' ? 'bg-[#D96546] text-white border border-[#253D2C]' : 'text-[#253D2C] hover:text-[#D96546]'
            }`}
          >
            <Sunset size={14} />
          </button>
          <button
            onClick={() => onTimeChange('malam')}
            title="Malam Syahdu"
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              timeOfDay === 'malam' ? 'bg-[#78D5F0] text-[#0C4A6E] border border-[#253D2C]' : 'text-[#253D2C] hover:text-[#0C4A6E]'
            }`}
          >
            <Moon size={14} />
          </button>
        </div>

        {/* Audio SFX Toggle */}
        <button
          onClick={onToggleMute}
          title={isMuted ? 'Aktifkan Efek Suara Retro' : 'Bisukan Suara'}
          className={`p-2 rounded-xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] transition-all cursor-pointer active:translate-y-0.5 ${
            isMuted
              ? 'bg-[#E9E0B4] text-[#94A3B8]'
              : 'bg-[#FFD34F] text-[#78350F] hover:bg-[#FFE07D]'
          }`}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>

        {/* Edit Tourism Content */}
        <button
          onClick={onOpenEditor}
          title="Kelola Data & Narasi Wisata Desa"
          className="px-2.5 py-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-xs font-bold text-[#185B38] flex items-center gap-1.5 shadow-[0_2px_0_0_#253D2C] transition-all cursor-pointer active:translate-y-0.5"
        >
          <SlidersHorizontal size={14} className="text-[#319447]" />
          <span className="hidden xl:inline font-pixel">Kelola Wisata</span>
        </button>

        {/* Reset Layout */}
        <button
          onClick={onResetVillage}
          title="Kembalikan Tata Letak Desa ke Semula"
          className="p-2 rounded-xl bg-[#FFF9E6] hover:bg-[#F07870] hover:text-white border-2 border-[#253D2C] text-[#253D2C] shadow-[0_2px_0_0_#253D2C] transition-all cursor-pointer active:translate-y-0.5"
        >
          <RotateCcw size={15} />
        </button>
      </div>
    </div>
  );
};
