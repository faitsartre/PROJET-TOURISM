import React, { useState } from 'react';
import { Language } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { sfx } from '../../utils/sfx';
import { MemoryGame } from './MemoryGame';
import { GardenHarvestGame } from './GardenHarvestGame';
import { HiddenObjectsGame } from './HiddenObjectsGame';
import { VillageQuizGame } from './VillageQuizGame';
import { Gamepad2, ArrowLeft, Sparkles, Trophy, Play } from 'lucide-react';

interface MiniGamesArcadeProps {
  language: Language;
  onRewardXp: (amount: number, activityId: string) => void;
  rewardedActivities: Record<string, boolean>;
}

type ActiveGameId = 'memory' | 'garden' | 'explorer' | 'quiz' | null;

export const MiniGamesArcade: React.FC<MiniGamesArcadeProps> = ({
  language,
  onRewardXp,
  rewardedActivities,
}) => {
  const t = TRANSLATIONS[language];
  const [activeGame, setActiveGame] = useState<ActiveGameId>(null);

  const gamesList = [
    {
      id: 'memory' as ActiveGameId,
      title: t.memoryGameTitle,
      desc: t.memoryGameDesc,
      iconEmoji: '🎴',
      reward: '+20 XP',
      accentColor: 'from-amber-600 to-amber-900',
      badge: 'Game Memori',
      isCompleted: !!rewardedActivities['minigame_memory'],
    },
    {
      id: 'garden' as ActiveGameId,
      title: t.gardenGameTitle,
      desc: t.gardenGameDesc,
      iconEmoji: '🌱',
      reward: '+20 XP',
      accentColor: 'from-emerald-600 to-emerald-950',
      badge: 'Simulasi Kebun',
      isCompleted: !!rewardedActivities['minigame_garden'],
    },
    {
      id: 'explorer' as ActiveGameId,
      title: t.explorerGameTitle,
      desc: t.explorerGameDesc,
      iconEmoji: '🔍',
      reward: '+25 XP',
      accentColor: 'from-teal-600 to-teal-950',
      badge: 'Observasi Objek',
      isCompleted: !!rewardedActivities['minigame_explorer'],
    },
    {
      id: 'quiz' as ActiveGameId,
      title: t.quizGameTitle,
      desc: t.quizGameDesc,
      iconEmoji: '📜',
      reward: '+20 XP',
      accentColor: 'from-indigo-600 to-indigo-950',
      badge: 'Kuis Budaya',
      isCompleted: !!rewardedActivities['minigame_quiz'],
    },
  ];

  return (
    <div className="py-6 space-y-8">
      {/* If a game is active, render its screen with Back button */}
      {activeGame ? (
        <div className="space-y-6">
          <button
            onClick={() => {
              sfx.playClick();
              setActiveGame(null);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFF1C9] border-2 border-[#253D2C] text-xs font-mono font-bold text-[#185B38] hover:bg-[#FFFFFF] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>{t.backToArcade}</span>
          </button>

          {activeGame === 'memory' && (
            <MemoryGame
              language={language}
              onRewardXp={onRewardXp}
              isRewardClaimed={!!rewardedActivities['minigame_memory']}
              onBack={() => setActiveGame(null)}
            />
          )}

          {activeGame === 'garden' && (
            <GardenHarvestGame
              language={language}
              onRewardXp={onRewardXp}
              isRewardClaimed={!!rewardedActivities['minigame_garden']}
              onBack={() => setActiveGame(null)}
            />
          )}

          {activeGame === 'explorer' && (
            <HiddenObjectsGame
              language={language}
              onRewardXp={onRewardXp}
              isRewardClaimed={!!rewardedActivities['minigame_explorer']}
              onBack={() => setActiveGame(null)}
            />
          )}

          {activeGame === 'quiz' && (
            <VillageQuizGame
              language={language}
              onRewardXp={onRewardXp}
              isRewardClaimed={!!rewardedActivities['minigame_quiz']}
              onBack={() => setActiveGame(null)}
            />
          )}
        </div>
      ) : (
        /* Arcade Menu List */
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF1C9] border-2 border-[#253D2C] text-[#185B38] text-xs font-mono font-bold shadow-[0_2px_0_0_#253D2C]">
              <Gamepad2 size={14} className="text-[#D96546]" />
              <span>ARCADE PEDESAAN</span>
            </div>

            <h2 className="font-pixel text-2xl sm:text-3xl font-black text-[#185B38] tracking-wider">
              {t.miniGamesTitle}
            </h2>

            <p className="text-xs sm:text-sm text-[#253D2C] font-mono leading-relaxed font-medium">
              {t.miniGamesSubtitle}
            </p>
          </div>

          {/* 4 Arcade Cabinet Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {gamesList.map((game) => (
              <div
                key={game.id}
                onClick={() => {
                  sfx.playClick();
                  setActiveGame(game.id);
                }}
                className="group relative rounded-3xl border-4 border-[#253D2C] hover:border-[#185B38] bg-[#FFF1C9] p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer shadow-[0_8px_0_0_#253D2C] hover:shadow-[0_12px_0_0_#253D2C] hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <span className="text-3xl p-3 rounded-2xl bg-[#FFD34F] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
                      {game.iconEmoji}
                    </span>
                    <span className="text-[10px] font-pixel px-3 py-1 rounded-full bg-[#55C83F]/25 border border-[#253D2C] text-[#185B38] font-bold uppercase tracking-wider">
                      {game.badge}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h3 className="font-pixel text-base font-bold text-[#185B38] group-hover:text-[#253D2C] transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-xs text-[#253D2C]/90 font-mono mt-1.5 leading-relaxed font-medium">
                      {game.desc}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="pt-5 border-t-2 border-[#253D2C]/20 flex items-center justify-between mt-4">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#D96546]">
                    <Sparkles size={15} />
                    <span>{game.reward}</span>
                    {game.isCompleted && (
                      <span className="text-[10px] font-pixel bg-[#55C83F] text-[#185B38] px-2 py-0.5 rounded border border-[#253D2C] ml-1">
                        ✓ Selesai
                      </span>
                    )}
                  </div>

                  <button className="px-4 py-2 rounded-xl bg-[#55C83F] group-hover:bg-[#75D94B] text-[#185B38] font-pixel text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border-2 border-[#253D2C] shadow-[0_3px_0_0_#253D2C] transition-all">
                    <Play size={12} fill="currentColor" />
                    <span>{t.playGame}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
