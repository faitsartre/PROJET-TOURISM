import React, { useState } from 'react';
import { 
  MapTile, 
  MapMode, 
  TimeOfDay, 
  InventoryItem, 
  AttractionInfo, 
  Quest,
  DestinationId 
} from '../../types/village';
import { DESTINATIONS_META } from '../../data/destinationsData';
import { IsometricVillageMap } from '../map/IsometricVillageMap';
import { MapHud } from '../map/MapHud';
import { BuildInventory } from '../map/BuildInventory';
import { AttractionDetailModal } from '../map/AttractionDetailModal';
import { QuestModal } from '../map/QuestModal';
import { MascotDialogueModal } from '../map/MascotDialogueModal';
import { FavoritesDrawerModal } from '../map/FavoritesDrawerModal';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { MapPin, ExternalLink, ArrowLeftRight } from 'lucide-react';

interface VillageMapSectionProps {
  destinationId: DestinationId;
  onSwitchDestination: (destId: DestinationId) => void;
  tiles: MapTile[];
  setTiles: React.Dispatch<React.SetStateAction<MapTile[]>>;
  attractions: Record<string, AttractionInfo>;
  quests: Quest[];
  setQuests: React.Dispatch<React.SetStateAction<Quest[]>>;
  xp: number;
  addXp: (amount: number, reason?: string) => void;
  level: number;
  levelTitle: string;
  nextLevelXp: number;
  coins: number;
  addCoins: (amount: number) => void;
  happiness: number;
  favorites: string[];
  onToggleFavorite: (attractionId: string) => void;
  onRemoveFavorite: (attractionId: string) => void;
  onResetWorld: () => void;
  onViewPackages: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  playerProfile?: import('../../types/game').PlayerProfile;
}

export const VillageMapSection: React.FC<VillageMapSectionProps> = ({
  destinationId,
  onSwitchDestination,
  tiles,
  setTiles,
  attractions,
  quests,
  setQuests,
  xp,
  addXp,
  level,
  levelTitle,
  nextLevelXp,
  coins,
  addCoins,
  happiness,
  favorites,
  onToggleFavorite,
  onRemoveFavorite,
  onResetWorld,
  onViewPackages,
  isMuted,
  onToggleMute,
  playerProfile,
}) => {
  const currentMeta = DESTINATIONS_META[destinationId];

  // Modes & Tools
  const [mode, setMode] = useState<MapMode>('explore');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('pagi');
  const [selectedInventoryItem, setSelectedInventoryItem] = useState<InventoryItem | null>(null);
  const [activeTool, setActiveTool] = useState<'place' | 'move' | 'delete' | null>('place');
  const [selectedRotation, setSelectedRotation] = useState<number>(0);

  // Modals
  const [selectedAttraction, setSelectedAttraction] = useState<AttractionInfo | null>(null);
  const [isQuestModalOpen, setIsQuestModalOpen] = useState(false);
  const [isMascotModalOpen, setIsMascotModalOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);

  // Visited attractions set
  const [visitedAttractions, setVisitedAttractions] = useState<Set<string>>(() => new Set());

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Highlight target for guided quests
  const [highlightedTarget, setHighlightedTarget] = useState<{ x: number; y: number } | string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const completeOrProgressQuest = (questId: string, increment = 1) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === questId && !q.completed) {
          const newProgress = Math.min(q.maxProgress, q.progress + increment);
          const isNowComplete = newProgress >= q.maxProgress;

          if (isNowComplete) {
            addXp(q.xpReward, `Menyelesaikan misi: ${q.title}`);
            addCoins(q.coinReward);
            showToast(`Misi Selesai: +${q.xpReward} XP & +${q.coinReward} Koin!`);
            try {
              confetti({ particleCount: 50, spread: 70, origin: { y: 0.65 } });
            } catch {
              // ignore
            }
            return { ...q, progress: newProgress, completed: true };
          } else {
            return { ...q, progress: newProgress };
          }
        }
        return q;
      })
    );
  };

  // Place object logic
  const handlePlaceObject = (x: number, y: number, item: InventoryItem, rotation: number) => {
    setTiles((prev) =>
      prev.map((tile) => {
        if (tile.x === x && tile.y === y) {
          if (!item.allowedOnTerrain.includes(tile.terrain)) {
            showToast(`Elemen ini tidak dapat diletakkan di atas tanah ${tile.terrain}!`);
            sfx.playRemove();
            return tile;
          }

          sfx.playPlace();
          if (destinationId === 'gabugan') {
            completeOrProgressQuest('gabugan_q_arsitek', 1);
          } else {
            completeOrProgressQuest('pengilon_q_tata', 1);
          }
          addXp(15, `Menata ${item.name}`);
          addCoins(5);

          const newObj = {
            id: `obj_${item.id}_${Date.now()}`,
            type: item.id,
            name: item.name,
            category: item.category,
            rotation: rotation,
            attractionId: item.attractionTemplate ? item.attractionTemplate.id : undefined,
          };

          return {
            ...tile,
            object: newObj,
          };
        }
        return tile;
      })
    );
  };

  // Rotate placed object
  const handleRotatePlacedObject = (x: number, y: number) => {
    setTiles((prev) =>
      prev.map((tile) => {
        if (tile.x === x && tile.y === y && tile.object) {
          const currentRot = tile.object.rotation || 0;
          return {
            ...tile,
            object: {
              ...tile.object,
              rotation: (currentRot + 1) % 2,
            },
          };
        }
        return tile;
      })
    );
  };

  // Remove object logic
  const handleRemoveObject = (x: number, y: number) => {
    setTiles((prev) =>
      prev.map((tile) => {
        if (tile.x === x && tile.y === y) {
          return { ...tile, object: null };
        }
        return tile;
      })
    );
  };

  // Move object logic
  const handleMoveObject = (fromX: number, fromY: number, toX: number, toY: number) => {
    let movingObj: MapTile['object'] = null;

    const sourceTile = tiles.find((t) => t.x === fromX && t.y === fromY);
    if (sourceTile && sourceTile.object) {
      movingObj = sourceTile.object;
    }

    if (!movingObj) return;

    setTiles((prev) =>
      prev.map((tile) => {
        if (tile.x === fromX && tile.y === fromY) {
          return { ...tile, object: null };
        }
        if (tile.x === toX && tile.y === toY) {
          return { ...tile, object: movingObj };
        }
        return tile;
      })
    );

    showToast('Posisi objek berhasil dipindahkan!');
  };

  // Attraction inspection
  const handleOpenAttraction = (attraction: AttractionInfo) => {
    setSelectedAttraction(attraction);
    setHighlightedTarget(null);

    // Complete corresponding destination quest
    if (destinationId === 'gabugan') {
      if (attraction.id === 'gabugan_pendopo' || attraction.id === 'gabugan_homestay') {
        completeOrProgressQuest('gabugan_q_hidup', 1);
      }
      if (attraction.id === 'gabugan_salak') {
        completeOrProgressQuest('gabugan_q_salak', 1);
      }
      if (attraction.id === 'gabugan_sawah') {
        completeOrProgressQuest('gabugan_q_tani', 1);
      }
      if (attraction.id === 'gabugan_gamelan' || attraction.id === 'gabugan_batik') {
        completeOrProgressQuest('gabugan_q_budaya', 1);
      }
    } else {
      if (attraction.id === 'pengilon_gardu' || attraction.id === 'pengilon_taman') {
        completeOrProgressQuest('pengilon_q_rekreasi', 1);
      }
      if (attraction.id === 'pengilon_glamping') {
        completeOrProgressQuest('pengilon_q_glamping', 1);
      }
      if (attraction.id === 'pengilon_kolam') {
        completeOrProgressQuest('pengilon_q_kolam', 1);
      }
      if (attraction.id === 'pengilon_cafe') {
        completeOrProgressQuest('pengilon_q_kuliner', 1);
      }
    }
  };

  const handleVisitAttraction = (attractionId: string) => {
    if (!visitedAttractions.has(attractionId)) {
      setVisitedAttractions((prev) => new Set(prev).add(attractionId));
      addXp(25, 'Mengunjungi objek wisata');
      addCoins(10);
      showToast('Kunjungan dicatat! +25 XP & +10 Koin didapatkan.');
    }
  };

  const handleOpenMascot = () => {
    setIsMascotModalOpen(true);
    sfx.playClick();
  };

  // Handle tracking a quest
  const handleTrackQuest = (quest: Quest) => {
    if (quest.highlightTarget) {
      setHighlightedTarget(quest.highlightTarget);
      showToast(`Menandai lokasi misi: ${quest.title}`);
    }
  };

  return (
    <section id="peta-desa" className="py-10 md:py-16 bg-gradient-to-b from-[#4fa63f] via-[#55c83f] to-[#459b3c] text-[#253D2C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Destination Header Banner with Switcher in Warm Cream Panel */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-[#FFF1C9] border-4 border-[#253D2C] shadow-[0_6px_0_0_#253D2C]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#185B38] font-pixel mb-1.5 uppercase tracking-wider">
              <MapPin size={14} className="text-[#319447]" />
              <span>{currentMeta.location}</span>
              <span className="text-[#98613C]">·</span>
              <span className="text-[#D96546]">PETA PLAYABLE ISOMETRIK</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#185B38] tracking-tight">
              {currentMeta.name}
            </h2>

            <p className="mt-1.5 text-xs sm:text-sm text-[#253D2C] max-w-2xl leading-relaxed font-medium">
              {currentMeta.description}
            </p>
          </div>

          {/* Quick World Switcher Toggle Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => {
                const nextDest = destinationId === 'gabugan' ? 'pengilon' : 'gabugan';
                onSwitchDestination(nextDest);
                sfx.playClick();
              }}
              className="px-4 py-2.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-xs font-bold font-pixel text-[#185B38] border-2 border-[#253D2C] flex items-center gap-2 transition-all cursor-pointer shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5"
            >
              <ArrowLeftRight size={14} />
              <span>
                Ganti ke {destinationId === 'gabugan' ? 'Pengilon Edupark' : 'Desa Wisata Gabugan'}
              </span>
            </button>

            <a
              href={currentMeta.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] text-[#253D2C] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] transition-all"
              title="Buka Website Resmi Destinasi"
            >
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* HUD Toolbar */}
        <MapHud
          mode={mode}
          onModeChange={setMode}
          timeOfDay={timeOfDay}
          onTimeChange={(t) => {
            setTimeOfDay(t);
            sfx.playClick();
          }}
          xp={xp}
          level={level}
          levelTitle={levelTitle}
          nextLevelXp={nextLevelXp}
          coins={coins}
          happiness={happiness}
          favoritesCount={favorites.length}
          quests={quests}
          onOpenQuests={() => {
            setIsQuestModalOpen(true);
            sfx.playClick();
          }}
          onOpenFavorites={() => {
            setIsFavoritesModalOpen(true);
            sfx.playClick();
          }}
          onOpenEditor={() => {
            showToast('Data wisata terintegrasi dengan data resmi destinasi.');
          }}
          onResetVillage={() => {
            if (window.confirm(`Kembalikan peta ${currentMeta.name} ke tata letak awal?`)) {
              onResetWorld();
              sfx.playClick();
            }
          }}
          isMuted={isMuted}
          onToggleMute={onToggleMute}
        />

        {/* Isometric Canvas */}
        <IsometricVillageMap
          tiles={tiles}
          mode={mode}
          timeOfDay={timeOfDay}
          selectedInventoryItem={selectedInventoryItem}
          activeTool={activeTool}
          selectedRotation={selectedRotation}
          onRotateItem={() => setSelectedRotation((r) => (r + 1) % 2)}
          onTileClick={() => {}}
          onPlaceObject={handlePlaceObject}
          onRemoveObject={handleRemoveObject}
          onMoveObject={handleMoveObject}
          onRotatePlacedObject={handleRotatePlacedObject}
          attractions={attractions}
          onOpenAttraction={handleOpenAttraction}
          onOpenMascotDialogue={handleOpenMascot}
          highlightedTarget={highlightedTarget}
          playerAvatarId={playerProfile?.avatarId}
          playerOutfitColor={playerProfile?.outfitColor}
          playerNickname={playerProfile?.nickname}
        />

        {/* Build Mode Inventory Drawer customized for current destination */}
        {mode === 'build' && (
          <BuildInventory
            destinationId={destinationId}
            selectedItem={selectedInventoryItem}
            onSelectItem={setSelectedInventoryItem}
            activeTool={activeTool}
            onSelectTool={setActiveTool}
            selectedRotation={selectedRotation}
            onRotateItem={() => setSelectedRotation((r) => (r + 1) % 2)}
          />
        )}
      </div>

      {/* Floating Action Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-2xl border-2 border-slate-900 flex items-center gap-2 text-xs animate-in slide-in-from-bottom-3 duration-200">
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Attraction Info Modal */}
      <AttractionDetailModal
        attraction={selectedAttraction}
        onClose={() => setSelectedAttraction(null)}
        onVisit={handleVisitAttraction}
        hasVisited={selectedAttraction ? visitedAttractions.has(selectedAttraction.id) : false}
        isFavorite={selectedAttraction ? favorites.includes(selectedAttraction.id) : false}
        onToggleFavorite={onToggleFavorite}
        onViewPackages={onViewPackages}
      />

      {/* Quests Modal */}
      <QuestModal
        isOpen={isQuestModalOpen}
        onClose={() => setIsQuestModalOpen(false)}
        quests={quests}
        xp={xp}
        level={level}
        levelTitle={levelTitle}
        coins={coins}
        onTrackQuest={handleTrackQuest}
      />

      {/* Mascot Si Manis Dialogue Modal */}
      <MascotDialogueModal
        isOpen={isMascotModalOpen}
        onClose={() => setIsMascotModalOpen(false)}
      />

      {/* Favorites Drawer Modal */}
      <FavoritesDrawerModal
        isOpen={isFavoritesModalOpen}
        onClose={() => setIsFavoritesModalOpen(false)}
        favorites={favorites}
        attractions={attractions}
        onSelectAttraction={(attr) => {
          setSelectedAttraction(attr);
        }}
        onRemoveFavorite={onRemoveFavorite}
      />
    </section>
  );
};
