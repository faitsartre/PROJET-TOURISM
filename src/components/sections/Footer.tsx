import React from 'react';
import { GraduationCap, Users, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const creators = ['Fira', 'Aurum', 'Rara'];
  const contributions = [
    'Perancangan Desain Visual',
    'Penyusunan Materi & Isi',
    'Pemrograman Aplikasi',
    'Penataan Tata Letak Laman',
  ];

  return (
    <footer className="bg-[#253D2C] text-[#FFF1C9]/85 text-xs py-12 md:py-14 border-t-4 border-[#185B38] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b-2 border-[#185B38]/60">
          {/* Col 1: Brand & Academic Purpose */}
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#55C83F] border border-[#253D2C] text-[#185B38] flex items-center justify-center font-pixel text-xs font-bold shadow-[0_2px_0_0_#185B38]">
                RD
              </span>
              <span className="text-base font-pixel font-bold text-[#FFF1C9] tracking-wider">
                RUANGDESA
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#185B38]/70 border border-[#55C83F]/40 text-[#FFD34F] text-[11px] font-semibold">
              <GraduationCap size={14} className="text-[#55C83F] shrink-0" />
              <span>Proyek Akhir Mata Kuliah Tourisme</span>
            </div>
            <p className="text-[#FFF1C9]/80 leading-relaxed text-xs sm:text-[13px] max-w-md">
              Website ini dibuat dan digunakan secara khusus guna menyelesaikan proyek akhir mata kuliah <strong className="text-[#FFD34F] font-semibold">Tourisme</strong>. Seluruh elemen di dalamnya disusun sebagai karya tugas akhir pembelajaran pariwisata berbasis web interaktif.
            </p>
          </div>

          {/* Col 2: Creators */}
          <div className="space-y-3 md:col-span-4">
            <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#FFD34F] flex items-center gap-1.5">
              <Users size={14} className="text-[#55C83F]" />
              <span>Tim Penyusun</span>
            </h4>
            <p className="text-[#FFF1C9]/80 leading-relaxed text-xs sm:text-[13px]">
              Kami, <strong className="text-[#FFF1C9]">Fira</strong>, <strong className="text-[#FFF1C9]">Aurum</strong>, dan <strong className="text-[#FFF1C9]">Rara</strong>, menyelesaikan website ini bersama-sama secara kolaboratif dari tahap konsep hingga siap disajikan.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {creators.map((name) => (
                <span
                  key={name}
                  className="px-3 py-1 rounded-lg bg-[#FFF1C9] text-[#185B38] border-2 border-[#185B38] font-pixel text-[11px] font-bold shadow-[0_2px_0_0_#185B38]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Col 3: Collaborative Scope */}
          <div className="space-y-3 md:col-span-3">
            <h4 className="text-xs font-pixel font-bold uppercase tracking-wider text-[#FFD34F] flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#55C83F]" />
              <span>Dikerjakan Bersama</span>
            </h4>
            <ul className="space-y-2 text-[#FFF1C9]/80 text-xs sm:text-[13px]">
              {contributions.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-[#55C83F] font-bold">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#FFF1C9]/65 text-[11px]">
          <div>
            &copy; 2026 RuangDesa · Proyek Akhir Mata Kuliah Tourisme
          </div>
          <div>
            Disusun bersama oleh Fira, Aurum, dan Rara
          </div>
        </div>
      </div>
    </footer>
  );
};

