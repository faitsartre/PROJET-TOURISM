import React, { useState } from 'react';
import { AvatarId, Language, PlayerProfile } from '../../types/game';
import { AVATARS_LIST } from '../../data/avatarsData';
import { TRANSLATIONS } from '../../i18n/translations';
import { AvatarSprite } from '../character/AvatarSprite';
import { sfx } from '../../utils/sfx';
import { 
  User, 
  Trophy, 
  Sparkles, 
  Coins, 
  Camera, 
  MessageSquare, 
  Edit3, 
  Check, 
  ShieldCheck,
  Award
} from 'lucide-react';

interface PlayerProfileSectionProps {
  language: Language;
  playerProfile: PlayerProfile;
  onUpdateProfile: (updated: Partial<PlayerProfile>) => void;
  xp: number;
  level: number;
  levelTitle: string;
  nextLevelXp: number;
  coins: number;
  completedQuestsCount: number;
  photoCount: number;
  reviewCount: number;
  badges: { id: string; title: string; desc: string; icon: string; earned: boolean }[];
}

export const PlayerProfileSection: React.FC<PlayerProfileSectionProps> = ({
  language,
  playerProfile,
  onUpdateProfile,
  xp,
  level,
  levelTitle,
  nextLevelXp,
  coins,
  completedQuestsCount,
  photoCount,
  reviewCount,
  badges,
}) => {
  const t = TRANSLATIONS[language];
  const [isEditing, setIsEditing] = useState(false);
  const [tempNickname, setTempNickname] = useState(playerProfile.nickname);
  const [selectedAvatarId, setSelectedAvatarId] = useState<AvatarId>(playerProfile.avatarId);
  const [outfitColor, setOutfitColor] = useState(playerProfile.outfitColor);

  const handleSave = () => {
    if (!tempNickname.trim()) return;
    onUpdateProfile({
      nickname: tempNickname.trim(),
      avatarId: selectedAvatarId,
      outfitColor,
    });
    setIsEditing(false);
    sfx.playQuestComplete();
  };

  const currentAvatarMeta =
    AVATARS_LIST.find((a) => a.id === playerProfile.avatarId) || AVATARS_LIST[0];

  return (
    <div className="py-6 space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#FFF1C9] border-3 border-[#253D2C] shadow-[0_6px_0_0_#253D2C] space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#55C83F]/25 border border-[#253D2C] text-[#185B38] text-xs font-mono font-bold shadow-[0_2px_0_0_#253D2C]">
          <User size={14} className="text-[#D96546]" />
          <span>KARTU IDENTITAS PETUALANG</span>
        </div>

        <h2 className="font-pixel text-xl sm:text-2xl font-black text-[#185B38] tracking-wider">
          {t.profileTitle}
        </h2>

        <p className="text-xs sm:text-sm text-[#253D2C] font-mono leading-relaxed font-medium">
          {t.profileSubtitle}
        </p>
      </div>

      {/* Main Profile Showcase Card */}
      <div className="bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#253D2C] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b-2 border-[#253D2C]/20">
          <div className="flex items-center gap-5">
            {/* Large Avatar Display */}
            <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-3 border-[#253D2C] shadow-[0_4px_0_0_#253D2C]">
              <AvatarSprite
                avatarId={playerProfile.avatarId}
                customOutfitColor={playerProfile.outfitColor}
                size="lg"
                isAnimated={true}
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-pixel text-lg sm:text-xl font-bold text-[#185B38]">
                  {playerProfile.nickname}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#55C83F]/30 border border-[#253D2C] text-[#185B38] font-pixel text-[10px] font-bold">
                  Lv. {level}
                </span>
              </div>

              <p className="font-mono text-xs text-[#D96546] font-bold">
                {levelTitle} · {currentAvatarMeta.role[language]}
              </p>

              <p className="text-[11px] font-mono text-[#253D2C]/70 pt-0.5 font-medium">
                Bergabung sejak: {new Date(playerProfile.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sfx.playClick();
              setIsEditing(!isEditing);
            }}
            className="px-4 py-2.5 rounded-xl bg-[#FFD34F] hover:bg-[#FFE07D] border-2 border-[#253D2C] text-[#78350F] font-pixel text-xs font-bold uppercase flex items-center gap-2 cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5 transition-all shrink-0"
          >
            <Edit3 size={15} />
            <span>{isEditing ? 'Tutup Editor' : t.editNickname}</span>
          </button>
        </div>

        {/* Editor Drawer if editing */}
        {isEditing && (
          <div className="p-5 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] space-y-5 animate-in fade-in shadow-inner">
            <h4 className="font-pixel text-xs text-[#185B38] font-bold uppercase">
              Ubah Data Petualang
            </h4>

            {/* Nickname Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-mono font-bold text-[#253D2C]">
                Nama Panggilan:
              </label>
              <input
                type="text"
                maxLength={14}
                value={tempNickname}
                onChange={(e) => setTempNickname(e.target.value)}
                className="w-full max-w-sm px-4 py-2 bg-white border-2 border-[#253D2C] rounded-xl font-mono text-sm text-[#253D2C] outline-none focus:border-[#55C83F]"
              />
            </div>

            {/* Avatar Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-mono font-bold text-[#253D2C]">
                Pilih Wujud Avatar:
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {AVATARS_LIST.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => {
                      setSelectedAvatarId(av.id);
                      sfx.playSelect();
                    }}
                    className={`p-2 rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      selectedAvatarId === av.id
                        ? 'border-[#253D2C] bg-[#FFD34F] scale-105 shadow-[0_2px_0_0_#253D2C]'
                        : 'border-[#253D2C]/40 bg-white hover:border-[#253D2C]'
                    }`}
                  >
                    <AvatarSprite avatarId={av.id} size="sm" />
                    <span className="text-[9px] font-mono font-bold text-[#253D2C] mt-1 truncate w-full text-center">
                      {av.name[language].split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleSave}
                className="px-6 py-2.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase cursor-pointer shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all"
              >
                {t.saveProfile}
              </button>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="space-y-3">
          <h4 className="font-pixel text-xs text-[#185B38] font-bold uppercase tracking-wide">
            {t.statsTitle}
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] space-y-1">
              <div className="flex items-center gap-1.5 text-[#253D2C] text-[11px] font-mono font-bold">
                <Sparkles size={13} className="text-[#D96546]" />
                <span>{t.statTotalXp}</span>
              </div>
              <p className="font-pixel text-base font-bold text-[#185B38]">{xp}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] space-y-1">
              <div className="flex items-center gap-1.5 text-[#253D2C] text-[11px] font-mono font-bold">
                <Coins size={13} className="text-[#78350F]" />
                <span>{t.statCoins}</span>
              </div>
              <p className="font-pixel text-base font-bold text-[#78350F]">{coins}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] space-y-1">
              <div className="flex items-center gap-1.5 text-[#253D2C] text-[11px] font-mono font-bold">
                <Trophy size={13} className="text-[#185B38]" />
                <span>{t.statLevel}</span>
              </div>
              <p className="font-pixel text-base font-bold text-[#185B38]">Lv. {level}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] space-y-1">
              <div className="flex items-center gap-1.5 text-[#253D2C] text-[11px] font-mono font-bold">
                <ShieldCheck size={13} className="text-[#39B9D0]" />
                <span>{t.statCompletedQuests}</span>
              </div>
              <p className="font-pixel text-base font-bold text-[#0F4C6E]">{completedQuestsCount}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] space-y-1">
              <div className="flex items-center gap-1.5 text-[#253D2C] text-[11px] font-mono font-bold">
                <Camera size={13} className="text-[#D96546]" />
                <span>{t.statPhotosUploaded}</span>
              </div>
              <p className="font-pixel text-base font-bold text-[#D96546]">{photoCount}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] shadow-[0_2px_0_0_#253D2C] space-y-1">
              <div className="flex items-center gap-1.5 text-[#253D2C] text-[11px] font-mono font-bold">
                <MessageSquare size={13} className="text-[#319447]" />
                <span>{t.statReviewsWritten}</span>
              </div>
              <p className="font-pixel text-base font-bold text-[#319447]">{reviewCount}</p>
            </div>
          </div>
        </div>

        {/* Badges Collection */}
        <div className="space-y-3 pt-2">
          <h4 className="font-pixel text-xs text-[#185B38] font-bold uppercase tracking-wide">
            {t.earnedBadgesTitle}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-3.5 rounded-2xl border-2 flex items-center gap-3 transition-all ${
                  badge.earned
                    ? 'bg-[#FFF9E6] border-[#253D2C] text-[#253D2C] shadow-[0_3px_0_0_#253D2C]'
                    : 'bg-[#E9E0B4]/40 border-[#253D2C]/30 text-[#253D2C]/50 opacity-60'
                }`}
              >
                <span className="text-2xl p-2 rounded-xl bg-[#FFD34F] border border-[#253D2C] shadow-sm">
                  {badge.icon}
                </span>
                <div>
                  <h5 className="font-pixel text-xs font-bold text-[#185B38] truncate">
                    {badge.title}
                  </h5>
                  <p className="text-[10px] font-mono text-[#253D2C] line-clamp-1 font-medium">
                    {badge.desc}
                  </p>
                  <span className="text-[9px] font-mono font-bold mt-0.5 inline-block text-[#D96546]">
                    {badge.earned ? '✓ Terbuka' : 'Terkunci'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
