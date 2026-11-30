import React, { useState } from 'react';
import { Check, Calendar, Users, ArrowRight, X, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { sfx } from '../../utils/sfx';

export const PackagesSection: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    guests: '2',
    date: '2026-10-25',
    notes: '',
  });

  const packages = [
    {
      id: 'day_tour',
      name: 'Paket Jelajah Sehari (One Day Eco-Tour)',
      tagline: 'Sempurna untuk kunjungan singkat akhir pekan bersama sahabat.',
      price: 'Rp 85.000',
      duration: '08:30 - 16:30 WIB (1 Hari)',
      features: [
        'Pemandu lokal warga desa',
        'Tiket masuk seluruh kawasan & sawah',
        'Secangkir kopi klotok & 2 pisang goreng tanduk',
        'Sewa kano sungai jernih (30 menit)',
        'Caping anyaman bambu souvenir',
      ],
      popular: false,
    },
    {
      id: 'live_in',
      name: 'Paket Live-In Homestay (2 Hari 1 Malam)',
      tagline: 'Tinggal bersama keluarga lokal, menyantap sarapan pawon, dan menyelami ritme desa.',
      price: 'Rp 280.000',
      duration: '2 Hari 1 Malam',
      features: [
        'Menginap di Homestay Warga (kamar bersih & nyaman)',
        '3x Makan hidangan tradisional rumahan',
        'Belajar karawitan gamelan di Omah Joglo',
        'Tracking pagi sawah terasering & memandikan kerbau',
        'Minuman wedang jahe & cemilan sore khas desa',
        'Fasilitas sepeda ontel keliling desa gratis',
      ],
      popular: true,
    },
    {
      id: 'workshop_tani',
      name: 'Paket Edukasi Tani & Kriya Kreatif',
      tagline: 'Ideal untuk rombongan keluarga, sekolah, dan pecinta lingkungan.',
      price: 'Rp 140.000',
      duration: '09:00 - 15:00 WIB',
      features: [
        'Praktik menanam padi & sistem irigasi subak',
        'Petik sayur organik 1 keranjang bawa pulang',
        'Lokakarya menganyam bambu atau membatik warna alam',
        'Makan siang prasmanan sego wiwit di tepi sawah',
        'Sertifikat petualang cilik ramah lingkungan',
      ],
      popular: false,
    },
  ];

  const handleOpenReserve = (pkgId: string) => {
    setSelectedPackage(pkgId);
    setReservationSuccess(false);
    sfx.playClick();
  };

  const handleSubmitReserve = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSuccess(true);
    sfx.playQuestComplete();
  };

  const currentPkg = packages.find((p) => p.id === selectedPackage);

  return (
    <section id="paket-kunjungan" className="py-12 md:py-16 bg-[#FFF9E6] text-[#253D2C] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-10 shadow-[0_8px_0_0_#253D2C] relative overflow-hidden">
      {/* Background subtle sprout pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 14px 14px, #55c83f 2px, transparent 2px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#55C83F]/25 border-2 border-[#253D2C] text-xs font-pixel font-bold text-[#185B38] uppercase tracking-wider mb-2 shadow-[0_2px_0_0_#253D2C]">
            <Sparkles size={13} className="text-[#319447]" />
            <span>PAKET KUNJUNGAN & LIVE-IN</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#185B38] tracking-tight">
            Pilih Pengalaman Desa Sesuai Waktu & Minatmu
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#253D2C] leading-relaxed font-medium">
            Semua biaya paket langsung disalurkan kembali kepada keluarga petani, perajin lokal, dan pemeliharaan lingkungan sungai desa secara transparan melalui BUMDes.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 border-3 border-[#253D2C] shadow-[0_6px_0_0_#253D2C] relative ${
                pkg.popular
                  ? 'bg-[#FFF1C9] ring-4 ring-[#55C83F]'
                  : 'bg-[#FFF1C9] hover:bg-white'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#55C83F] text-[#185B38] border-2 border-[#253D2C] font-pixel text-[10px] px-3.5 py-1 rounded-full uppercase tracking-wider font-bold shadow-[0_2px_0_0_#253D2C]">
                  Paling Diminati Pelancong
                </div>
              )}

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#185B38] mb-2 font-pixel">
                  {pkg.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#253D2C] mb-6 leading-relaxed font-mono font-medium">
                  {pkg.tagline}
                </p>

                {/* Price */}
                <div className="pb-6 mb-6 border-b-2 border-[#253D2C]/20">
                  <span className="text-3xl font-extrabold text-[#185B38] font-mono tracking-tight tabular-nums">
                    {pkg.price}
                  </span>
                  <span className="text-xs text-[#253D2C]/70 ml-1.5 font-bold font-mono">/ orang</span>
                  <div className="text-xs text-[#D96546] font-bold mt-1 flex items-center gap-1 font-mono">
                    <Clock size={13} />
                    <span>{pkg.duration}</span>
                  </div>
                </div>

                {/* Inclusions */}
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#253D2C] font-mono font-medium">
                      <Check size={16} className="text-[#319447] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleOpenReserve(pkg.id)}
                className={`w-full py-3 rounded-xl font-pixel font-bold text-xs uppercase tracking-wider transition-all cursor-pointer border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 ${
                  pkg.popular
                    ? 'bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38]'
                    : 'bg-[#FFD34F] hover:bg-[#FFE07D] text-[#78350F]'
                }`}
              >
                Reservasi Paket Ini
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Reservation Modal */}
      {selectedPackage && currentPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#253D2C]/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl shadow-[0_8px_0_0_#253D2C] overflow-hidden text-[#253D2C]">
            {/* Modal Header */}
            <div className="p-5 bg-[#FFF9E6] border-b-3 border-[#253D2C] flex items-center justify-between">
              <div>
                <span className="text-xs font-pixel text-[#185B38] font-bold uppercase">
                  SIMULASI RESERVASI
                </span>
                <h3 className="text-base font-bold text-[#185B38] mt-0.5">
                  {currentPkg.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPackage(null)}
                className="w-8 h-8 rounded-xl bg-[#FFF1C9] hover:bg-white text-[#253D2C] border-2 border-[#253D2C] flex items-center justify-center cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Form */}
            <div className="p-6 font-mono">
              {reservationSuccess ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#55C83F]/30 border-2 border-[#253D2C] text-[#185B38] flex items-center justify-center mx-auto shadow-[0_2px_0_0_#253D2C]">
                    <ShieldCheck size={28} />
                  </div>
                  <h4 className="text-lg font-bold text-[#185B38] font-pixel">
                    Rencana Kunjungan Terdaftar!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#253D2C] leading-relaxed max-w-sm mx-auto font-medium">
                    Terima kasih, <strong className="text-[#185B38]">{formData.name || 'Sobat Pelancong'}</strong>! Rincian reservasi untuk {formData.guests} orang pada tanggal {formData.date} telah dicatat dalam sistem simulasi RuangDesa.
                  </p>
                  <button
                    onClick={() => setSelectedPackage(null)}
                    className="mt-4 px-6 py-2.5 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] rounded-xl text-xs font-pixel font-bold uppercase shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 cursor-pointer"
                  >
                    Kembali ke Halaman
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitReserve} className="space-y-4">
                  <div>
                    <label className="block text-xs font-pixel font-bold text-[#185B38] mb-1">
                      Nama Kontak Pemesan
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Cth: Budi Santoso"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-pixel font-bold text-[#185B38] mb-1">
                        Jumlah Peserta
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                      >
                        <option value="1">1 Orang</option>
                        <option value="2">2 Orang</option>
                        <option value="4">4 Orang (Keluarga)</option>
                        <option value="8">8+ Orang (Rombongan)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-pixel font-bold text-[#185B38] mb-1">
                        Rencana Tanggal
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-pixel font-bold text-[#185B38] mb-1">
                      Catatan Tambahan / Preferensi
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Cth: Permintaan menu vegetarian, sewa sepeda tambahan..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5"
                    >
                      Konfirmasi Rencana Kunjungan
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
