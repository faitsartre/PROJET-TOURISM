export type TerrainType = 'grass' | 'path' | 'water' | 'farmland' | 'sand';

export type ObjectCategory = 'bangunan' | 'pertanian' | 'alam' | 'fasilitas';

export type DestinationId = 'gabugan' | 'pengilon';

export type ObjectId =
  // Gabugan objects
  | 'rumah_warga'
  | 'homestay'
  | 'kebun_salak'
  | 'sawah_padi'
  | 'balai_warga'
  | 'area_gamelan'
  | 'lokakarya_batik'
  | 'kebun_sayur'
  | 'pohon'
  | 'jembatan_kayu'
  | 'dermaga_kano'
  | 'maskot_kucing'
  // Pengilon Edupark objects
  | 'glamping_tent'
  | 'kolam_renang'
  | 'cafe_edupark'
  | 'gardu_pandang'
  | 'gazebo'
  | 'kebun_bunga'
  | 'bangku'
  | 'dekorasi_jalan';

export interface VillageObject {
  id: string; // unique instance id
  type: ObjectId;
  name: string;
  category: ObjectCategory;
  width?: number; // tiles span
  height?: number; // tiles span
  rotation?: number; // 0: normal, 1: flipped
  attractionId?: string; // links to destination attraction info
}

export interface MapTile {
  x: number; // grid coordinate 0..GRID_WIDTH-1 (12)
  y: number; // grid coordinate 0..GRID_HEIGHT-1 (8)
  elevation: number; // 0, 1, or 2 (stepped cliff)
  terrain: TerrainType;
  object?: VillageObject | null;
}

export interface AttractionInfo {
  id: string;
  destinationId: DestinationId;
  destinationName: string;
  region: string;
  name: string;
  categoryName: string;
  badge: string;
  tagline: string;
  description: string;
  culturalNote: string;
  experienceType: string;
  activities: string[];
  suggestedDuration: string;
  localProduct: string;
  ticketPrice: string;
  openingHours: string;
  facilities: string[];
  tips: string;
  officialSourceUrl: string;
  verificationStatus: 'verified' | 'needs_confirmation';
  imageTheme:
    | 'rumah'
    | 'homestay'
    | 'salak'
    | 'sawah'
    | 'balai'
    | 'gamelan'
    | 'batik'
    | 'glamping'
    | 'kolam'
    | 'cafe'
    | 'gardu'
    | 'kebun'
    | 'bunga'
    | 'sungai';
}

export interface Quest {
  id: string;
  destinationId: DestinationId;
  title: string;
  description: string;
  hint: string;
  xpReward: number;
  coinReward: number;
  progress: number;
  maxProgress: number;
  completed: boolean;
  category: 'eksplorasi' | 'budaya' | 'arsitek' | 'kuliner';
  highlightTarget?: { x: number; y: number } | string;
}

export interface DestinationMeta {
  id: DestinationId;
  name: string;
  subtitle: string;
  location: string;
  badgeTitle: string;
  description: string;
  tags: string[];
  officialUrl: string;
  accentColor: string;
  badgeEarned?: boolean;
}

export type TimeOfDay = 'pagi' | 'senja' | 'malam';

export type MapMode = 'explore' | 'build';

export interface InventoryItem {
  id: ObjectId;
  destinationId: DestinationId;
  name: string;
  category: ObjectCategory;
  description: string;
  allowedOnTerrain: TerrainType[];
  canRotate?: boolean;
  attractionTemplate?: Partial<AttractionInfo>;
}
