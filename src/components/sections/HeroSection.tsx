import React from 'react';
import { Compass, BookOpen, Sparkles, MapPin, Play } from 'lucide-react';
import { sfx } from '../../utils/sfx';
import { VillageObjectSvg } from '../pixel-sprites/VillageObjectSvg';

interface HeroSectionProps {
  onScrollToMap: () => void;
  onScrollToExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToMap,
  onScrollToExplore,
}) => {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 bg-[#FFF9E6] text-[#253D2C] border-b-4 border-[#253D2C]">
      {/* Background Pixel Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #55c83f 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headline & Action CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#185B38] tracking-wider font-pixel bg-[#55C83F]/25 px-3.5 py-1.5 rounded-full border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#55C83F] border border-[#253D2C] animate-pulse" />
              <span>DUNIA PIXEL DESA WISATA NUSANTARA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#185B38] tracking-tight leading-[1.12] [text-wrap:balance]">
              Bangun Desamu. Temukan Ceritanya.
            </h1>

            <p className="text-base sm:text-lg text-[#253D2C] leading-relaxed max-w-xl font-medium">
              Jelajahi pesona desa wisata, temui cerita lokal, dan ciptakan perjalananmu sendiri. Masuki peta isometrik interaktif di mana kamu bisa menata rumah, menjelajahi sawah, dan merasakan hangatnya kearifan lokal.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  onScrollToMap();
                  sfx.playClick();
                }}
                className="px-6 py-3.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-3 border-[#253D2C] font-pixel font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_0_0_#253D2C] active:translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Play size={15} fill="currentColor" />
                <span>Mulai Petualangan</span>
              </button>

              <button
                onClick={() => {
                  onScrollToExplore();
                  sfx.playClick();
                }}
                className="px-6 py-3.5 rounded-xl bg-[#FFF1C9] hover:bg-white border-3 border-[#253D2C] text-[#253D2C] font-pixel font-bold text-xs sm:text-sm transition-all shadow-[0_4px_0_0_#253D2C] active:translate-y-0.5 cursor-pointer flex items-center gap-2"
              >
                <BookOpen size={15} />
                <span>Kenali Desa</span>
              </button>
            </div>

            {/* Quick Proof Strip */}
            <div className="pt-6 border-t-2 border-[#253D2C]/20 flex flex-wrap items-center gap-6 text-xs text-[#253D2C] font-mono font-bold">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[#185B38]">12×8</span>
                <span>Petak Isometrik Nyata</span>
              </div>
              <span className="text-[#253D2C]/40">·</span>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[#D96546]">XP & KOIN</span>
                <span>Misi Terintegrasi</span>
              </div>
              <span className="text-[#253D2C]/40">·</span>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-[#319447]">100%</span>
                <span>Kearifan Warga Lokal</span>
              </div>
            </div>
          </div>

          {/* Right Column: Charming Miniature Isometric Village Showcase Frame */}
          <div className="lg:col-span-5">
            <div 
              onClick={() => {
                onScrollToMap();
                sfx.playClick();
              }}
              className="relative bg-gradient-to-b from-[#78D5F0] via-[#BAE6FD] to-[#55C83F] border-4 border-[#253D2C] rounded-3xl p-6 shadow-[0_8px_0_0_#253D2C] overflow-hidden cursor-pointer group hover:-translate-y-1 transition-all duration-300"
            >
              {/* Play Badge */}
              <div className="absolute top-4 left-4 z-20 bg-[#FFF1C9] text-[#185B38] border-2 border-[#253D2C] font-pixel text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-[0_2px_0_0_#253D2C] font-bold">
                <Sparkles size={11} className="text-[#FFD34F]" />
                <span>PETA PLAYABLE</span>
              </div>

              {/* Click to Enter Prompt */}
              <div className="absolute bottom-4 right-4 z-20 bg-[#FFD34F] text-[#78350F] border-2 border-[#253D2C] font-pixel text-[10px] px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-[0_2px_0_0_#253D2C] group-hover:scale-105 transition-transform font-bold">
                <span>KLIK UNTUK MAIN ▶</span>
              </div>

              {/* Miniature Isometric Diorama Scene */}
              <div className="relative h-64 sm:h-72 w-full flex items-center justify-center">
                {/* Stepped green ground diamond */}
                <div 
                  className="relative w-64 h-36 transform rotate-x-60 -rotate-z-45 bg-[#75D94B] rounded-lg border-3 border-[#253D2C] group-hover:scale-105 transition-transform duration-500 shadow-md"
                >
                  {/* Miniature river strip */}
                  <div className="absolute inset-y-0 right-16 w-8 bg-[#39B9D0]" />
                </div>

                {/* Layered Sprites in isometric arrangement */}
                <div className="absolute z-10 -translate-y-4 -translate-x-8 scale-90 group-hover:scale-100 transition-transform">
                  <VillageObjectSvg type="rumah_warga" />
                </div>

                <div className="absolute z-10 translate-y-6 translate-x-12 scale-85 group-hover:scale-95 transition-transform">
                  <VillageObjectSvg type="balai_warga" />
                </div>

                <div className="absolute z-10 -translate-y-12 translate-x-10 scale-80">
                  <VillageObjectSvg type="sawah_padi" />
                </div>

                <div className="absolute z-10 translate-y-12 -translate-x-14 scale-75">
                  <VillageObjectSvg type="kebun_bunga" />
                </div>

                <div className="absolute z-20 translate-y-2 -translate-x-2 scale-75 animate-bounce">
                  <VillageObjectSvg type="maskot_kucing" />
                </div>
              </div>

              <div className="text-center pt-2 text-xs font-mono font-bold text-[#185B38] bg-[#FFF1C9]/80 rounded-lg py-1 border border-[#253D2C]/40">
                Lanskap Miniatur RuangDesa · Bebas Rancang & Jelajahi
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
