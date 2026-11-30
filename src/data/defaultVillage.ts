import { 
  ALL_ATTRACTIONS, 
  GABUGAN_QUESTS, 
  PENGILON_QUESTS, 
  GABUGAN_INVENTORY, 
  PENGILON_INVENTORY,
  generateGabuganTiles,
  generatePengilonTiles 
} from './destinationsData';
import { AttractionInfo, InventoryItem, MapTile, Quest } from '../types/village';

export const INITIAL_ATTRACTIONS: Record<string, AttractionInfo> = ALL_ATTRACTIONS;
export const DEFAULT_QUESTS: Quest[] = [...GABUGAN_QUESTS, ...PENGILON_QUESTS];
export const INVENTORY_ITEMS: InventoryItem[] = [...GABUGAN_INVENTORY, ...PENGILON_INVENTORY];

export function generateInitialMapTiles(width: number = 12, height: number = 8): MapTile[] {
  return generateGabuganTiles();
}
