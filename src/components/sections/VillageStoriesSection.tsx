import React, { useState } from 'react';
import { 
  Clock, 
  MapPin, 
  ExternalLink, 
  Sparkles, 
  Trees, 
  Mountain, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { DESTINATIONS_META } from '../../data/destinationsData';
import { DestinationId } from '../../types/village';
import { sfx } from '../../utils/sfx';

interface VillageStoriesSectionProps {
  onScrollToPlan: () => void;
  onSelectDestinationMap: (destId: DestinationId) => void;
}

export const VillageStoriesSection: React.FC<VillageStoriesSectionProps> = ({
  onScrollToPlan,
  onSelectDestinationMap,
}) => {
  const [activeStoryTab, setActiveStoryTab] = useState<DestinationId>('gabugan');

  const gabuganItinerary = [
    {
      time: '08:00 WIB',
      title: 'Penyambutan Hangat di Pendopo Budaya',
      desc: 'Mencicipi teh melati sangrai arang dengan jadah tempe hangat khas lereng Merapi.',
    },
    {
      time: '09:00 WIB',
      title: 'Eksplorasi Kebun Salak Pondoh Organik',
      desc: 'Belajar teknik penyerbukan bunga salak dan memetik salak pondoh segar langsung dari pohon berduri.',
    },
    {
      time: '10:30 WIB',
      title: 'Turun ke Sawah & Belajar Tanam Padi',
      desc: 'Merasakan lembutnya lumpur sawah, belajar praktik tandur (tanam mundur), dan memandikan kerbau.',
    },
    {
      time: '12:30 WIB',
      title: 'Santap Siang Pawon Tradisional',
      desc: 'Menikmati hidangan nasi liwet, sayur lodeh, dan tahu tempe bacem di pawon rumah warga.',
    },
    {
      time: '14:00 WIB',
      title: 'Lokakarya Karawitan Gamelan & Batik',
      desc: 'Belajar memukul bilah saron gamelan perunggu dan mencanting batik mori motif daun salak.',
    },
    {
      time: '16:00 WIB',
      title: 'Susur Sungai Jernih & Sore di Homestay',
      desc: 'Menyeberang jembatan kayu, bermain air sungai yang bening, dan beristirahat di homestay asri.',
    },
  ];

  const pengilonItinerary = [
    {
      time: '08:00 WIB',
      title: 'Menyambut Udara Segar Perbukitan Bulu',
      desc: 'Tiba di kawasan sejuk Pengilon Edupark dengan latar megah pemandangan Gunung Sumbing.',
    },
    {
      time: '09:00 WIB',
      title: 'Panorama Pagi di Gardu Pandang Sumbing',
      desc: 'Mengabadikan foto lanskap dramatis deretan perbukitan hijau dan langit biru Temanggung.',
    },
    {
      time: '10:30 WIB',
      title: 'Rekreasi Air di Kolam Renang Keluarga',
      desc: 'Berenang dan bermain air jernih pegunungan bersama keluarga di kolam terbuka yang menyegarkan.',
    },
    {
      time: '12:30 WIB',
      title: 'Makan Siang & Seduhan Kopi di Highland Cafe',
      desc: 'Santap siang lezat dan menikmati aroma kopi robusta asli Temanggung di teras kayu kabin cafe.',
    },
    {
      time: '14:30 WIB',
      title: 'Jalan Santai Edukatif di Taman Bunga',
      desc: 'Menyusuri jalur setapak taman yang rapi, mengenal aneka tanaman hias, dan duduk di gazebo.',
    },
    {
      time: '16:30 WIB',
      title: 'Check-in Tenda Glamping Camp',
      desc: 'Menikmati matahari terbenam dari dek tenda glamping dan menyalakan lampu kemah hangat.',
    },
  ];

  return (
    <section id="cerita-desa" className="py-12 md:py-16 bg-[#FFF9E6] text-[#253D2C] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-10 shadow-[0_8px_0_0_#253D2C] relative overflow-hidden">
      {/* Background subtle sprout pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 14px 14px, #55c83f 2px, transparent 2px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Sub-section 1: Cerita dari Dua Destinasi */}
        <div className="space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#55C83F]/25 border-2 border-[#253D2C] text-xs font-pixel font-bold text-[#185B38] uppercase tracking-wider mb-2 shadow-[0_2px_0_0_#253D2C]">
              <Sparkles size={13} className="text-[#319447]" />
              <span>CERITA DARI DUA DESTINASI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#185B38] tracking-tight">
              Dua Karakter, Dua Tradisi, Satu Keindahan Nusantara
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#253D2C] leading-relaxed font-medium">
              Desa Wisata Gabugan dan Pengilon Edupark merupakan dua destinasi mandiri dengan jiwa yang berbeda: satu mengakar pada kearifan agrowisata budaya Jawa di Sleman, satu berpijak pada rekreasi alam perbukitan di Temanggung.
            </p>
          </div>

          {/* Destination Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            {/* Gabugan Card */}
            <div className="bg-[#FFF1C9] border-3 border-[#253D2C] rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_6px_0_0_#253D2C] hover:-translate-y-1 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-pixel font-bold text-[#185B38] bg-[#55C83F] px-3 py-1 rounded-full border border-[#253D2C]">
                  DESTINASI 01
                </span>
                <span className="text-xs font-mono font-bold text-[#78350F]">Turi, Sleman, D.I. Yogyakarta</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#185B38]">
                Desa Wisata Gabugan
              </h3>

              <p className="text-xs sm:text-sm text-[#253D2C] leading-relaxed font-mono font-medium">
                Di Gabugan, pariwisata adalah perjumpaan antar manusia. Wisatawan diajak menyelami denyut hidup petani salak pondoh, melangkah di pematang sawah, dan duduk bersila di pendopo mendengarkan denting gamelan yang menentramkan jiwa.
              </p>

              <div className="pt-3 border-t-2 border-[#253D2C]/20 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <button
                  onClick={() => {
                    onSelectDestinationMap('gabugan');
                    sfx.playClick();
                  }}
                  className="font-pixel font-bold text-[#185B38] hover:text-[#55C83F] flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Buka Peta Isometrik Gabugan</span>
                  <ArrowRight size={13} />
                </button>

                <a
                  href={DESTINATIONS_META.gabugan.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#78350F] font-bold hover:text-[#185B38] flex items-center gap-1"
                >
                  <span>Website Resmi</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Pengilon Edupark Card */}
            <div className="bg-[#FFF1C9] border-3 border-[#253D2C] rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_6px_0_0_#253D2C] hover:-translate-y-1 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-pixel font-bold text-[#0C4A6E] bg-[#78D5F0] px-3 py-1 rounded-full border border-[#253D2C]">
                  DESTINASI 02
                </span>
                <span className="text-xs font-mono font-bold text-[#0C4A6E]">Bulu, Temanggung, Jawa Tengah</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#0C4A6E]">
                Pengilon Edupark
              </h3>

              <p className="text-xs sm:text-sm text-[#253D2C] leading-relaxed font-mono font-medium">
                Pengilon Edupark memadukan kesegaran udara dataran tinggi dengan kenyamanan fasilitas rekreasi modern ramah keluarga. Menghadap lanskap megah Gunung Sumbing, tempat ini menawarkan glamping camp, kolam renang alami, cafe highland, dan ruang edukasi alam.
              </p>

              <div className="pt-3 border-t-2 border-[#253D2C]/20 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <button
                  onClick={() => {
                    onSelectDestinationMap('pengilon');
                    sfx.playClick();
                  }}
                  className="font-pixel font-bold text-[#0C4A6E] hover:text-[#39B9D0] flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Buka Peta Isometrik Pengilon</span>
                  <ArrowRight size={13} />
                </button>

                <a
                  href={DESTINATIONS_META.pengilon.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0C4A6E] font-bold hover:text-[#0284C7] flex items-center gap-1"
                >
                  <span>Website Smart Village</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-section 2: Contoh Itinerary 1 Hari Terpisah */}
        <div className="bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#253D2C] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#253D2C]/20 pb-4">
            <div>
              <span className="text-xs font-pixel text-[#D96546] font-bold uppercase tracking-wider">
                CONTOH RUTE JELAJAH 1 HARI
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#185B38] mt-1">
                Rekomendasi Waktu Kunjungan Lapangan
              </h3>
            </div>

            {/* Itinerary Switcher Tabs */}
            <div className="flex items-center p-1 bg-[#FFF9E6] rounded-2xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] shrink-0 font-pixel text-xs">
              <button
                onClick={() => {
                  setActiveStoryTab('gabugan');
                  sfx.playClick();
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  activeStoryTab === 'gabugan'
                    ? 'bg-[#55C83F] text-[#185B38] border border-[#253D2C] shadow-[0_2px_0_0_#253D2C]'
                    : 'text-[#253D2C] hover:text-[#185B38]'
                }`}
              >
                Rute Gabugan
              </button>
              <button
                onClick={() => {
                  setActiveStoryTab('pengilon');
                  sfx.playClick();
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  activeStoryTab === 'pengilon'
                    ? 'bg-[#78D5F0] text-[#0C4A6E] border border-[#253D2C] shadow-[0_2px_0_0_#253D2C]'
                    : 'text-[#253D2C] hover:text-[#0C4A6E]'
                }`}
              >
                Rute Pengilon
              </button>
            </div>
          </div>

          {/* Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono">
            {(activeStoryTab === 'gabugan' ? gabuganItinerary : pengilonItinerary).map((step, idx) => (
              <div
                key={idx}
                className="bg-[#FFF9E6] border-2 border-[#253D2C] rounded-2xl p-4 space-y-2 shadow-[0_2px_0_0_#253D2C]"
              >
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#D96546]">
                  <Clock size={13} />
                  <span>{step.time}</span>
                </div>
                <h4 className="text-sm font-bold text-[#185B38]">
                  {step.title}
                </h4>
                <p className="text-xs text-[#253D2C] leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t-2 border-[#253D2C]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
            <p className="text-xs text-[#253D2C]/80 max-w-lg font-medium">
              Jadwal di atas adalah rekomendasi waktu jelajah santai. Untuk pemesanan paket rombongan resmi, silakan hubungi pengelola resmi masing-masing destinasi.
            </p>

            <button
              onClick={onScrollToPlan}
              className="px-6 py-3 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              Rencanakan Kunjunganmu
            </button>
          </div>
        </div>

        {/* Sub-section 3: Official References and Visitor Guidance */}
        <div className="bg-[#FFF1C9] border-3 border-[#253D2C] rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_6px_0_0_#253D2C]">
          <div className="flex items-center gap-2 text-xs font-pixel font-bold text-[#185B38] uppercase">
            <BookOpen size={14} className="text-[#319447]" />
            <span>TRANSPARANSI DATA & SUMBER RESMI</span>
          </div>

          <h4 className="text-lg font-bold text-[#185B38] font-pixel">
            Keterhubungan dengan Kanal Informasi Destinasi Nyata
          </h4>

          <p className="text-xs sm:text-sm text-[#253D2C] font-mono leading-relaxed font-medium">
            Aplikasi RuangDesa menyajikan simulasi visual berbasis game indie untuk mengenalkan pengalaman berwisata secara menyenangkan. Informasi yang ditampilkan merujuk langsung pada kanal resmi masing-masing pengelola:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono">
            <a
              href={DESTINATIONS_META.gabugan.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-2xl hover:bg-white transition-all flex items-center justify-between group shadow-[0_2px_0_0_#253D2C]"
            >
              <div>
                <div className="text-xs font-bold text-[#185B38] group-hover:text-[#55C83F]">
                  Desa Wisata Gabugan Official
                </div>
                <div className="text-[11px] text-[#253D2C]/70 truncate max-w-[200px] font-semibold">
                  desawisatagabugan.com/en
                </div>
              </div>
              <ExternalLink size={16} className="text-[#253D2C] group-hover:text-[#185B38] shrink-0" />
            </a>

            <a
              href={DESTINATIONS_META.pengilon.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-2xl hover:bg-white transition-all flex items-center justify-between group shadow-[0_2px_0_0_#253D2C]"
            >
              <div>
                <div className="text-xs font-bold text-[#0C4A6E] group-hover:text-[#0284C7]">
                  Pengilon Edupark (Smart Village Temanggung)
                </div>
                <div className="text-[11px] text-[#253D2C]/70 truncate max-w-[200px] font-semibold">
                  smartvillage.temanggungkab.go.id
                </div>
              </div>
              <ExternalLink size={16} className="text-[#253D2C] group-hover:text-[#0C4A6E] shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
