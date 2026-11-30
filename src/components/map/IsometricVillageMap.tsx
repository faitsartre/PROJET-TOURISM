import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { MapTile, MapMode, TimeOfDay, InventoryItem, VillageObject, AttractionInfo } from '../../types/village';
import { AvatarId } from '../../types/game';
import { TerrainTileSvg } from '../pixel-sprites/TerrainTileSvg';
import { VillageObjectSvg } from '../pixel-sprites/VillageObjectSvg';
import { AvatarSprite } from '../character/AvatarSprite';
import { sfx } from '../../utils/sfx';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Sparkles,
  Info,
  Hammer,
  Trash2,
  Move,
  RotateCw
} from 'lucide-react';

interface IsometricVillageMapProps {
  tiles: MapTile[];
  mode: MapMode;
  timeOfDay: TimeOfDay;
  selectedInventoryItem: InventoryItem | null;
  activeTool: 'place' | 'move' | 'delete' | null;
  selectedRotation: number;
  onRotateItem: () => void;
  onTileClick: (tile: MapTile) => void;
  onPlaceObject: (x: number, y: number, item: InventoryItem, rotation: number) => void;
  onRemoveObject: (x: number, y: number) => void;
  onMoveObject: (fromX: number, fromY: number, toX: number, toY: number) => void;
  onRotatePlacedObject: (x: number, y: number) => void;
  attractions: Record<string, AttractionInfo>;
  onOpenAttraction: (attraction: AttractionInfo) => void;
  onOpenMascotDialogue: () => void;
  highlightedTarget?: { x: number; y: number } | string | null;
  playerAvatarId?: AvatarId;
  playerOutfitColor?: string;
  playerNickname?: string;
}

const TILE_WIDTH = 72;
const TILE_HEIGHT = 36;
const ELEVATION_STEP = 12;

export const IsometricVillageMap: React.FC<IsometricVillageMapProps> = ({
  tiles,
  mode,
  timeOfDay,
  selectedInventoryItem,
  activeTool,
  selectedRotation,
  onRotateItem,
  onTileClick,
  onPlaceObject,
  onRemoveObject,
  onMoveObject,
  onRotatePlacedObject,
  attractions,
  onOpenAttraction,
  onOpenMascotDialogue,
  highlightedTarget,
  playerAvatarId,
  playerOutfitColor,
  playerNickname,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Pan and Zoom
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  // Hovered tile
  const [hoveredTile, setHoveredTile] = useState<MapTile | null>(null);

  // Moving object state (first selection)
  const [movingSource, setMovingSource] = useState<{ x: number; y: number; object: VillageObject } | null>(null);

  // Selected tile in build mode for contextual actions (rotate, move, delete)
  const [selectedMapTile, setSelectedMapTile] = useState<MapTile | null>(null);

  // Subtle ambient walking villager along the path
  // Path waypoints in 12x8 grid: (2,2) -> (2,3) -> (2,4) -> (2,5) -> (3,5) -> (4,5) -> (5,5) -> (6,4) -> (7,4) -> (8,4) -> (9,4) -> (10,4)
  const pathWaypoints = useMemo(() => [
    { x: 2, y: 2 },
    { x: 2, y: 3 },
    { x: 2, y: 4 },
    { x: 2, y: 5 },
    { x: 3, y: 5 },
    { x: 4, y: 5 },
    { x: 5, y: 5 },
    { x: 6, y: 4 }, // bridge
    { x: 7, y: 4 },
    { x: 8, y: 4 },
    { x: 9, y: 4 },
    { x: 10, y: 4 },
  ], []);

  const [villagerStep, setVillagerStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVillagerStep((s) => (s + 1) % pathWaypoints.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [pathWaypoints.length]);

  // Center map on initial load
  const centerMap = useCallback(() => {
    if (!containerRef.current) return;
    const { clientWidth, clientHeight } = containerRef.current;
    // 12x8 center point
    setPan({
      x: clientWidth / 2 - 36,
      y: Math.max(clientHeight * 0.18, 70),
    });
    setZoom(clientWidth < 640 ? 0.78 : clientWidth < 1024 ? 0.95 : 1.1);
  }, []);

  useEffect(() => {
    centerMap();
    window.addEventListener('resize', centerMap);
    return () => window.removeEventListener('resize', centerMap);
  }, [centerMap]);

  // Dragging / Panning handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setPan({
        x: dragStartRef.current.panX + dx,
        y: dragStartRef.current.panY + dy,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      dragStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        panX: pan.x,
        panY: pan.y,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging && e.touches.length === 1) {
      const touch = e.touches[0];
      const dx = touch.clientX - dragStartRef.current.x;
      const dy = touch.clientY - dragStartRef.current.y;
      setPan({
        x: dragStartRef.current.panX + dx,
        y: dragStartRef.current.panY + dy,
      });
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Zoom controls
  const handleZoomIn = () => {
    setZoom((z) => Math.min(z + 0.15, 1.6));
    sfx.playClick();
  };

  const handleZoomOut = () => {
    setZoom((z) => Math.max(z - 0.15, 0.6));
    sfx.playClick();
  };

  // Tile Selection Logic
  const handleTileSelect = (tile: MapTile, e: React.MouseEvent) => {
    e.stopPropagation();
    onTileClick(tile);
    setSelectedMapTile(tile);

    // EXPLORE MODE
    if (mode === 'explore') {
      sfx.playClick();
      if (tile.object) {
        if (tile.object.type === 'maskot_kucing') {
          onOpenMascotDialogue();
          return;
        }
        if (tile.object.attractionId && attractions[tile.object.attractionId]) {
          onOpenAttraction(attractions[tile.object.attractionId]);
          return;
        }
      }
      return;
    }

    // BUILD MODE
    if (mode === 'build') {
      // 1. Bulldozer tool
      if (activeTool === 'delete') {
        if (tile.object) {
          onRemoveObject(tile.x, tile.y);
          sfx.playRemove();
          setSelectedMapTile(null);
        }
        return;
      }

      // 2. Move tool
      if (activeTool === 'move') {
        if (!movingSource) {
          if (tile.object) {
            setMovingSource({ x: tile.x, y: tile.y, object: tile.object });
            sfx.playClick();
          }
        } else {
          // Destination selected
          if (tile.x === movingSource.x && tile.y === movingSource.y) {
            setMovingSource(null);
            return;
          }
          if (tile.object) {
            // Cannot place on existing object
            sfx.playRemove();
            return;
          }
          onMoveObject(movingSource.x, movingSource.y, tile.x, tile.y);
          setMovingSource(null);
          setSelectedMapTile(null);
          sfx.playPlace();
        }
        return;
      }

      // 3. Placement tool
      if (selectedInventoryItem) {
        if (!tile.object) {
          onPlaceObject(tile.x, tile.y, selectedInventoryItem, selectedRotation);
        } else {
          sfx.playRemove();
        }
      }
    }
  };

  // Depth sorting: (x + y) * 10 + elevation
  const sortedTiles = useMemo(() => {
    return [...tiles].sort((a, b) => {
      const depthA = (a.x + a.y) * 10 + a.elevation;
      const depthB = (b.x + b.y) * 10 + b.elevation;
      return depthA - depthB;
    });
  }, [tiles]);

  // Lighting filter based on time of day
  const ambientOverlay = useMemo(() => {
    if (timeOfDay === 'senja') {
      return 'bg-amber-500/15 backdrop-brightness-95';
    }
    if (timeOfDay === 'malam') {
      return 'bg-indigo-950/40 backdrop-brightness-75';
    }
    return '';
  }, [timeOfDay]);

  // Villager current coordinates
  const currentVillagerPos = pathWaypoints[villagerStep] || pathWaypoints[0];
  const villagerScreenX = (currentVillagerPos.x - currentVillagerPos.y) * (TILE_WIDTH / 2);
  const villagerScreenY = (currentVillagerPos.x + currentVillagerPos.y) * (TILE_HEIGHT / 2);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[540px] md:h-[640px] bg-gradient-to-b from-[#69d945] via-[#55c83f] to-[#3ea02f] overflow-hidden select-none cursor-grab active:cursor-grabbing border-4 border-[#253D2C] rounded-2xl shadow-[0_8px_0_0_#253D2C]"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Meadow Pattern with Sunny daisy accents */}
      <div 
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 12px 16px, #ffffff 1.5px, transparent 2px), radial-gradient(circle at 12px 16px, #ffd34f 1px, transparent 1.5px), radial-gradient(circle at 28px 30px, #75d94b 2px, transparent 2.5px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Floating Mode HUD Pill */}
      <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2 pointer-events-none">
        <div className="bg-[#FFF1C9] border-2 border-[#253D2C] rounded-xl px-3.5 py-1.5 shadow-[0_3px_0_0_#253D2C] text-xs flex items-center gap-2 pointer-events-auto">
          <span className="font-pixel text-[#185B38] font-bold uppercase tracking-wide">
            {mode === 'explore' ? 'MODE JELAJAH' : 'MODE BANGUN'}
          </span>
          <span className="text-[#98613C]">·</span>
          <span className="text-[#98613C] font-semibold capitalize">
            {timeOfDay === 'pagi' && 'Pagi Cerah ☀️'}
            {timeOfDay === 'senja' && 'Senja Emas 🌅'}
            {timeOfDay === 'malam' && 'Malam Syahdu 🌙'}
          </span>
        </div>

        {hoveredTile && (
          <div className="hidden sm:flex bg-[#FFF1C9] border-2 border-[#253D2C] rounded-xl px-3 py-1.5 shadow-[0_3px_0_0_#253D2C] text-xs items-center gap-1.5 text-[#253D2C] pointer-events-auto">
            <span className="font-mono text-[#78350F]">({hoveredTile.x},{hoveredTile.y})</span>
            <span className="text-[#98613C]">·</span>
            <span className="font-bold text-[#185B38]">
              {hoveredTile.object ? hoveredTile.object.name : hoveredTile.terrain}
            </span>
            {hoveredTile.object?.attractionId && (
              <span className="text-[#B45309] font-bold flex items-center gap-1">
                <Sparkles size={11} /> Info Wisata
              </span>
            )}
          </div>
        )}
      </div>

      {/* Floating Contextual Selected Tile Panel in Build Mode */}
      {mode === 'build' && selectedMapTile?.object && (
        <div className="absolute top-4 right-16 z-20 bg-[#FFF1C9] border-2 border-[#253D2C] rounded-xl px-3.5 py-2 shadow-[0_4px_0_0_#253D2C] flex items-center gap-2 text-xs text-[#253D2C]">
          <span className="font-pixel font-bold text-[#185B38] truncate max-w-[140px]">
            {selectedMapTile.object.name}
          </span>
          <button
            onClick={() => {
              if (selectedMapTile.object) {
                onRotatePlacedObject(selectedMapTile.x, selectedMapTile.y);
                sfx.playClick();
              }
            }}
            title="Putar Orientasi Bangunan"
            className="p-1.5 rounded-lg bg-[#78D5F0] hover:bg-[#39B9D0] text-[#0C4A6E] border-2 border-[#253D2C] cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
          >
            <RotateCw size={14} />
          </button>
          <button
            onClick={() => {
              onRemoveObject(selectedMapTile.x, selectedMapTile.y);
              sfx.playRemove();
              setSelectedMapTile(null);
            }}
            title="Hapus Objek"
            className="p-1.5 rounded-lg bg-[#F07870] hover:bg-[#E0564C] text-white border-2 border-[#253D2C] cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}

      {/* Zoom and Map Controls */}
      <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
        <button
          onClick={handleZoomIn}
          title="Perbesar Peta"
          className="w-10 h-10 rounded-xl bg-[#FFF1C9] hover:bg-[#FFF9E6] border-2 border-[#253D2C] text-[#253D2C] hover:text-[#185B38] flex items-center justify-center shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer font-bold"
        >
          <ZoomIn size={17} />
        </button>
        <button
          onClick={handleZoomOut}
          title="Perkecil Peta"
          className="w-10 h-10 rounded-xl bg-[#FFF1C9] hover:bg-[#FFF9E6] border-2 border-[#253D2C] text-[#253D2C] hover:text-[#185B38] flex items-center justify-center shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer font-bold"
        >
          <ZoomOut size={17} />
        </button>
        <button
          onClick={centerMap}
          title="Pusatkan Tampilan Peta"
          className="w-10 h-10 rounded-xl bg-[#FFF1C9] hover:bg-[#FFF9E6] border-2 border-[#253D2C] text-[#253D2C] hover:text-[#185B38] flex items-center justify-center shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer font-bold"
        >
          <Maximize2 size={17} />
        </button>
      </div>

      {/* Instruction Badge at Bottom Left */}
      <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
        <div className="bg-[#FFF1C9] border-2 border-[#253D2C] rounded-xl px-3.5 py-1.5 text-xs text-[#253D2C] shadow-[0_3px_0_0_#253D2C] flex items-center gap-2">
          {mode === 'explore' ? (
            <>
              <Info size={14} className="text-[#185B38] shrink-0" />
              <span className="font-medium">Klik rumah, warung, atau kebun untuk membaca informasi desa</span>
            </>
          ) : (
            <>
              <Hammer size={14} className="text-[#D96546] shrink-0" />
              <span className="font-medium">
                {activeTool === 'delete' && 'Klik objek di peta untuk membongkar'}
                {activeTool === 'move' && (!movingSource ? 'Klik objek yang ingin dipindah' : 'Klik petak tujuan')}
                {activeTool === 'place' && (selectedInventoryItem ? `Klik petak untuk menempatkan ${selectedInventoryItem.name}` : 'Pilih elemen dari panel inventaris di bawah')}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Main Isometric Stage Container */}
      <div
        className="absolute inset-0 origin-top-left transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          willChange: 'transform',
        }}
      >
        {sortedTiles.map((tile) => {
          const screenX = (tile.x - tile.y) * (TILE_WIDTH / 2);
          const screenY = (tile.x + tile.y) * (TILE_HEIGHT / 2) - tile.elevation * ELEVATION_STEP;

          const isHovered = hoveredTile?.x === tile.x && hoveredTile?.y === tile.y;
          const isMoveSelected = movingSource?.x === tile.x && movingSource?.y === tile.y;
          const isTileSelected = selectedMapTile?.x === tile.x && selectedMapTile?.y === tile.y;

          // Check if this tile is the quest highlighted target
          const isQuestTarget =
            (typeof highlightedTarget === 'object' && highlightedTarget?.x === tile.x && highlightedTarget?.y === tile.y) ||
            (typeof highlightedTarget === 'string' && tile.object?.attractionId === highlightedTarget);

          return (
            <div
              key={`${tile.x}-${tile.y}`}
              onClick={(e) => handleTileSelect(tile, e)}
              onMouseEnter={() => setHoveredTile(tile)}
              onMouseLeave={() => setHoveredTile((h) => (h?.x === tile.x && h?.y === tile.y ? null : h))}
              className="absolute group cursor-pointer"
              style={{
                left: `${screenX}px`,
                top: `${screenY}px`,
                width: `${TILE_WIDTH}px`,
                height: `${TILE_HEIGHT + 24}px`,
                zIndex: (tile.x + tile.y) * 10 + tile.elevation,
              }}
            >
              {/* Base Isometric Terrain Tile */}
              <TerrainTileSvg
                terrain={tile.terrain}
                elevation={tile.elevation}
                width={TILE_WIDTH}
                height={TILE_HEIGHT}
                isHovered={isHovered}
                isSelected={isMoveSelected || isTileSelected}
              />

              {/* Quest Target Beacon Pulse Ring */}
              {isQuestTarget && (
                <div
                  className="absolute pointer-events-none animate-ping rounded-full border-2 border-amber-400 bg-amber-400/20"
                  style={{
                    left: `${TILE_WIDTH / 2 - 20}px`,
                    top: `${TILE_HEIGHT / 2 - 10}px`,
                    width: '40px',
                    height: '20px',
                    zIndex: (tile.x + tile.y) * 10 + tile.elevation + 1,
                  }}
                />
              )}

              {/* Object Layered on Tile */}
              {tile.object && (
                <div
                  className="absolute pointer-events-none transition-transform duration-150 ease-out"
                  style={{
                    left: '50%',
                    bottom: `${TILE_HEIGHT / 2}px`,
                    transform: `translate(-50%, 0) ${isHovered && mode === 'explore' ? 'scale(1.08) translateY(-3px)' : ''}`,
                    zIndex: (tile.x + tile.y) * 10 + tile.elevation + 2,
                  }}
                >
                  <VillageObjectSvg type={tile.object.type} rotation={tile.object.rotation || 0} />

                  {/* Attraction Beacon Badge on Tourist Spots in Explore Mode */}
                  {mode === 'explore' && tile.object.attractionId && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[#FFD34F] text-[#78350F] border-2 border-[#253D2C] font-pixel font-bold px-2 py-0.5 rounded shadow-[0_2px_0_0_#253D2C] text-[9px] whitespace-nowrap animate-bounce">
                      <span>✦</span>
                      <span>Info</span>
                    </div>
                  )}

                  {/* Mascot Speech Heart */}
                  {mode === 'explore' && tile.object.type === 'maskot_kucing' && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F07870] text-white font-pixel font-bold px-2 py-0.5 rounded-full border border-[#253D2C] shadow-[0_2px_0_0_#253D2C] text-[9px] whitespace-nowrap animate-pulse">
                      <span>Sapa Aku!</span>
                    </div>
                  )}
                </div>
              )}

              {/* Placement Preview when Hovering with Selected Item in Build Mode */}
              {mode === 'build' && activeTool === 'place' && selectedInventoryItem && isHovered && !tile.object && (
                <div
                  className="absolute pointer-events-none opacity-60"
                  style={{
                    left: '50%',
                    bottom: `${TILE_HEIGHT / 2}px`,
                    transform: 'translate(-50%, 0)',
                    zIndex: (tile.x + tile.y) * 10 + tile.elevation + 3,
                  }}
                >
                  <VillageObjectSvg type={selectedInventoryItem.id} rotation={selectedRotation} />
                </div>
              )}
            </div>
          );
        })}

        {/* Walking/Exploring Player Avatar Sprite with nametag */}
        <div
          className="absolute pointer-events-none transition-all duration-1000 ease-in-out flex flex-col items-center"
          style={{
            left: `${villagerScreenX + TILE_WIDTH / 2}px`,
            top: `${villagerScreenY + TILE_HEIGHT / 2 - 14}px`,
            transform: 'translate(-50%, -100%)',
            zIndex: (currentVillagerPos.x + currentVillagerPos.y) * 10 + 4,
          }}
        >
          {playerNickname && (
            <div className="px-2 py-0.5 rounded bg-[#FFF1C9] border-2 border-[#253D2C] text-[9px] font-pixel text-[#185B38] font-bold shadow-[0_2px_0_0_#253D2C] mb-0.5 whitespace-nowrap">
              {playerNickname}
            </div>
          )}
          <AvatarSprite
            avatarId={playerAvatarId || 'avatar_1'}
            customOutfitColor={playerOutfitColor}
            size="sm"
            isAnimated={true}
          />
        </div>
      </div>

      {/* Atmospheric Filter */}
      <div className={`absolute inset-0 pointer-events-none transition-colors duration-500 ${ambientOverlay}`} />
    </div>
  );
};
