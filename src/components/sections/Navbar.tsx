import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X, Compass } from 'lucide-react';

interface NavbarProps {
  onScrollToHome: () => void;
  onScrollToMap: () => void;
  onScrollToActivities: () => void;
  onScrollToStories: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onScrollToHome,
  onScrollToMap,
  onScrollToActivities,
  onScrollToStories,
  isMuted,
  onToggleMute,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFF1C9] border-b-4 border-[#253D2C] shadow-[0_4px_0_0_#253D2C] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Pixel logo reading RUANGDESA */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onScrollToHome();
          }}
          className="flex items-center gap-2.5 text-[#253D2C] whitespace-nowrap shrink-0 group"
        >
          <div className="w-8 h-8 rounded-xl bg-[#55C83F] border-2 border-[#253D2C] text-[#185B38] flex items-center justify-center font-pixel text-xs font-bold shadow-[0_2px_0_0_#253D2C] group-hover:bg-[#75D94B] transition-colors">
            RD
          </div>
          <span className="font-pixel text-sm sm:text-base font-bold tracking-wider text-[#185B38]">
            RUANGDESA
          </span>
        </a>

        {/* Navigation links: Beranda, Jelajahi, Aktivitas, Cerita Desa */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-pixel font-bold text-[#253D2C]">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onScrollToHome();
            }}
            className="hover:text-[#185B38] transition-colors whitespace-nowrap shrink-0"
          >
            Beranda
          </a>
          <a
            href="#peta-desa"
            onClick={(e) => {
              e.preventDefault();
              onScrollToMap();
            }}
            className="hover:text-[#185B38] transition-colors whitespace-nowrap shrink-0"
          >
            Jelajahi
          </a>
          <a
            href="#aktivitas"
            onClick={(e) => {
              e.preventDefault();
              onScrollToActivities();
            }}
            className="hover:text-[#185B38] transition-colors whitespace-nowrap shrink-0"
          >
            Aktivitas
          </a>
          <a
            href="#cerita-desa"
            onClick={(e) => {
              e.preventDefault();
              onScrollToStories();
            }}
            className="hover:text-[#185B38] transition-colors whitespace-nowrap shrink-0"
          >
            Cerita Desa
          </a>
        </nav>

        {/* Action Zone: Sound toggle & Prominent Mulai Jelajah button */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Sound Toggle (disabled by default) */}
          <button
            onClick={onToggleMute}
            title={isMuted ? 'Nyalakan Musik & Efek Suara' : 'Bisukan Suara'}
            className={`p-2 rounded-xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer ${
              isMuted
                ? 'bg-[#E9E0B4] text-[#94A3B8]'
                : 'bg-[#FFD34F] text-[#78350F] hover:bg-[#FFE07D]'
            }`}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          {/* Prominent "Mulai Jelajah" button */}
          <button
            onClick={onScrollToMap}
            className="px-4 py-2 text-xs font-pixel font-bold uppercase tracking-wider text-[#185B38] bg-[#55C83F] hover:bg-[#75D94B] border-2 border-[#253D2C] rounded-xl transition-all shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <Compass size={14} />
            <span>Mulai Jelajah</span>
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#253D2C] hover:text-[#185B38] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-[#253D2C] bg-[#FFF9E6] px-4 pt-3 pb-6 space-y-3 font-pixel text-xs font-bold text-[#253D2C]">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onScrollToHome();
              setMobileMenuOpen(false);
            }}
            className="block py-2 hover:text-[#185B38]"
          >
            Beranda
          </a>
          <a
            href="#peta-desa"
            onClick={(e) => {
              e.preventDefault();
              onScrollToMap();
              setMobileMenuOpen(false);
            }}
            className="block py-2 hover:text-[#185B38]"
          >
            Jelajahi
          </a>
          <a
            href="#aktivitas"
            onClick={(e) => {
              e.preventDefault();
              onScrollToActivities();
              setMobileMenuOpen(false);
            }}
            className="block py-2 hover:text-[#185B38]"
          >
            Aktivitas
          </a>
          <a
            href="#cerita-desa"
            onClick={(e) => {
              e.preventDefault();
              onScrollToStories();
              setMobileMenuOpen(false);
            }}
            className="block py-2 hover:text-[#185B38]"
          >
            Cerita Desa
          </a>
        </div>
      )}
    </header>
  );
};
