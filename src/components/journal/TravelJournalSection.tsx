import React, { useState } from 'react';
import { AttractionInfo, DestinationId, Quest } from '../../types/village';
import { Language, PlayerProfile, UserPhotoContribution } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { AvatarSprite } from '../character/AvatarSprite';
import { sfx } from '../../utils/sfx';
import { 
  BookOpen, 
  MapPin, 
  Bookmark, 
  Camera, 
  CheckCircle2, 
  Trophy, 
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface TravelJournalSectionProps {
  language: Language;
  playerProfile: PlayerProfile;
  attractions: Record<string, AttractionInfo>;
  favorites: string[];
  contributions: UserPhotoContribution[];
  quests: Quest[];
  onOpenAttraction: (attraction: AttractionInfo) => void;
  onOpenContribution: (contrib: UserPhotoContribution) => void;
  onOpenPhotoUploadTab: () => void;
}

type JournalTab = 'attractions' | 'favorites' | 'photos' | 'quests';

export const TravelJournalSection: React.FC<TravelJournalSectionProps> = ({
  language,
  playerProfile,
  attractions,
  favorites,
  contributions,
  quests,
  onOpenAttraction,
  onOpenContribution,
  onOpenPhotoUploadTab,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<JournalTab>('attractions');

  const allAttractionsList = Object.values(attractions);
  const favoriteAttractions = allAttractionsList.filter((a) => favorites.includes(a.id));
  const completedQuests = quests.filter((q) => q.completed);

  return (
    <div className="py-6 space-y-8 max-w-5xl mx-auto">
      {/* Journal Cover Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FFF1C9] border-4 border-[#253D2C] shadow-[0_8px_0_0_#253D2C] space-y-4">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#55C83F]/25 border border-[#253D2C] text-[#185B38] text-xs font-mono font-bold shadow-[0_2px_0_0_#253D2C]">
            <BookOpen size={14} className="text-[#D96546]" />
            <span>BUKU CATATAN PERJALANAN</span>
          </div>

          <div className="flex items-center gap-2 bg-[#FFF9E6] px-3 py-1.5 rounded-xl border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C]">
            <AvatarSprite avatarId={playerProfile.avatarId} size="sm" />
            <span className="font-pixel text-xs text-[#185B38] font-bold">
              {playerProfile.nickname}
            </span>
          </div>
        </div>

        <h2 className="font-pixel text-xl sm:text-2xl font-black text-[#185B38] tracking-wider">
          Jurnal Penjelajah Ruang Desa
        </h2>

        <p className="text-xs sm:text-sm text-[#253D2C] font-mono leading-relaxed font-medium">
          Arsip penemuan, koleksi foto dokumentasi, dan catatan perjalananmu menyusuri Desa Wisata Gabugan dan Pengilon Edupark.
        </p>

        {/* Journal Nav Tabs */}
        <div className="pt-3 flex flex-wrap gap-2.5 border-t-2 border-[#253D2C]/20">
          <button
            onClick={() => {
              setActiveTab('attractions');
              sfx.playClick();
            }}
            className={`px-4 py-2 rounded-xl font-pixel text-xs border-2 border-[#253D2C] transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'attractions'
                ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_3px_0_0_#253D2C]'
                : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-white shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5'
            }`}
          >
            <MapPin size={14} />
            <span>Daya Tarik ({allAttractionsList.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('favorites');
              sfx.playClick();
            }}
            className={`px-4 py-2 rounded-xl font-pixel text-xs border-2 border-[#253D2C] transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'favorites'
                ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_3px_0_0_#253D2C]'
                : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-white shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5'
            }`}
          >
            <Bookmark size={14} />
            <span>Favorit ({favoriteAttractions.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('photos');
              sfx.playClick();
            }}
            className={`px-4 py-2 rounded-xl font-pixel text-xs border-2 border-[#253D2C] transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'photos'
                ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_3px_0_0_#253D2C]'
                : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-white shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5'
            }`}
          >
            <Camera size={14} />
            <span>Foto Kontribusi ({contributions.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('quests');
              sfx.playClick();
            }}
            className={`px-4 py-2 rounded-xl font-pixel text-xs border-2 border-[#253D2C] transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'quests'
                ? 'bg-[#55C83F] text-[#185B38] font-bold shadow-[0_3px_0_0_#253D2C]'
                : 'bg-[#FFF9E6] text-[#253D2C] hover:bg-white shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5'
            }`}
          >
            <Trophy size={14} />
            <span>Misi Selesai ({completedQuests.length})</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Attractions List */}
      {activeTab === 'attractions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allAttractionsList.map((attr) => (
            <div
              key={attr.id}
              onClick={() => onOpenAttraction(attr)}
              className="p-5 rounded-2xl bg-[#FFF1C9] border-3 border-[#253D2C] hover:border-[#185B38] shadow-[0_4px_0_0_#253D2C] hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FFF9E6] border border-[#253D2C] text-[#185B38]">
                    {attr.destinationId === 'gabugan' ? 'Gabugan, Sleman' : 'Pengilon, Temanggung'}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#D96546]">
                    {attr.verificationStatus === 'verified' ? '✓ Terverifikasi' : 'Draf'}
                  </span>
                </div>

                <h3 className="font-pixel text-xs font-bold text-[#185B38] group-hover:text-[#253D2C] mt-2">
                  {attr.name}
                </h3>
                <p className="text-xs text-[#253D2C] font-mono mt-1 line-clamp-2 font-medium">
                  {attr.description}
                </p>
              </div>

              <div className="pt-2 border-t-2 border-[#253D2C]/20 flex items-center justify-between text-[11px] font-mono text-[#253D2C]/70 font-semibold">
                <span>{attr.suggestedDuration}</span>
                <span className="text-[#185B38] font-bold flex items-center gap-1">
                  Detail <ExternalLink size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Saved Favorites */}
      {activeTab === 'favorites' && (
        <div>
          {favoriteAttractions.length === 0 ? (
            <div className="p-8 text-center bg-[#FFF1C9] border-3 border-dashed border-[#253D2C] rounded-3xl shadow-[0_4px_0_0_#253D2C]">
              <Bookmark size={32} className="text-[#98613C] mx-auto mb-2" />
              <p className="text-xs font-mono text-[#253D2C] font-medium">
                Belum ada titik wisata yang kamu simpan ke favorit.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {favoriteAttractions.map((attr) => (
                <div
                  key={attr.id}
                  onClick={() => onOpenAttraction(attr)}
                  className="p-5 rounded-2xl bg-[#FFF1C9] border-3 border-[#253D2C] hover:border-[#185B38] shadow-[0_4px_0_0_#253D2C] hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between space-y-3"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FFD34F] border border-[#253D2C] text-[#78350F]">
                      ★ Favorit Tersimpan
                    </span>
                    <h3 className="font-pixel text-xs font-bold text-[#185B38] mt-2">
                      {attr.name}
                    </h3>
                    <p className="text-xs text-[#253D2C] font-mono mt-1 line-clamp-2 font-medium">
                      {attr.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t-2 border-[#253D2C]/20 flex items-center justify-between text-[11px] font-mono text-[#253D2C]/70">
                    <span className="font-semibold">{attr.categoryName}</span>
                    <span className="text-[#185B38] font-bold">Buka Info ➜</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Photos & Contributions */}
      {activeTab === 'photos' && (
        <div>
          {contributions.length === 0 ? (
            <div className="p-8 text-center bg-[#FFF1C9] border-3 border-dashed border-[#253D2C] rounded-3xl space-y-3 shadow-[0_4px_0_0_#253D2C]">
              <Camera size={32} className="text-[#98613C] mx-auto" />
              <p className="text-xs font-mono text-[#253D2C] font-medium">
                Belum ada dokumentasi foto yang kamu simpan di jurnal.
              </p>
              <button
                onClick={onOpenPhotoUploadTab}
                className="px-5 py-2.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase cursor-pointer shadow-[0_3px_0_0_#253D2C] transition-all"
              >
                + Unggah Foto Pertama
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {contributions.map((c) => (
                <div
                  key={c.id}
                  onClick={() => onOpenContribution(c)}
                  className="rounded-2xl border-3 border-[#253D2C] bg-[#FFF1C9] overflow-hidden cursor-pointer group shadow-[0_4px_0_0_#253D2C] hover:-translate-y-0.5 transition-all"
                >
                  <div className="aspect-video bg-[#E9E0B4] border-b-2 border-[#253D2C] overflow-hidden">
                    <img
                      src={c.photoUrl}
                      alt={c.placeName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-3.5 space-y-1">
                    <h4 className="font-pixel text-xs font-bold text-[#185B38] truncate">
                      {c.placeName}
                    </h4>
                    <p className="text-[11px] font-mono text-[#253D2C] line-clamp-1 font-medium">
                      {c.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Completed Quests */}
      {activeTab === 'quests' && (
        <div className="space-y-3">
          {completedQuests.length === 0 ? (
            <div className="p-8 text-center bg-[#FFF1C9] border-3 border-dashed border-[#253D2C] rounded-3xl shadow-[0_4px_0_0_#253D2C]">
              <Trophy size={32} className="text-[#98613C] mx-auto mb-2" />
              <p className="text-xs font-mono text-[#253D2C] font-medium">
                Belum ada misi yang terselesaikan. Kunjungi tab Buku Misi untuk memulai petualangan!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {completedQuests.map((q) => (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-[#FFF1C9] border-3 border-[#253D2C] flex items-start gap-3 shadow-[0_3px_0_0_#253D2C]"
                >
                  <CheckCircle2 size={20} className="text-[#185B38] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-pixel text-xs font-bold text-[#185B38]">
                      {q.title}
                    </h4>
                    <p className="text-xs font-mono text-[#253D2C] mt-1 font-medium">
                      {q.description}
                    </p>
                    <span className="text-[10px] font-mono font-bold text-[#D96546] mt-1 inline-block">
                      +{q.xpReward} XP & +{q.coinReward} Koin
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
