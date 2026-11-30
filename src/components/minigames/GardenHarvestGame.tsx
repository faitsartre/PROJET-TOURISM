import React, { useState } from 'react';
import { Language } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { Droplets, Sparkles, Check, RotateCcw, Sprout, Trophy } from 'lucide-react';

interface GardenHarvestGameProps {
  language: Language;
  onRewardXp: (amount: number, activityId: string) => void;
  isRewardClaimed: boolean;
  onBack: () => void;
}

type CropType = 'salak' | 'padi' | 'bunga' | 'sayur';
type GardenStage = 'empty' | 'planted' | 'watered' | 'growing' | 'ready' | 'harvested';

export const GardenHarvestGame: React.FC<GardenHarvestGameProps> = ({
  language,
  onRewardXp,
  isRewardClaimed,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedCrop, setSelectedCrop] = useState<CropType>('salak');
  const [stage, setStage] = useState<GardenStage>('empty');
  const [totalHarvests, setTotalHarvests] = useState(0);

  const crops = [
    {
      id: 'salak' as CropType,
      name: t.seedSalak,
      region: 'Gabugan, Sleman',
      color: '#78350f',
      accent: '#ca8a04',
      badge: 'Ikon Turi',
    },
    {
      id: 'padi' as CropType,
      name: t.seedPadi,
      region: 'Terasering Lereng Merapi',
      color: '#15803d',
      accent: '#84cc16',
      badge: 'Tradisi Tandur',
    },
    {
      id: 'bunga' as CropType,
      name: t.seedBunga,
      region: 'Pengilon Edupark',
      color: '#db2777',
      accent: '#f472b6',
      badge: 'Taman Asri',
    },
    {
      id: 'sayur' as CropType,
      name: t.seedSayur,
      region: 'Kebun Sayur Organik',
      color: '#059669',
      accent: '#34d399',
      badge: 'Bahan Pangan Sehat',
    },
  ];

  const handlePlant = () => {
    sfx.playPlace();
    setStage('planted');
  };

  const handleWater = () => {
    sfx.playClick();
    setStage('watered');

    // Automatically transition to growing and then ready
    setTimeout(() => {
      setStage('growing');
      sfx.playSelect();
    }, 700);

    setTimeout(() => {
      setStage('ready');
      sfx.playMatchSuccess();
    }, 1600);
  };

  const handleHarvest = () => {
    sfx.playHarvest();
    setStage('harvested');
    setTotalHarvests((h) => h + 1);

    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } catch {
      // ignore
    }

    onRewardXp(20, 'minigame_garden');
  };

  const handleResetPlot = () => {
    sfx.playClick();
    setStage('empty');
  };

  const currentCropObj = crops.find((c) => c.id === selectedCrop) || crops[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFF1C9] border-3 border-[#253D2C] shadow-[0_4px_0_0_#253D2C]">
        <div>
          <h3 className="font-pixel text-base font-bold text-[#185B38]">
            {t.gardenGameTitle}
          </h3>
          <p className="text-xs text-[#253D2C] font-mono mt-0.5 font-medium">
            {t.gardenGameDesc}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-[#FFF9E6] border-2 border-[#253D2C] text-xs font-mono shadow-[0_2px_0_0_#253D2C]">
            <span className="text-[#253D2C] font-bold">Total Panen: </span>
            <span className="text-[#185B38] font-bold font-pixel">{totalHarvests}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start max-w-4xl mx-auto">
        {/* Left Column: Crop Selector */}
        <div className="md:col-span-5 bg-[#FFF1C9] border-3 border-[#253D2C] rounded-2xl p-5 space-y-4 shadow-[0_6px_0_0_#253D2C]">
          <h4 className="font-pixel text-xs text-[#185B38] font-bold uppercase tracking-wide">
            {t.chooseCrop}
          </h4>

          <div className="space-y-2">
            {crops.map((crop) => {
              const isSelected = selectedCrop === crop.id;
              return (
                <button
                  key={crop.id}
                  disabled={stage !== 'empty' && stage !== 'harvested'}
                  onClick={() => {
                    setSelectedCrop(crop.id);
                    sfx.playSelect();
                  }}
                  className={`w-full p-3 rounded-xl border-2 text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#253D2C] bg-[#FFD34F] shadow-[0_3px_0_0_#253D2C]'
                      : 'border-[#253D2C]/40 bg-[#FFF9E6] hover:border-[#253D2C]'
                  } ${stage !== 'empty' && stage !== 'harvested' ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  <div className="space-y-0.5">
                    <p className="font-pixel text-xs font-bold text-[#253D2C]">{crop.name}</p>
                    <p className="text-[10px] font-mono font-bold text-[#185B38]">{crop.region}</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FFF1C9] border border-[#253D2C]/50 text-[#78350F]">
                    {crop.badge}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-3 rounded-xl bg-[#E9E0B4] border border-[#253D2C]/40 text-[11px] font-mono text-[#253D2C] leading-relaxed font-medium">
            ✦ Edukasi Tani: Belajar proses menanam dengan siklus tanah gembur alami tanpa pestisida kimia.
          </div>
        </div>

        {/* Right Column: Interactive Garden Plot Bed */}
        <div className="md:col-span-7 bg-[#FFF1C9] border-3 border-[#253D2C] rounded-2xl p-6 flex flex-col items-center justify-between min-h-[340px] space-y-6 text-center shadow-[0_6px_0_0_#253D2C]">
          {/* Status Label */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#253D2C] font-semibold bg-[#FFF9E6] px-3.5 py-1.5 rounded-full border border-[#253D2C]/30">
            <span className="w-2.5 h-2.5 rounded-full bg-[#55C83F] border border-[#253D2C] animate-pulse" />
            <span className="font-bold text-[#185B38] font-pixel text-[11px]">{currentCropObj.name}</span>
            <span>·</span>
            <span className="capitalize text-[#78350F]">
              {stage === 'empty' && 'Bedengan Siap Tanam'}
              {stage === 'planted' && 'Benih Tertanam (Perlu Air)'}
              {stage === 'watered' && 'Disiram Air Segar'}
              {stage === 'growing' && 'Tunas Mulai Bertumbuh...'}
              {stage === 'ready' && 'Matang & Siap Panen!'}
              {stage === 'harvested' && 'Hasil Panen Dipetik!'}
            </span>
          </div>

          {/* Garden Soil Mound Illustration */}
          <div className="relative w-64 h-48 flex items-center justify-center">
            {/* Soil Plot Base */}
            <svg width="220" height="120" viewBox="0 0 220 120" className="pixel-art overflow-visible" style={{ shapeRendering: 'crispEdges' }}>
              {/* Stepped fertile soil mound */}
              <ellipse cx="110" cy="90" rx="90" ry="25" fill="#4A1D2E" opacity="0.3" />
              <polygon points="110,40 190,75 110,105 30,75" fill="#98613C" stroke="#253D2C" strokeWidth="1" />
              <polygon points="30,75 110,105 110,115 30,85" fill="#7A4C2E" stroke="#253D2C" strokeWidth="1" />
              <polygon points="110,105 190,75 190,85 110,115" fill="#5C2438" stroke="#253D2C" strokeWidth="1" />

              {/* Moisture wet soil effect when watered */}
              {(stage === 'watered' || stage === 'growing' || stage === 'ready') && (
                <polygon points="110,45 180,75 110,100 40,75" fill="#4A1D2E" opacity="0.8" />
              )}
            </svg>

            {/* Plant Stage Sprites */}
            <div className="absolute inset-0 flex items-center justify-center -translate-y-4 pointer-events-none">
              {stage === 'empty' && (
                <div className="text-xs font-mono font-bold text-[#185B38] bg-[#FFF9E6] px-3 py-1 rounded-full border-2 border-[#253D2C]">
                  Tekan [Tanam Bibit] untuk mulai
                </div>
              )}

              {stage === 'planted' && (
                <div className="flex flex-col items-center animate-bounce">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#98613C] border-2 border-[#253D2C]" />
                  <span className="text-[10px] font-pixel text-[#78350F] font-bold mt-1">Benih</span>
                </div>
              )}

              {(stage === 'watered' || stage === 'growing') && (
                <div className="flex flex-col items-center animate-pulse">
                  <Sprout size={40} className="text-[#319447] drop-shadow" />
                  <span className="text-[10px] font-pixel text-[#185B38] font-bold mt-1">Tunas Hijau</span>
                </div>
              )}

              {stage === 'ready' && (
                <div className="flex flex-col items-center animate-bounce">
                  {selectedCrop === 'salak' && (
                    <div className="w-14 h-14 rounded-2xl bg-[#98613C] border-3 border-[#253D2C] flex items-center justify-center shadow-[0_4px_0_0_#253D2C] text-2xl">
                      🥥
                    </div>
                  )}
                  {selectedCrop === 'padi' && (
                    <div className="w-14 h-14 rounded-2xl bg-[#55C83F] border-3 border-[#253D2C] flex items-center justify-center shadow-[0_4px_0_0_#253D2C] text-2xl">
                      🌾
                    </div>
                  )}
                  {selectedCrop === 'bunga' && (
                    <div className="w-14 h-14 rounded-2xl bg-[#F07870] border-3 border-[#253D2C] flex items-center justify-center shadow-[0_4px_0_0_#253D2C] text-2xl">
                      🌸
                    </div>
                  )}
                  {selectedCrop === 'sayur' && (
                    <div className="w-14 h-14 rounded-2xl bg-[#75D94B] border-3 border-[#253D2C] flex items-center justify-center shadow-[0_4px_0_0_#253D2C] text-2xl">
                      🥬
                    </div>
                  )}
                  <span className="text-[11px] font-pixel text-[#D96546] font-bold mt-2">
                    Buah Ranum Siap Petik!
                  </span>
                </div>
              )}

              {stage === 'harvested' && (
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFD34F] text-[#78350F] border-3 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] flex items-center justify-center">
                    <Trophy size={24} />
                  </div>
                  <span className="text-[11px] font-pixel text-[#185B38] font-bold">
                    {t.harvestSuccess}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="w-full flex justify-center gap-3">
            {stage === 'empty' && (
              <button
                onClick={handlePlant}
                className="px-6 py-3 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider shadow-[0_3px_0_0_#253D2C] cursor-pointer transition-transform active:translate-y-0.5"
              >
                {t.gardenPlant}
              </button>
            )}

            {stage === 'planted' && (
              <button
                onClick={handleWater}
                className="px-6 py-3 rounded-xl bg-[#78D5F0] hover:bg-[#BAE6FD] text-[#0F4C6E] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider shadow-[0_3px_0_0_#253D2C] cursor-pointer flex items-center gap-2 transition-transform active:translate-y-0.5"
              >
                <Droplets size={16} />
                <span>{t.gardenWater}</span>
              </button>
            )}

            {(stage === 'watered' || stage === 'growing') && (
              <button
                disabled
                className="px-6 py-3 rounded-xl bg-[#E9E0B4] border-2 border-[#253D2C] text-[#7A4C2E] font-pixel text-xs font-bold cursor-not-allowed opacity-80"
              >
                {t.gardenWait}
              </button>
            )}

            {stage === 'ready' && (
              <button
                onClick={handleHarvest}
                className="px-8 py-3.5 rounded-xl bg-[#FFD34F] hover:bg-[#FFE07D] text-[#78350F] border-3 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider shadow-[0_4px_0_0_#253D2C] cursor-pointer flex items-center gap-2 animate-bounce"
              >
                <Sparkles size={16} />
                <span>{t.gardenHarvest}</span>
              </button>
            )}

            {stage === 'harvested' && (
              <button
                onClick={handleResetPlot}
                className="px-6 py-3 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider shadow-[0_3px_0_0_#253D2C] cursor-pointer flex items-center gap-2"
              >
                <RotateCcw size={15} />
                <span>Tanam Lagi</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
