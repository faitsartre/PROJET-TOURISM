import React, { useState } from 'react';
import { Language } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { HelpCircle, CheckCircle2, XCircle, Sparkles, Trophy, RotateCcw, ArrowRight } from 'lucide-react';

interface VillageQuizGameProps {
  language: Language;
  onRewardXp: (amount: number, activityId: string) => void;
  isRewardClaimed: boolean;
  onBack: () => void;
}

interface QuestionItem {
  id: number;
  question: { id: string; fr: string };
  options: { id: string; fr: string }[];
  correctIndex: number;
  explanation: { id: string; fr: string };
  destinationTag: string;
}

const QUIZ_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    destinationTag: 'Desa Wisata Gabugan',
    question: {
      id: 'Komoditas buah unggulan apakah yang menjadi ikon agrowisata utama Desa Wisata Gabugan di lereng Gunung Merapi?',
      fr: 'Quel fruit emblématique constitue l’attraction agrotouristique majeure du village de Gabugan ?',
    },
    options: [
      { id: 'Salak Pondoh Organik', fr: 'Le Salak Pondoh Biologique' },
      { id: 'Apel Malang Manis', fr: 'La Pomme Douce de Malang' },
      { id: 'Jeruk Keprok Bali', fr: 'La Mandarine de Bali' },
      { id: 'Durian Montong', fr: 'Le Durian Montong' },
    ],
    correctIndex: 0,
    explanation: {
      id: 'Kecamatan Turi di Sleman merupakan sentra penghasil salak pondoh termanis di Indonesia yang dibudidayakan secara organik.',
      fr: 'Le district de Turi à Sleman est réputé comme le berceau du salak pondoh le plus sucré d’Indonésie.',
    },
  },
  {
    id: 2,
    destinationTag: 'Pengilon Edupark',
    question: {
      id: 'Pemandangan gunung megah apakah yang menjadi latar belakang panorama utama di Pengilon Edupark Temanggung?',
      fr: 'Quelle montagne majestueuse forme le décor panoramique emblématique de Pengilon Edupark ?',
    },
    options: [
      { id: 'Gunung Bromo', fr: 'Le Mont Bromo' },
      { id: 'Gunung Sumbing', fr: 'Le Mont Sumbing' },
      { id: 'Gunung Rinjani', fr: 'Le Mont Rinjani' },
      { id: 'Gunung Krakatau', fr: 'Le Mont Krakatoa' },
    ],
    correctIndex: 1,
    explanation: {
      id: 'Pengilon Edupark di Bulu menawarkan gardu pandang dengan pemandangan dramatis deretan perbukitan berlatar Gunung Sumbing.',
      fr: 'Pengilon Edupark offre un belvédère surplombant les collines avec une vue saisissante sur le Mont Sumbing.',
    },
  },
  {
    id: 3,
    destinationTag: 'Desa Wisata Gabugan',
    question: {
      id: 'Dalam tradisi pertanian sawah Jawa, teknik menanam bibit padi dengan melangkah mundur disebut dengan istilah...',
      fr: 'Dans la tradition agricole javanaise, la méthode de repiquage du riz à reculons est appelée...',
    },
    options: [
      { id: 'Tandur (Tanam Mundur)', fr: 'Tandur (Planter à reculons)' },
      { id: 'Sambatan', fr: 'Sambatan (Entraide générale)' },
      { id: 'Wiwitan', fr: 'Wiwitan (Cérémonie de récolte)' },
      { id: 'Subak', fr: 'Subak (Irrigation balinaise)' },
    ],
    correctIndex: 0,
    explanation: {
      id: 'Tandur merupakan kependekan dari "tata karo mundur", teknik tradisional menanam bibit padi agar tidak menginjak bibit yang baru ditancapkan.',
      fr: 'Tandur signifie "planter en reculant", pour éviter d’écraser les jeunes pousses de riz fraîches.',
    },
  },
  {
    id: 4,
    destinationTag: 'Pengilon Edupark',
    question: {
      id: 'Kabupaten Temanggung sangat terkenal di Pulau Jawa sebagai salah satu sentra penghasil komoditas seduhan...',
      fr: 'Le district de Temanggung est réputé à travers Java pour sa production de...',
    },
    options: [
      { id: 'Kopi Robusta & Arabika Berkualitas', fr: 'Café Robusta & Arabica de Qualité' },
      { id: 'Cokelat Kakao Manis', fr: 'Chocolat Cacao Doux' },
      { id: 'Sari Apel Murni', fr: 'Jus de Pomme Pur' },
      { id: 'Teh Hijau Rendah Kafein', fr: 'Thé Vert Sans Caféine' },
    ],
    correctIndex: 0,
    explanation: {
      id: 'Temanggung terkenal sebagai penghasil biji kopi robusta lereng Sumbing yang beraroma harum dan disajikan di highland cafe Pengilon.',
      fr: 'Temanggung est renommé pour son café de terroir cultivé sur les versants fertiles du Mont Sumbing.',
    },
  },
  {
    id: 5,
    destinationTag: 'Budaya & Homestay',
    question: {
      id: 'Konsep menginap "Live-in" di Desa Wisata Gabugan memiliki arti utama bahwa wisatawan...',
      fr: 'Le concept de séjour "Live-in" au village de Gabugan signifie principalement que les visiteurs...',
    },
    options: [
      { id: 'Tinggal bersama keluarga warga dan menyatu dengan ritme desa', fr: 'Partagent le foyer des villageois et leur rythme de vie' },
      { id: 'Menginap di hotel bertingkat mewah tanpa interaksi warga', fr: 'Séjournent dans un hôtel moderne sans contact local' },
      { id: 'Hanya boleh berkunjung selama 15 menit', fr: 'Ne peuvent rester que 15 minutes' },
      { id: 'Wajib membawa tenda sendiri di lapangan terbuka', fr: 'Doivent camper seuls sur un terrain nu' },
    ],
    correctIndex: 0,
    explanation: {
      id: 'Konsep Live-in memposisikan tamu bukan sekadar penyewa kamar, melainkan sebagai saudara yang disambut hangat di pawon keluarga.',
      fr: 'Le Live-in intègre les voyageurs comme des proches accueillis avec générosité au sein des familles locales.',
    },
  },
];

export const VillageQuizGame: React.FC<VillageQuizGameProps> = ({
  language,
  onRewardXp,
  isRewardClaimed,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);

    if (idx === currentQ.correctIndex) {
      sfx.playMatchSuccess();
      setScore((s) => s + 1);
    } else {
      sfx.playRemove();
    }
  };

  const handleNext = () => {
    sfx.playClick();
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);
      sfx.playQuestComplete();
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
      onRewardXp(20, 'minigame_quiz');
    }
  };

  const handleRestart = () => {
    sfx.playClick();
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFF1C9] border-3 border-[#253D2C] shadow-[0_4px_0_0_#253D2C]">
        <div>
          <h3 className="font-pixel text-base font-bold text-[#185B38]">
            {t.quizGameTitle}
          </h3>
          <p className="text-xs text-[#253D2C] font-mono mt-0.5 font-medium">
            {t.quizGameDesc}
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-[#FFF9E6] border-2 border-[#253D2C] text-xs font-mono shadow-[0_2px_0_0_#253D2C]">
          <span className="text-[#253D2C] font-bold">{t.quizQuestionPrefix}: </span>
          <span className="text-[#185B38] font-bold font-pixel">
            {isFinished ? QUIZ_QUESTIONS.length : currentIndex + 1} / {QUIZ_QUESTIONS.length}
          </span>
        </div>
      </div>

      {!isFinished ? (
        <div className="bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_8px_0_0_#253D2C]">
          {/* Question Meta Tag */}
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-[#55C83F]/25 border border-[#253D2C] text-[#185B38] font-bold">
              ✦ {currentQ.destinationTag}
            </span>
            <span className="text-[#78350F] font-bold">Skor: {score}</span>
          </div>

          {/* Question Text */}
          <h4 className="font-pixel text-sm sm:text-base text-[#185B38] leading-relaxed">
            {currentQ.question[language]}
          </h4>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrect = idx === currentQ.correctIndex;
              const showResult = selectedAnswer !== null;

              let btnStyle = 'bg-[#FFF9E6] border-2 border-[#253D2C] hover:bg-[#FFFFFF] text-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5';
              if (showResult) {
                if (isCorrect) {
                  btnStyle = 'bg-[#55C83F] border-2 border-[#253D2C] text-[#185B38] font-bold shadow-[0_2px_0_0_#253D2C]';
                } else if (isSelected) {
                  btnStyle = 'bg-[#F07870]/30 border-2 border-[#D96546] text-[#D96546] font-bold';
                } else {
                  btnStyle = 'bg-[#E9E0B4]/60 border-2 border-[#253D2C]/40 text-[#253D2C]/50 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={showResult}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-2xl text-left flex items-center justify-between font-mono text-xs sm:text-sm transition-all cursor-pointer ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#FFD34F] border border-[#253D2C] text-[#78350F] font-pixel text-[11px] font-bold flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-medium">{opt[language]}</span>
                  </div>

                  {showResult && isCorrect && (
                    <CheckCircle2 size={18} className="text-[#185B38] shrink-0" />
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <XCircle size={18} className="text-[#D96546] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Banner after selecting */}
          {selectedAnswer !== null && (
            <div className="p-4 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] space-y-2 shadow-[0_2px_0_0_#253D2C] animate-in fade-in duration-200">
              <div className="flex items-center gap-2 text-xs font-mono font-bold">
                {selectedAnswer === currentQ.correctIndex ? (
                  <span className="text-[#185B38] flex items-center gap-1.5">
                    <CheckCircle2 size={16} /> {t.quizCorrect}
                  </span>
                ) : (
                  <span className="text-[#D96546] flex items-center gap-1.5">
                    <XCircle size={16} /> {t.quizIncorrect}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#253D2C] font-mono leading-relaxed font-medium">
                {currentQ.explanation[language]}
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-[0_3px_0_0_#253D2C] transition-all"
                >
                  <span>{currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Pertanyaan Berikutnya' : 'Lihat Hasil Kuis'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Finished Summary */
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FFF1C9] border-4 border-[#253D2C] text-center space-y-6 shadow-[0_8px_0_0_#253D2C] animate-in zoom-in-95">
          <div className="w-14 h-14 rounded-2xl bg-[#FFD34F] text-[#78350F] mx-auto flex items-center justify-center border-3 border-[#253D2C] shadow-[0_3px_0_0_#253D2C]">
            <Trophy size={28} />
          </div>

          <div className="space-y-1">
            <h4 className="font-pixel text-lg font-bold text-[#185B38]">
              {t.quizComplete}
            </h4>
            <p className="text-xs text-[#253D2C] font-mono font-medium">
              {t.quizCompleteDesc}
            </p>
          </div>

          <div className="inline-flex flex-col items-center p-4 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
            <span className="text-xs font-mono font-bold text-[#253D2C]">{t.quizScore}</span>
            <span className="font-pixel text-3xl font-black text-[#D96546] mt-1">
              {score} / {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#55C83F]/25 border-2 border-[#185B38] text-[#185B38] text-xs font-mono font-bold">
              <Sparkles size={15} className="text-[#D96546]" />
              <span>+20 XP Diperoleh!</span>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="px-6 py-3 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase cursor-pointer shadow-[0_3px_0_0_#253D2C] transition-all"
            >
              {t.playAgain}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
