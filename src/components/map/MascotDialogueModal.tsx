import React from 'react';
import { X, Heart, Sparkles, MessageCircle } from 'lucide-react';
import { sfx } from '../../utils/sfx';

interface MascotDialogueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFeedMascot?: () => void;
}

export const MascotDialogueModal: React.FC<MascotDialogueModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#253D2C]/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl shadow-[0_8px_0_0_#253D2C] overflow-hidden text-[#253D2C]">
        {/* Retro Header Strip */}
        <div className="bg-[#FFF9E6] border-b-3 border-[#253D2C] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-pixel text-xs text-[#D96546] font-bold tracking-wider">
            <span>♥</span>
            <span>SI MANIS · MASKOT DESA</span>
            <span>♥</span>
          </div>

          <button
            onClick={() => {
              onClose();
              sfx.playClick();
            }}
            className="w-7 h-7 rounded-xl bg-[#FFF1C9] hover:bg-white text-[#253D2C] border-2 border-[#253D2C] flex items-center justify-center text-xs font-bold cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
          >
            ✕
          </button>
        </div>

        {/* Mascot Character Illustration & Status HUD */}
        <div className="p-5 flex flex-col items-center text-center">
          {/* Cute Cat Avatar Frame */}
          <div className="w-24 h-24 rounded-2xl bg-[#FFD34F] border-3 border-[#253D2C] flex items-center justify-center shadow-[0_4px_0_0_#253D2C] my-2 relative">
            <span className="text-5xl select-none animate-bounce" role="img" aria-label="kucing petualang">
              🐱
            </span>
            <span className="absolute -bottom-2 -right-2 bg-[#55C83F] text-[#185B38] font-pixel text-[9px] font-bold px-2 py-0.5 rounded-full border-2 border-[#253D2C]">
              LV.07
            </span>
          </div>

          {/* Status Hearts Bar */}
          <div className="flex items-center gap-1 text-[#F07870] my-2">
            {[...Array(5)].map((_, i) => (
              <Heart key={i} size={16} fill="currentColor" />
            ))}
            <span className="font-pixel text-[10px] text-[#185B38] ml-2 font-bold uppercase tracking-wider">
              SENANG SEKALI
            </span>
          </div>

          {/* Retro Dialogue Bubble */}
          <div className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-2xl p-4 my-3 text-left relative shadow-sm">
            {/* Bubble pointer */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#FFF9E6] border-t-2 border-l-2 border-[#253D2C] rotate-45" />

            <p className="text-xs sm:text-sm font-medium text-[#253D2C] leading-relaxed font-mono">
              "Meong! Halo pengelana! Namaku <strong className="text-[#185B38]">Si Manis</strong>. Aku suka sekali duduk di dekat jembatan kayu sambil mencium harum pisang goreng dari Warung Kopi Klotok."
            </p>
            <p className="text-xs text-[#253D2C]/80 mt-2 leading-relaxed font-mono">
              "Tips dari aku: Coba buka <em className="text-[#D96546] font-bold">Mode Bangun</em> di atas kalau kamu ingin menambahkan kebun sayur baru atau menanam pohon kelapa di tepi sungai!"
            </p>
          </div>

          {/* Cute Action Buttons */}
          <div className="w-full grid grid-cols-2 gap-3 mt-2">
            <button
              onClick={() => {
                sfx.playQuestComplete();
                onClose();
              }}
              className="py-2.5 px-3 bg-[#F07870] hover:bg-[#E0564C] text-white font-pixel text-[11px] font-bold rounded-xl border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
            >
              ELUS KUCING (+XP)
            </button>
            <button
              onClick={() => {
                sfx.playClick();
                onClose();
              }}
              className="py-2.5 px-3 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] font-pixel text-[11px] font-bold rounded-xl border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
            >
              LANJUT JELAJAH
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
