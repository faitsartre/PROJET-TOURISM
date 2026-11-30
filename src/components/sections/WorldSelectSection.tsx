import React from 'react';
import { DestinationId } from '../../types/village';
import { DESTINATIONS_META } from '../../data/destinationsData';
import { VillageObjectSvg } from '../pixel-sprites/VillageObjectSvg';
import { sfx } from '../../utils/sfx';
import { 
  Compass, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Trophy, 
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

interface WorldSelectSectionProps {
  currentDestinationId: DestinationId;
  onSelectDestination: (destId: DestinationId) => void;
  gabuganProgress: number; // 0..100
  pengilonProgress: number; // 0..100
  gabuganBadgeEarned: boolean;
  pengilonBadgeEarned: boolean;
}

export const WorldSelectSection: React.FC<WorldSelectSectionProps> = ({
  currentDestinationId,
  onSelectDestination,
  gabuganProgress,
  pengilonProgress,
  gabuganBadgeEarned,
  pengilonBadgeEarned,
}) => {
  const gabuganMeta = DESTINATIONS_META.gabugan;
  const pengilonMeta = DESTINATIONS_META.pengilon;

  return (
    <section className="relative overflow-hidden pt-8 pb-14 md:pt-12 md:pb-18 bg-gradient-to-b from-[#FFF9E6]/95 via-[#EBF7E3]/80 to-[#4ea843]/30 text-[#253D2C] rounded-3xl border-4 border-[#253D2C] shadow-[0_8px_0_0_#253D2C] p-4 sm:p-8">
      {/* Background Pixel Daisy and Sprout Pattern */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 14px 16px, #55c83f 2px, transparent 2.5px), radial-gradient(circle at 36px 38px, #ffd34f 1.5px, transparent 2px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-7xl mx-auto space-y-8">
        {/* Hub Header in Cozy Farming RPG Style */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-pixel font-bold text-[#185B38] bg-[#FFF1C9] px-3.5 py-1.5 rounded-full border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#55C83F] border border-[#253D2C] animate-pulse" />
            <span>PILIH PETUALANGAN DESTINASI</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#185B38] tracking-tight leading-[1.12] drop-shadow-sm">
            DUA DESA. BANYAK CERITA.
          </h1>

          <p className="text-base sm:text-lg text-[#253D2C] font-medium leading-relaxed [text-wrap:balance]">
            Jelajahi budaya, alam, dan pengalaman lokal dalam satu petualangan pixel. Masuki dunia nyata <strong>Desa Wisata Gabugan</strong> di Sleman atau <strong>Pengilon Edupark</strong> di Temanggung melalui peta isometrik interaktif.
          </p>
        </div>

        {/* Two Large Interactive World Preview Cards in Warm Cream RPG Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* WORLD 01: DESA WISATA GABUGAN */}
          <div
            className={`rounded-3xl border-4 border-[#253D2C] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden shadow-[0_8px_0_0_#253D2C] ${
              currentDestinationId === 'gabugan'
                ? 'bg-[#FFF1C9] ring-4 ring-[#55C83F]'
                : 'bg-[#FFF9E6] hover:bg-[#FFF1C9]'
            }`}
          >
            {/* Active World Badge */}
            {currentDestinationId === 'gabugan' && (
              <div className="absolute top-4 right-4 bg-[#55C83F] text-[#185B38] border-2 border-[#253D2C] font-pixel text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-[0_2px_0_0_#253D2C]">
                <CheckCircle2 size={13} />
                <span>DUNIA AKTIF</span>
              </div>
            )}

            <div>
              {/* Card Header */}
              <div className="flex items-center gap-2 text-xs text-[#185B38] font-pixel font-bold">
                <span>WORLD 01</span>
                <span>·</span>
                <span className="flex items-center gap-1 text-[#78350F] font-sans font-semibold">
                  <MapPin size={13} className="text-[#319447]" />
                  {gabuganMeta.location}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#185B38] mt-1.5">
                {gabuganMeta.name}
              </h2>

              <p className="text-xs sm:text-sm font-bold text-[#D96546] mt-0.5">
                {gabuganMeta.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-[#253D2C] leading-relaxed mt-3 font-medium">
                {gabuganMeta.description}
              </p>

              {/* Diorama Preview Frame in Sunny Meadow Sky Colors */}
              <div className="my-6 relative h-44 sm:h-52 bg-gradient-to-b from-[#78D5F0] via-[#BAE6FD] to-[#55C83F] border-3 border-[#253D2C] rounded-2xl flex items-center justify-center overflow-hidden group shadow-[0_4px_0_0_#253D2C]">
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                  }}
                />

                {/* Layered Sprites representing Gabugan (Pendopo, Salak, Sawah) */}
                <div className="relative z-10 flex items-center justify-center scale-90 sm:scale-100 transition-transform group-hover:scale-105 duration-300">
                  <div className="-translate-x-14 -translate-y-2">
                    <VillageObjectSvg type="kebun_salak" />
                  </div>
                  <div className="z-10 -translate-y-4">
                    <VillageObjectSvg type="balai_warga" />
                  </div>
                  <div className="translate-x-14 translate-y-2">
                    <VillageObjectSvg type="sawah_padi" />
                  </div>
                </div>

                <div className="absolute bottom-2 left-3 bg-[#FFF1C9]/90 border border-[#253D2C] px-2 py-0.5 rounded text-[10px] font-pixel text-[#185B38] font-bold">
                  ✦ Agrowisata Salak & Budaya Lereng Merapi
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {gabuganMeta.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs bg-[#55C83F]/20 border border-[#253D2C] text-[#185B38] px-2.5 py-1 rounded-lg font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Progress & Action Button */}
            <div className="pt-4 border-t-2 border-[#253D2C]/20 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-[#253D2C]">
                  <Trophy size={15} className={gabuganBadgeEarned ? 'text-[#FFD34F]' : 'text-[#94A3B8]'} />
                  <span className="font-bold text-[#185B38]">{gabuganMeta.badgeTitle}</span>
                  {gabuganBadgeEarned && (
                    <span className="bg-[#FFD34F] text-[#78350F] border border-[#253D2C] font-pixel font-bold px-1.5 py-0.2 rounded text-[9px]">
                      TERKUMPUL
                    </span>
                  )}
                </div>
                <span className="font-pixel text-[#185B38] font-bold text-xs">
                  {gabuganProgress}% Jelajah
                </span>
              </div>

              <div className="w-full h-3 bg-[#E9E0B4] rounded-full overflow-hidden border-2 border-[#253D2C]">
                <div
                  className="h-full bg-gradient-to-r from-[#75D94B] to-[#55C83F] transition-all duration-300"
                  style={{ width: `${gabuganProgress}%` }}
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={() => {
                    onSelectDestination('gabugan');
                    sfx.playClick();
                  }}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold font-pixel uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border-3 border-[#253D2C] shadow-[0_4px_0_0_#253D2C] active:translate-y-0.5 ${
                    currentDestinationId === 'gabugan'
                      ? 'bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38]'
                      : 'bg-[#FFD34F] hover:bg-[#FFE07D] text-[#78350F]'
                  }`}
                >
                  <Compass size={16} />
                  <span>{currentDestinationId === 'gabugan' ? 'Lanjutkan Jelajah Gabugan' : 'Masuki Dunia Gabugan'}</span>
                  <ArrowRight size={15} />
                </button>

                <a
                  href={gabuganMeta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Kunjungi Website Resmi Desa Wisata Gabugan"
                  className="p-3 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] text-[#253D2C] border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] transition-all"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* WORLD 02: PENGILON EDUPARK */}
          <div
            className={`rounded-3xl border-4 border-[#253D2C] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden shadow-[0_8px_0_0_#253D2C] ${
              currentDestinationId === 'pengilon'
                ? 'bg-[#FFF1C9] ring-4 ring-[#78D5F0]'
                : 'bg-[#FFF9E6] hover:bg-[#FFF1C9]'
            }`}
          >
            {/* Active World Badge */}
            {currentDestinationId === 'pengilon' && (
              <div className="absolute top-4 right-4 bg-[#78D5F0] text-[#0C4A6E] border-2 border-[#253D2C] font-pixel text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-[0_2px_0_0_#253D2C]">
                <CheckCircle2 size={13} />
                <span>DUNIA AKTIF</span>
              </div>
            )}

            <div>
              {/* Card Header */}
              <div className="flex items-center gap-2 text-xs text-[#0C4A6E] font-pixel font-bold">
                <span>WORLD 02</span>
                <span>·</span>
                <span className="flex items-center gap-1 text-[#78350F] font-sans font-semibold">
                  <MapPin size={13} className="text-[#0284C7]" />
                  {pengilonMeta.location}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0C4A6E] mt-1.5">
                {pengilonMeta.name}
              </h2>

              <p className="text-xs sm:text-sm font-bold text-[#39B9D0] mt-0.5">
                {pengilonMeta.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-[#253D2C] leading-relaxed mt-3 font-medium">
                {pengilonMeta.description}
              </p>

              {/* Diorama Preview Frame with Mount Sumbing silhouette */}
              <div className="my-6 relative h-44 sm:h-52 bg-gradient-to-b from-[#78D5F0] via-[#BAE6FD] to-[#39B9D0] border-3 border-[#253D2C] rounded-2xl flex items-center justify-center overflow-hidden group shadow-[0_4px_0_0_#253D2C]">
                {/* Mount Sumbing pixel silhouette backdrop */}
                <div className="absolute inset-x-0 bottom-6 h-28 pointer-events-none opacity-40">
                  <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="w-full h-full">
                    <polygon points="0,120 80,40 180,10 260,60 400,120" fill="#0369A1" />
                    <polygon points="120,120 180,10 220,120" fill="#0284C7" opacity="0.6" />
                  </svg>
                </div>

                {/* Layered Sprites representing Pengilon Edupark (Glamping, Kolam, Cafe) */}
                <div className="relative z-10 flex items-center justify-center scale-90 sm:scale-100 transition-transform group-hover:scale-105 duration-300">
                  <div className="-translate-x-16 translate-y-3">
                    <VillageObjectSvg type="glamping_tent" />
                  </div>
                  <div className="z-10 -translate-y-2">
                    <VillageObjectSvg type="kolam_renang" />
                  </div>
                  <div className="translate-x-16 translate-y-1">
                    <VillageObjectSvg type="cafe_edupark" />
                  </div>
                </div>

                <div className="absolute bottom-2 left-3 bg-[#FFF1C9]/90 border border-[#253D2C] px-2 py-0.5 rounded text-[10px] font-pixel text-[#0C4A6E] font-bold">
                  ✦ Glamping & Rekreasi Berlatar Gn. Sumbing
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {pengilonMeta.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs bg-[#78D5F0]/25 border border-[#253D2C] text-[#0C4A6E] px-2.5 py-1 rounded-lg font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Progress & Action Button */}
            <div className="pt-4 border-t-2 border-[#253D2C]/20 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-[#253D2C]">
                  <Trophy size={15} className={pengilonBadgeEarned ? 'text-[#FFD34F]' : 'text-[#94A3B8]'} />
                  <span className="font-bold text-[#0C4A6E]">{pengilonMeta.badgeTitle}</span>
                  {pengilonBadgeEarned && (
                    <span className="bg-[#FFD34F] text-[#78350F] border border-[#253D2C] font-pixel font-bold px-1.5 py-0.2 rounded text-[9px]">
                      TERKUMPUL
                    </span>
                  )}
                </div>
                <span className="font-pixel text-[#0C4A6E] font-bold text-xs">
                  {pengilonProgress}% Jelajah
                </span>
              </div>

              <div className="w-full h-3 bg-[#E9E0B4] rounded-full overflow-hidden border-2 border-[#253D2C]">
                <div
                  className="h-full bg-gradient-to-r from-[#78D5F0] to-[#39B9D0] transition-all duration-300"
                  style={{ width: `${pengilonProgress}%` }}
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={() => {
                    onSelectDestination('pengilon');
                    sfx.playClick();
                  }}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold font-pixel uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border-3 border-[#253D2C] shadow-[0_4px_0_0_#253D2C] active:translate-y-0.5 ${
                    currentDestinationId === 'pengilon'
                      ? 'bg-[#78D5F0] hover:bg-[#39B9D0] text-[#0C4A6E]'
                      : 'bg-[#FFD34F] hover:bg-[#FFE07D] text-[#78350F]'
                  }`}
                >
                  <Compass size={16} />
                  <span>{currentDestinationId === 'pengilon' ? 'Lanjutkan Jelajah Pengilon' : 'Masuki Dunia Pengilon'}</span>
                  <ArrowRight size={15} />
                </button>

                <a
                  href={pengilonMeta.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Kunjungi Sumber Resmi Smart Village Kabupaten Temanggung"
                  className="p-3 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] text-[#253D2C] border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] transition-all"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
