import { DestinationId } from './village';

export type Language = 'id' | 'fr';

export type ScreenState = 
  | 'intro'               // Studio intro ("Des Potes-en-ciel Presents")
  | 'title'               // Game Title Screen ("RUANG DESA")
  | 'character_creation'  // Character Creation ("What will we call you?")
  | 'arrival'             // Brief welcome arrival scene
  | 'hub';                // Main RPG Game Hub

export type HubTab = 
  | 'worlds'              // Explore Worlds (Gabugan / Pengilon isometric maps)
  | 'minigames'           // Mini-games arcade (4 games)
  | 'journal'             // Photo Journal & Player Contributions
  | 'community'           // Reviews & Community
  | 'quests'              // Quests & Lore Notebook
  | 'profile';            // Player Profile & Badges

export type AvatarId = 
  | 'avatar_1' // Tino - Petualang Ransel
  | 'avatar_2' // Ayu - Pesolek Batik
  | 'avatar_3' // Bima - Pendaki Sumbing
  | 'avatar_4' // Citra - Petani Salak
  | 'avatar_5' // Dika - Fotografer Desa
  | 'avatar_6' // Maya - Penikmat Pawon
  | 'avatar_7' // Raka - Pemain Karawitan
  | 'avatar_8'; // Mimi - Pecinta Kucing

export interface AvatarMeta {
  id: AvatarId;
  name: {
    id: string;
    fr: string;
  };
  role: {
    id: string;
    fr: string;
  };
  description: {
    id: string;
    fr: string;
  };
  primaryColor: string;
  secondaryColor: string;
  hatType: 'caping' | 'sanggul' | 'headband' | 'strawhat' | 'beret' | 'hood' | 'blangkon' | 'cat_ears';
}

export interface PlayerProfile {
  nickname: string;
  avatarId: AvatarId;
  outfitColor: string;
  createdAt: string;
  lastPlayedAt: string;
  badges: string[];
}

export interface UserPhotoContribution {
  id: string;
  destinationId: DestinationId;
  placeName: string;
  category: string;
  description: string;
  caption: string;
  visitDate: string;
  photoUrl: string; // Base64 thumbnail or data URL
  contributorNickname: string;
  contributorAvatar: AvatarId;
  createdAt: string;
  status: 'local_draft' | 'awaiting_verification';
  tileCoord?: { x: number; y: number };
}

export interface AttractionReview {
  id: string;
  attractionId: string;
  rating: number; // 1 to 5
  reviewText: string;
  commentText?: string;
  contributorNickname: string;
  contributorAvatar: AvatarId;
  createdAt: string;
  helpfulCount: number;
}

export interface MiniGameProgress {
  memoryBestMoves: number | null;
  memoryCompletions: number;
  gardenHarvestsCount: number;
  explorerCompleted: boolean;
  quizBestScore: number | null;
  rewardedActivities: Record<string, boolean>; // Prevents XP farming
}
