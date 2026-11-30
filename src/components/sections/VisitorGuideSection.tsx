import React from 'react';
import { MapPin, Shield, CheckCircle, SunMedium } from 'lucide-react';

export const VisitorGuideSection: React.FC = () => {
  const guides = [
    {
      icon: MapPin,
      title: 'Akses & Rute Menuju Desa',
      items: [
        '35 menit dari Stasiun Kereta terdekat melalui jalur jalan kabupaten yang mulus.',
        'Tersedia shuttle angkutan desa ramah lingkungan dari terminal utama.',
        'Parkir kendaraan roda empat dan bus pariwisata berlokasi tepat di Balai Warga.',
      ],
    },
    {
      icon: Shield,
      title: 'Etika Bertamu & Tata Krama',
      items: [
        'Mengucapkan salam "Kulonuwun / Permisi" saat berpapasan dengan warga sepuh.',
        'Mengenakan busana yang santun dan nyaman untuk beraktivitas luar ruangan.',
        'Tidak membuang sampah sembarangan dan menjaga kemurnian aliran sungai desa.',
      ],
    },
    {
      icon: CheckCircle,
      title: 'Fasilitas Terpadu Desa',
      items: [
        'Koneksi internet WiFi gratis di area Balai Warga dan Warung Kopi Klotok.',
        'Penyewaan sepeda ontel tradisional untuk keliling pematang sawah.',
        'Musholla bersih dengan sumber air wudhu mata air pegunungan alami.',
      ],
    },
    {
      icon: SunMedium,
      title: 'Waktu Kunjungan Terbaik',
      items: [
        'Pagi hari (06:30 - 09:30 WIB) untuk menikmati kabut tipis dan udara sejuk persawahan.',
        'Sore hari (15:30 - 17:30 WIB) saat matahari terbenam memantul di air terasering.',
        'Musim panen raya berlangsung setiap bulan Mei dan Oktober setiap tahunnya.',
      ],
    },
  ];

  return (
    <section id="panduan" className="py-12 md:py-16 bg-[#FFF9E6] text-[#253D2C] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-10 shadow-[0_8px_0_0_#253D2C] relative overflow-hidden">
      {/* Background subtle sprout pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 14px 14px, #55c83f 2px, transparent 2px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#55C83F]/25 border-2 border-[#253D2C] text-xs font-pixel font-bold text-[#185B38] uppercase tracking-wider mb-2 shadow-[0_2px_0_0_#253D2C]">
            <span>PANDUAN & INFORMASI PRAKTIS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#185B38] tracking-tight">
            Persiapkan Perjalananmu Menuju RuangDesa
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#253D2C] leading-relaxed font-medium">
            Semua hal yang perlu kamu ketahui agar kunjunganmu nyaman, menghormati warga, dan memberi dampak positif bagi perekonomian lokal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((g, i) => {
            const Icon = g.icon;
            return (
              <div
                key={i}
                className="bg-[#FFF1C9] border-3 border-[#253D2C] rounded-3xl p-6 flex flex-col justify-between shadow-[0_6px_0_0_#253D2C] hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-[#55C83F] border-2 border-[#253D2C] text-[#185B38] flex items-center justify-center mb-4 shadow-[0_2px_0_0_#253D2C]">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-[#185B38] mb-3 font-pixel">
                    {g.title}
                  </h3>
                  <ul className="space-y-2 text-xs text-[#253D2C] font-mono leading-relaxed font-medium">
                    {g.items.map((it, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[#319447] font-bold shrink-0">✦</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
