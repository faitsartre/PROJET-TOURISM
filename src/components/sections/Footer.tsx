import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onScrollToMap: () => void;
  onScrollToPackages: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToMap,
  onScrollToPackages,
}) => {
  return (
    <footer className="bg-[#253D2C] text-[#FFF1C9]/80 text-xs py-12 md:py-16 border-t-4 border-[#185B38] font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b-2 border-[#185B38]/60">
          {/* Col 1: Wordmark & Identity */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#55C83F] border border-[#253D2C] text-[#185B38] flex items-center justify-center font-pixel text-xs font-bold shadow-[0_2px_0_0_#185B38]">
                RD
              </span>
              <span className="text-base font-pixel font-bold text-[#FFF1C9] tracking-wider">
                RUANGDESA
              </span>
            </div>
            <p className="text-[#FFF1C9]/70 leading-relaxed text-xs font-medium">
              Platform desa wisata Nusantara berbasis peta isometrik pixel-art interaktif. Menghubungkan pelancong dengan kearifan alam, agrowisata, dan budaya lokal berkelanjutan.
            </p>
          </div>

          {/* Col 2: Navigation Mirror */}
          <div>
            <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#FFD34F] mb-3">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#peta-desa"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToMap();
                  }}
                  className="hover:text-[#55C83F] transition-colors"
                >
                  Peta Isometrik Interaktif
                </a>
              </li>
              <li>
                <a href="#daya-tarik" className="hover:text-[#55C83F] transition-colors">
                  Daya Tarik & Spot Wisata
                </a>
              </li>
              <li>
                <a href="#budaya-edukasi" className="hover:text-[#55C83F] transition-colors">
                  Budaya & Filosofi Kearifan
                </a>
              </li>
              <li>
                <a
                  href="#paket-kunjungan"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToPackages();
                  }}
                  className="hover:text-[#55C83F] transition-colors"
                >
                  Paket Kunjungan & Live-In
                </a>
              </li>
              <li>
                <a href="#panduan" className="hover:text-[#55C83F] transition-colors">
                  Panduan Pengunjung
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Pengelola BUMDes & Kontak */}
          <div>
            <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#FFD34F] mb-3">
              Sekretariat BUMDes
            </h4>
            <ul className="space-y-2 text-[#FFF1C9]/80">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-[#55C83F] shrink-0 mt-0.5" />
                <span>Balai Pertemuan Warga RuangDesa, Kawasan Agrowisata Lereng Nusantara</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-[#55C83F] shrink-0" />
                <span>halo@ruangdesa.id</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-[#55C83F] shrink-0" />
                <span>+62 812-3456-7890 (Layanan Warga)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Standar Pariwisata */}
          <div>
            <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#FFD34F] mb-3">
              Komitmen Desa
            </h4>
            <p className="text-[#FFF1C9]/70 leading-relaxed mb-3 font-medium">
              Menerapkan prinsip pariwisata berbasis masyarakat <em>(Community-Based Tourism)</em> yang mengutamakan kelestarian alam dan kesejahteraan warga desa.
            </p>
            <div className="text-[11px] text-[#55C83F] font-bold">
              ✦ Bebas Polusi · Ramah Anak · Berkelanjutan
            </div>
          </div>
        </div>

        {/* Bottom Bar: Quiet Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#FFF1C9]/60 text-[11px]">
          <div>
            &copy; 2026 RuangDesa. Des Potes-en-ciel.
          </div>
          <div className="flex items-center gap-4">
            <span>Desa Wisata Gabugan & Pengilon Edupark</span>
            <span>·</span>
            <span>Pixel Art RPG Aesthetic</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
