import React, { useState } from 'react';
import { DestinationId, InventoryItem, ObjectCategory } from '../../types/village';
import { GABUGAN_INVENTORY, PENGILON_INVENTORY } from '../../data/destinationsData';
import { VillageObjectSvg } from '../pixel-sprites/VillageObjectSvg';
import { sfx } from '../../utils/sfx';
import { 
  Trash2, 
  Move, 
  X, 
  RotateCw,
  Check
} from 'lucide-react';

interface BuildInventoryProps {
  destinationId: DestinationId;
  selectedItem: InventoryItem | null;
  onSelectItem: (item: InventoryItem | null) => void;
  activeTool: 'place' | 'move' | 'delete' | null;
  onSelectTool: (tool: 'place' | 'move' | 'delete' | null) => void;
  selectedRotation: number;
  onRotateItem: () => void;
}

export const BuildInventory: React.FC<BuildInventoryProps> = ({
  destinationId,
  selectedItem,
  onSelectItem,
  activeTool,
  onSelectTool,
  selectedRotation,
  onRotateItem,
}) => {
  const [activeCategory, setActiveCategory] = useState<ObjectCategory | 'all'>('all');

  const destinationItems = destinationId === 'gabugan' ? GABUGAN_INVENTORY : PENGILON_INVENTORY;

  const filteredItems = destinationItems.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handleItemClick = (item: InventoryItem) => {
    onSelectItem(item);
    onSelectTool('place');
    sfx.playClick();
  };

  const handleToolClick = (tool: 'place' | 'move' | 'delete') => {
    if (activeTool === tool) {
      onSelectTool('place');
    } else {
      onSelectTool(tool);
      if (tool !== 'place') {
        onSelectItem(null);
      }
    }
    sfx.playClick();
  };

  return (
    <div className="w-full bg-[#FFF1C9] border-4 border-[#253D2C] rounded-2xl p-4 text-[#253D2C] shadow-[0_6px_0_0_#253D2C]">
      {/* Top Header: Destination Badge, Categories & Action Tools */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#253D2C]/20">
        <div className="flex items-center gap-2">
          <span className="font-pixel text-xs text-[#185B38] font-bold uppercase tracking-wider">
            INVENTARIS {destinationId === 'gabugan' ? 'DESA WISATA GABUGAN' : 'PENGILON EDUPARK'}
          </span>
          <span className="text-[11px] text-[#78350F] font-sans font-semibold hidden md:inline">
            · Kotak Bangun Pedesaan
          </span>
        </div>

        {/* Action Tools: Rotate, Move, Bulldozer */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
          {selectedItem?.canRotate && (
            <button
              onClick={() => {
                onRotateItem();
                sfx.playClick();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-pixel bg-[#78D5F0] hover:bg-[#39B9D0] border-2 border-[#253D2C] text-[#0C4A6E] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 cursor-pointer"
            >
              <RotateCw size={13} />
              <span>Putar</span>
            </button>
          )}

          <button
            onClick={() => handleToolClick('move')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-pixel border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer ${
              activeTool === 'move'
                ? 'bg-[#FFD34F] text-[#78350F]'
                : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-[#FFFFFF]'
            }`}
          >
            <Move size={13} />
            <span>Pindah</span>
          </button>

          <button
            onClick={() => handleToolClick('delete')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-pixel border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer ${
              activeTool === 'delete'
                ? 'bg-[#F07870] text-white'
                : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-[#FFFFFF]'
            }`}
          >
            <Trash2 size={13} />
            <span>Buldoser</span>
          </button>

          {(selectedItem || activeTool !== 'place') && (
            <button
              onClick={() => {
                onSelectItem(null);
                onSelectTool('place');
                sfx.playClick();
              }}
              title="Batal Pilih"
              className="p-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFFFFF] border-2 border-[#253D2C] text-[#253D2C] shadow-[0_2px_0_0_#253D2C] cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Selected Item Notification Banner */}
      {selectedItem && (
        <div className="my-2.5 px-3.5 py-2 rounded-xl bg-[#55C83F]/25 border-2 border-[#253D2C] text-[#185B38] text-xs flex flex-wrap items-center justify-between gap-2 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="font-pixel font-bold">SIAP DITEMPATKAN:</span>
            <span className="font-bold text-[#253D2C]">{selectedItem.name}</span>
            <span className="text-[#185B38] font-semibold">
              · Klik petak {selectedItem.allowedOnTerrain.join('/')} untuk meletakkan
            </span>
          </div>
          <div className="flex items-center gap-2">
            {selectedItem.canRotate && (
              <button
                onClick={() => {
                  onRotateItem();
                  sfx.playClick();
                }}
                className="text-[#0C4A6E] font-bold hover:underline text-xs flex items-center gap-1 cursor-pointer"
              >
                <RotateCw size={12} /> Putar
              </button>
            )}
            <button
              onClick={() => onSelectItem(null)}
              className="text-[#D96546] font-bold hover:underline text-xs cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Grid of Placeable Inventory Cards for Current Destination */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 pt-3 max-h-[230px] overflow-y-auto pr-1">
        {filteredItems.map((item) => {
          const isSelected = selectedItem?.id === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`p-2.5 rounded-xl border-3 border-[#253D2C] text-left flex flex-col items-center justify-between transition-all cursor-pointer relative group ${
                isSelected
                  ? 'bg-[#FFFFFF] shadow-[0_4px_0_0_#253D2C] ring-3 ring-[#55C83F] scale-[1.03]'
                  : 'bg-[#FFF9E6] hover:bg-[#FFFFFF] shadow-[0_3px_0_0_#253D2C] hover:-translate-y-0.5'
              }`}
            >
              {isSelected && (
                <div className="absolute top-1.5 right-1.5 bg-[#55C83F] border border-[#253D2C] text-[#185B38] rounded-full p-0.5 shadow-sm">
                  <Check size={11} strokeWidth={3} />
                </div>
              )}

              {/* Sprite Thumbnail Preview */}
              <div className="w-14 h-14 flex items-center justify-center overflow-hidden my-1">
                <div className="scale-75 origin-center">
                  <VillageObjectSvg type={item.id} rotation={isSelected ? selectedRotation : 0} />
                </div>
              </div>

              {/* Label */}
              <div className="w-full text-center mt-1">
                <div className="text-[11px] font-bold text-[#185B38] group-hover:text-[#253D2C] truncate">
                  {item.name}
                </div>
                <div className="text-[9px] text-[#78350F] font-semibold capitalize">
                  {item.category}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
