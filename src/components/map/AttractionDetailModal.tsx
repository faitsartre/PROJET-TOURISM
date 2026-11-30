import React from 'react';
import { AttractionInfo } from '../../types/village';
import { VillageObjectSvg } from '../pixel-sprites/VillageObjectSvg';
import { 
  X, 
  MapPin, 
  CheckCircle2, 
  BookOpen, 
  Sparkles, 
  Bookmark, 
  ShoppingBag, 
  Hourglass, 
  Compass, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { sfx } from '../../utils/sfx';

interface AttractionDetailModalProps {
  attraction: AttractionInfo | null;
  onClose: () => void;
  onVisit: (attractionId: string) => void;
  hasVisited: boolean;
  isFavorite: boolean;
  onToggleFavorite: (attractionId: string) => void;
  onViewPackages: () => void;
}

export const AttractionDetailModal: React.FC<AttractionDetailModalProps> = ({
  attraction,
  onClose,
  onVisit,
  hasVisited,
  isFavorite,
  onToggleFavorite,
  onViewPackages,
}) => {
  if (!attraction) return null;

  const handleVisitClick = () => {
    onVisit(attraction.id);
    sfx.playQuestComplete();
  };

  const handleFavoriteClick = () => {
    onToggleFavorite(attraction.id);
    sfx.playClick();
  };

  const themeObjectMap: Record<string, any> = {
    rumah: 'rumah_warga',
    homestay: 'homestay',
    salak: 'kebun_salak',
    sawah: 'sawah_padi',
    balai: 'balai_warga',
    gamelan: 'area_gamelan',
    batik: 'lokakarya_batik',
    glamping: 'glamping_tent',
    kolam: 'kolam_renang',
    cafe: 'cafe_edupark',
    gardu: 'gardu_pandang',
    kebun: 'kebun_sayur',
    bunga: 'kebun_bunga',
    sungai: 'jembatan_kayu',
  };

  const spriteType = themeObjectMap[attraction.imageTheme] || 'balai_warga';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#253D2C]/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl shadow-[0_8px_0_0_#253D2C] overflow-hidden text-[#253D2C] flex flex-col max-h-[90vh]">
        {/* Top Header with Sunny RPG Meadow Backdrop */}
        <div className="relative h-44 bg-gradient-to-b from-[#78D5F0] via-[#BAE6FD] to-[#55C83F] flex items-center justify-center overflow-hidden border-b-3 border-[#253D2C] shrink-0">
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #ffffff 1.5px, transparent 1.5px)',
              backgroundSize: '16px 16px',
            }}
          />

          {/* Centered Large Vector Pixel Sprite with gentle float */}
          <div className="relative z-10 scale-125 transform drop-shadow-md">
            <VillageObjectSvg type={spriteType} />
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-[#FFF1C9] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-[#253D2C] flex items-center justify-center transition-all cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
          >
            <X size={16} />
          </button>

          {/* Favorite bookmark button in top header */}
          <button
            onClick={handleFavoriteClick}
            title={isFavorite ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
            className={`absolute top-3 left-3 z-20 px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 border-2 border-[#253D2C] transition-all cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 ${
              isFavorite
                ? 'bg-[#F07870] text-white'
                : 'bg-[#FFF1C9] text-[#253D2C] hover:bg-white'
            }`}
          >
            <Bookmark size={13} fill={isFavorite ? 'currentColor' : 'none'} />
            <span>{isFavorite ? 'Tersimpan' : 'Favorit'}</span>
          </button>

          {/* Destination and Category Badge */}
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <span className="bg-[#FFD34F] text-[#78350F] border border-[#253D2C] font-pixel text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-[0_1px_0_0_#253D2C]">
              {attraction.badge}
            </span>
            <span className="text-xs font-mono font-bold text-[#185B38] bg-[#FFF1C9]/90 px-2 py-0.5 rounded border border-[#253D2C]">
              {attraction.destinationName} · {attraction.categoryName}
            </span>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-5 md:p-6 overflow-y-auto space-y-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-[#185B38] font-bold font-mono mb-1">
              <MapPin size={13} className="text-[#319447]" />
              <span>{attraction.region}</span>
            </div>

            <h3 className="text-xl md:text-2xl font-black text-[#185B38] tracking-tight">
              {attraction.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#D96546] font-bold mt-0.5">
              {attraction.tagline}
            </p>
          </div>

          {/* Quick Metrics Bar: Experience Type, Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-[#FFF9E6] p-3 rounded-2xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
            <div className="flex items-center gap-2 text-[#253D2C]">
              <Compass size={16} className="text-[#39B9D0] shrink-0" />
              <div>
                <span className="text-[#253D2C]/70 block text-[10px] font-mono font-semibold">Tipe Pengalaman</span>
                <span className="font-bold text-[#185B38] truncate block font-mono">{attraction.experienceType}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[#253D2C]">
              <Hourglass size={16} className="text-[#FFD34F] shrink-0" />
              <div>
                <span className="text-[#253D2C]/70 block text-[10px] font-mono font-semibold">Durasi Kunjungan</span>
                <span className="font-bold text-[#185B38] font-mono">{attraction.suggestedDuration}</span>
              </div>
            </div>
          </div>

          {/* Main Description */}
          <div>
            <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#185B38] mb-1.5 flex items-center gap-1.5">
              <BookOpen size={13} className="text-[#319447]" />
              Pengenalan & Suasana
            </h4>
            <p className="text-xs sm:text-sm text-[#253D2C] font-mono leading-relaxed font-medium">
              {attraction.description}
            </p>
          </div>

          {/* Available Activities */}
          {attraction.activities && attraction.activities.length > 0 && (
            <div>
              <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#185B38] mb-2">
                Aktivitas yang Bisa Dilakukan
              </h4>
              <ul className="space-y-1.5">
                {attraction.activities.map((act, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-mono text-[#253D2C] font-medium">
                    <span className="text-[#319447] font-bold">✓</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Local Product Highlight */}
          {attraction.localProduct && (
            <div className="bg-[#FFF9E6] border-2 border-[#253D2C] rounded-2xl p-3.5 shadow-[0_2px_0_0_#253D2C]">
              <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#D96546] mb-1 flex items-center gap-1.5">
                <ShoppingBag size={13} />
                Sorotan Produk / Potensi Lokal
              </h4>
              <p className="text-xs font-mono text-[#253D2C] leading-relaxed font-medium">
                {attraction.localProduct}
              </p>
            </div>
          )}

          {/* Cultural / Nature Lore */}
          <div className="bg-[#55C83F]/20 border-2 border-[#253D2C] rounded-2xl p-3.5 shadow-[0_2px_0_0_#253D2C]">
            <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#185B38] mb-1 flex items-center gap-1.5">
              <Sparkles size={13} className="text-[#FFD34F]" />
              Kearifan Lokal & Filosofi
            </h4>
            <p className="text-xs font-mono text-[#185B38] leading-relaxed italic font-medium">
              "{attraction.culturalNote}"
            </p>
          </div>

          {/* Verified Official Source Link Box */}
          <div className="p-3 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-2xl flex items-center justify-between gap-3 text-xs shadow-[0_2px_0_0_#253D2C]">
            <div className="space-y-0.5">
              <div className="text-[#253D2C]/70 text-[10px] font-pixel font-bold">SUMBER INFORMASI RESMI</div>
              <div className="text-[#185B38] font-bold font-mono truncate max-w-[240px]">
                {attraction.destinationName}
              </div>
            </div>

            <a
              href={attraction.officialSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] rounded-xl text-xs font-pixel font-bold flex items-center gap-1.5 transition-all shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 shrink-0"
            >
              <span>Buka Website Resmi</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Travel Tips */}
          {attraction.tips && (
            <div className="text-xs font-mono text-[#253D2C] border-t-2 border-[#253D2C]/20 pt-3">
              <span className="font-bold text-[#185B38]">Tips Kunjungan: </span>
              {attraction.tips}
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="p-4 bg-[#FFF9E6] border-t-3 border-[#253D2C] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs font-mono font-bold text-[#185B38] flex items-center gap-1">
            <MapPin size={13} className="text-[#319447]" />
            <span>{attraction.destinationName}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onViewPackages();
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-pixel font-bold bg-[#FFF1C9] hover:bg-white text-[#253D2C] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
            >
              Rencana Perjalanan
            </button>

            <button
              onClick={handleVisitClick}
              disabled={hasVisited}
              className={`px-4 py-2 rounded-xl text-xs font-pixel font-bold flex items-center gap-1.5 transition-all cursor-pointer border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 ${
                hasVisited
                  ? 'bg-[#55C83F]/30 text-[#185B38] cursor-default opacity-80'
                  : 'bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38]'
              }`}
            >
              <CheckCircle2 size={14} />
              <span>{hasVisited ? 'Telah Dijelajahi (+25 XP)' : 'Kunjungi Spot (+25 XP & +10 Koin)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
