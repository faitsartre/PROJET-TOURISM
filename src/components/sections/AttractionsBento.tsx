import React, { useState } from 'react';
import { AttractionInfo, DestinationId } from '../../types/village';
import { ArrowRight, Ticket, Sparkles, MapPin, ExternalLink } from 'lucide-react';
import { VillageObjectSvg } from '../pixel-sprites/VillageObjectSvg';

interface AttractionsBentoProps {
  attractions: Record<string, AttractionInfo>;
  onSelectAttraction: (attraction: AttractionInfo) => void;
  currentDestinationId: DestinationId;
}

export const AttractionsBento: React.FC<AttractionsBentoProps> = ({
  attractions,
  onSelectAttraction,
  currentDestinationId,
}) => {
  const [filterDest, setFilterDest] = useState<'all' | DestinationId>('all');

  const attractionList = Object.values(attractions).filter((item) => {
    if (filterDest === 'all') return true;
    return item.destinationId === filterDest;
  });

  const themeSpriteMap: Record<string, any> = {
    salak: 'kebun_salak',
    sawah: 'sawah_padi',
    balai: 'balai_warga',
    gamelan: 'area_gamelan',
    batik: 'lokakarya_batik',
    homestay: 'homestay',
    sungai: 'jembatan_kayu',
    glamping: 'glamping_tent',
    kolam: 'kolam_renang',
    cafe: 'cafe_edupark',
    gardu: 'gardu_pandang',
    bunga: 'kebun_bunga',
  };

  return (
    <section id="aktivitas" className="py-12 md:py-16 bg-[#FFF9E6] text-[#253D2C] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-10 shadow-[0_8px_0_0_#253D2C] relative overflow-hidden">
      {/* Background subtle sprout pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 14px 14px, #55c83f 2px, transparent 2px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#55C83F]/25 border-2 border-[#253D2C] text-xs font-pixel font-bold text-[#185B38] uppercase tracking-wider mb-2 shadow-[0_2px_0_0_#253D2C]">
              <Sparkles size={13} className="text-[#319447]" />
              <span>TEMUKAN AKTIVITAS & PENGALAMAN NYATA</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#185B38] tracking-tight">
              Aktivitas Berkelanjutan di Dua Destinasi
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#253D2C] leading-relaxed font-medium">
              Pilih aktivitas agrowisata budaya di Desa Wisata Gabugan atau rekreasi alam pegunungan di Pengilon Edupark. Klik kartu untuk melihat narasi dan sumber resmi.
            </p>
          </div>

          {/* Destination Filter Tabs */}
          <div className="flex items-center p-1 bg-[#FFF1C9] rounded-2xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] shrink-0 font-pixel text-xs">
            <button
              onClick={() => setFilterDest('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                filterDest === 'all'
                  ? 'bg-[#55C83F] text-[#185B38] border border-[#253D2C] shadow-[0_2px_0_0_#253D2C]'
                  : 'text-[#253D2C] hover:text-[#185B38]'
              }`}
            >
              Semua ({Object.keys(attractions).length})
            </button>
            <button
              onClick={() => setFilterDest('gabugan')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                filterDest === 'gabugan'
                  ? 'bg-[#55C83F] text-[#185B38] border border-[#253D2C] shadow-[0_2px_0_0_#253D2C]'
                  : 'text-[#253D2C] hover:text-[#185B38]'
              }`}
            >
              Gabugan
            </button>
            <button
              onClick={() => setFilterDest('pengilon')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                filterDest === 'pengilon'
                  ? 'bg-[#78D5F0] text-[#0C4A6E] border border-[#253D2C] shadow-[0_2px_0_0_#253D2C]'
                  : 'text-[#253D2C] hover:text-[#0C4A6E]'
              }`}
            >
              Pengilon
            </button>
          </div>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractionList.map((item) => {
            const spriteType = themeSpriteMap[item.imageTheme] || 'balai_warga';
            const isGabugan = item.destinationId === 'gabugan';

            return (
              <div
                key={item.id}
                onClick={() => onSelectAttraction(item)}
                className="bg-[#FFF1C9] border-3 border-[#253D2C] rounded-3xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-[0_6px_0_0_#253D2C] cursor-pointer group relative overflow-hidden"
              >
                {/* Sprite Preview in Corner */}
                <div className="absolute -right-2 -bottom-2 opacity-30 group-hover:opacity-60 transition-opacity pointer-events-none transform scale-90">
                  <VillageObjectSvg type={spriteType} />
                </div>

                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`font-pixel text-[9px] uppercase font-bold px-2.5 py-0.5 rounded-full border border-[#253D2C] ${
                        isGabugan
                          ? 'bg-[#55C83F] text-[#185B38]'
                          : 'bg-[#78D5F0] text-[#0C4A6E]'
                      }`}
                    >
                      {item.badge}
                    </span>

                    <span className="text-[#253D2C] font-mono font-bold text-[11px] flex items-center gap-1">
                      <MapPin size={11} className={isGabugan ? 'text-[#319447]' : 'text-[#0284C7]'} />
                      <span className="truncate max-w-[130px]">{item.destinationName}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#185B38] group-hover:text-[#253D2C] transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-xs text-[#253D2C] font-mono leading-relaxed line-clamp-3 font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Footer Meta */}
                <div className="relative z-10 pt-4 mt-4 border-t-2 border-[#253D2C]/20 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#253D2C]/70 text-[11px] font-semibold truncate max-w-[180px]">
                    {item.experienceType}
                  </span>

                  <div className="flex items-center gap-1 text-[#185B38] font-pixel text-xs font-bold group-hover:translate-x-1 transition-all">
                    <span>Periksa</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
