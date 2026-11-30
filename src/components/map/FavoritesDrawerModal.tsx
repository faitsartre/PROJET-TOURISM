import React from 'react';
import { AttractionInfo } from '../../types/village';
import { X, Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { sfx } from '../../utils/sfx';

interface FavoritesDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  attractions: Record<string, AttractionInfo>;
  onSelectAttraction: (attraction: AttractionInfo) => void;
  onRemoveFavorite: (attractionId: string) => void;
}

export const FavoritesDrawerModal: React.FC<FavoritesDrawerModalProps> = ({
  isOpen,
  onClose,
  favorites,
  attractions,
  onSelectAttraction,
  onRemoveFavorite,
}) => {
  if (!isOpen) return null;

  const favoriteAttractions = favorites
    .map((id) => attractions[id])
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#253D2C]/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl shadow-[0_8px_0_0_#253D2C] overflow-hidden text-[#253D2C] flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 bg-[#FFF9E6] border-b-3 border-[#253D2C] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F07870] border-2 border-[#253D2C] flex items-center justify-center shadow-[0_2px_0_0_#253D2C]">
              <Bookmark size={16} className="text-white" />
            </div>
            <div>
              <h3 className="font-pixel text-xs text-[#D96546] font-bold tracking-wider">
                LOKASI FAVORIT SAYA
              </h3>
              <p className="text-[11px] text-[#253D2C]/80 font-mono font-medium">
                {favoriteAttractions.length} destinasi disimpan dalam daftar rencana
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              sfx.playClick();
            }}
            className="w-7 h-7 rounded-xl bg-[#FFF1C9] hover:bg-white text-[#253D2C] border-2 border-[#253D2C] flex items-center justify-center cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
          >
            <X size={15} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto space-y-2.5 font-mono">
          {favoriteAttractions.length === 0 ? (
            <div className="text-center py-8 text-[#253D2C]/80 space-y-2">
              <Bookmark size={32} className="mx-auto text-[#98613C]" />
              <p className="text-xs font-bold">Belum ada destinasi favorit yang disimpan.</p>
              <p className="text-[11px] text-[#253D2C]/60">
                Klik ikon "Favorit" saat memeriksa rumah, kebun, atau atraksi di peta desa.
              </p>
            </div>
          ) : (
            favoriteAttractions.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFF9E6] border-2 border-[#253D2C] rounded-2xl p-3 flex items-center justify-between gap-3 shadow-[0_2px_0_0_#253D2C]"
              >
                <div
                  onClick={() => {
                    onSelectAttraction(item);
                    onClose();
                    sfx.playClick();
                  }}
                  className="flex-1 cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#185B38] hover:text-[#55C83F] transition-colors truncate">
                    {item.name}
                  </div>
                  <div className="text-[10px] text-[#78350F] truncate font-semibold">
                    {item.categoryName} · {item.ticketPrice}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      onSelectAttraction(item);
                      onClose();
                      sfx.playClick();
                    }}
                    title="Buka Info"
                    className="p-1.5 rounded-lg bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border border-[#253D2C] cursor-pointer shadow-[0_1px_0_0_#253D2C] active:translate-y-0.5"
                  >
                    <ArrowRight size={13} />
                  </button>
                  <button
                    onClick={() => {
                      onRemoveFavorite(item.id);
                      sfx.playClick();
                    }}
                    title="Hapus dari Favorit"
                    className="p-1.5 rounded-lg bg-[#F07870]/20 hover:bg-[#F07870] text-[#D96546] hover:text-white border border-[#D96546] cursor-pointer shadow-[0_1px_0_0_#253D2C] active:translate-y-0.5"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#FFF9E6] border-t-3 border-[#253D2C] shrink-0">
          <button
            onClick={() => {
              onClose();
              sfx.playClick();
            }}
            className="w-full py-2 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] rounded-xl text-xs font-pixel font-bold uppercase tracking-wider cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all"
          >
            Tutup Daftar Favorit
          </button>
        </div>
      </div>
    </div>
  );
};
