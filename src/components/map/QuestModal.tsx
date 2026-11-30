import React from 'react';
import { Quest } from '../../types/village';
import { X, CheckCircle2, Circle, Trophy, Sparkles, Navigation, Coins } from 'lucide-react';
import { sfx } from '../../utils/sfx';

interface QuestModalProps {
  isOpen: boolean;
  onClose: () => void;
  quests: Quest[];
  xp: number;
  level: number;
  levelTitle: string;
  coins: number;
  onTrackQuest: (quest: Quest) => void;
}

export const QuestModal: React.FC<QuestModalProps> = ({
  isOpen,
  onClose,
  quests,
  xp,
  level,
  levelTitle,
  coins,
  onTrackQuest,
}) => {
  if (!isOpen) return null;

  const completedCount = quests.filter((q) => q.completed).length;
  const isAllComplete = completedCount === quests.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#253D2C]/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl shadow-[0_8px_0_0_#253D2C] overflow-hidden text-[#253D2C] flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="p-4 md:p-5 bg-[#FFF9E6] border-b-3 border-[#253D2C] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FFD34F] border-2 border-[#253D2C] flex items-center justify-center shadow-[0_2px_0_0_#253D2C]">
              <Trophy size={18} className="text-[#78350F]" />
            </div>
            <div>
              <h3 className="font-pixel text-sm text-[#185B38] font-bold tracking-wider">
                MISI PETUALANG DESA
              </h3>
              <p className="text-xs text-[#253D2C]/80 font-mono font-medium">
                Klik misi untuk memandu lokasi & dapatkan reward XP + Koin
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              sfx.playClick();
            }}
            className="w-8 h-8 rounded-xl bg-[#FFF1C9] hover:bg-white text-[#253D2C] border-2 border-[#253D2C] flex items-center justify-center transition-all cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
          >
            <X size={16} />
          </button>
        </div>

        {/* Status Strip */}
        <div className="px-5 py-3 bg-[#FFF1C9] border-b-2 border-[#253D2C]/20 flex items-center justify-between text-xs shrink-0 font-mono">
          <div className="flex items-center gap-3">
            <span className="font-pixel text-[#185B38] font-bold">LV.{level}</span>
            <span className="text-[#253D2C] font-semibold">· {levelTitle}</span>
            <span className="text-[#78350F] font-bold flex items-center gap-1 bg-[#FFD34F] px-2 py-0.5 rounded-lg border border-[#253D2C]">
              <Coins size={12} /> {coins} Koin
            </span>
          </div>
          <div className="font-pixel text-[#185B38] font-bold tabular-nums">
            {completedCount}/{quests.length} Selesai
          </div>
        </div>

        {/* Quest List */}
        <div className="p-4 md:p-5 overflow-y-auto space-y-3">
          {quests.map((quest) => (
            <div
              key={quest.id}
              onClick={() => {
                if (!quest.completed) {
                  onTrackQuest(quest);
                  sfx.playClick();
                  onClose();
                }
              }}
              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer group shadow-[0_2px_0_0_#253D2C] ${
                quest.completed
                  ? 'bg-[#55C83F]/20 border-[#253D2C] text-[#253D2C]'
                  : 'bg-[#FFF9E6] border-[#253D2C] hover:bg-white text-[#253D2C] hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0">
                    {quest.completed ? (
                      <CheckCircle2 size={18} className="text-[#185B38]" />
                    ) : (
                      <Circle size={18} className="text-[#253D2C]/40 group-hover:text-[#55C83F]" />
                    )}
                  </div>
                  <div>
                    <h4
                      className={`text-xs md:text-sm font-bold flex items-center gap-2 ${
                        quest.completed ? 'text-[#185B38] line-through opacity-80' : 'text-[#253D2C]'
                      }`}
                    >
                      <span className="font-pixel">{quest.title}</span>
                      {!quest.completed && quest.maxProgress > 1 && (
                        <span className="text-[10px] bg-[#FFD34F] border border-[#253D2C] px-1.5 py-0.2 rounded font-mono font-bold text-[#78350F]">
                          {quest.progress}/{quest.maxProgress}
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-[#253D2C]/80 mt-1 leading-relaxed font-mono font-medium">
                      {quest.description}
                    </p>
                    {!quest.completed && quest.hint && (
                      <div className="text-[11px] text-[#185B38] mt-1.5 flex items-center gap-1 font-mono font-bold">
                        <Navigation size={12} className="shrink-0 text-[#39B9D0]" />
                        <span>Petunjuk: {quest.hint}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="shrink-0 flex flex-col items-end gap-1">
                  <span className="bg-[#55C83F] border border-[#253D2C] px-2 py-0.5 rounded-lg text-[#185B38] text-[11px] font-pixel font-bold whitespace-nowrap shadow-[0_1px_0_0_#253D2C]">
                    +{quest.xpReward} XP
                  </span>
                  <span className="text-[10px] text-[#78350F] font-mono font-bold">
                    +{quest.coinReward} Koin
                  </span>
                </div>
              </div>
            </div>
          ))}

          {isAllComplete && (
            <div className="p-4 rounded-2xl bg-[#55C83F]/30 border-2 border-[#253D2C] text-center shadow-[0_2px_0_0_#253D2C]">
              <Sparkles size={22} className="text-[#FFD34F] mx-auto mb-1" />
              <h4 className="font-pixel text-xs text-[#185B38] font-bold">
                SELAMAT! SEMUA MISI SELESAI
              </h4>
              <p className="text-xs font-mono text-[#253D2C] mt-1 font-medium">
                Anda telah resmi menjadi Duta Kehormatan RuangDesa! Teruslah menjelajah dan menata desa impian Anda.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FFF9E6] border-t-3 border-[#253D2C] text-center shrink-0">
          <button
            onClick={() => {
              onClose();
              sfx.playClick();
            }}
            className="w-full py-2.5 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] rounded-xl text-xs font-pixel font-bold uppercase tracking-wider shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
          >
            Tutup Buku Misi
          </button>
        </div>
      </div>
    </div>
  );
};
