import React, { useState } from 'react';
import { AttractionInfo, DestinationId } from '../../types/village';
import { Language, PlayerProfile, AttractionReview } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { AvatarSprite } from '../character/AvatarSprite';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { Star, MessageSquare, ThumbsUp, Sparkles, Send, AlertCircle } from 'lucide-react';

interface CommunityReviewsSectionProps {
  language: Language;
  playerProfile: PlayerProfile;
  attractions: Record<string, AttractionInfo>;
  reviews: AttractionReview[];
  onAddReview: (review: AttractionReview) => void;
  onLikeReview: (reviewId: string) => void;
}

export const CommunityReviewsSection: React.FC<CommunityReviewsSectionProps> = ({
  language,
  playerProfile,
  attractions,
  reviews,
  onAddReview,
  onLikeReview,
}) => {
  const t = TRANSLATIONS[language];
  const attractionList = Object.values(attractions);

  const [selectedAttractionId, setSelectedAttractionId] = useState(
    attractionList[0]?.id || 'gabugan_salak'
  );
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [commentText, setCommentText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const currentAttraction = attractions[selectedAttractionId] || attractionList[0];

  const filteredReviews = reviews.filter((r) => r.attractionId === selectedAttractionId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim() || reviewText.trim().length < 8) {
      setErrorMsg('Ulasan minimal 8 karakter.');
      return;
    }

    const newRev: AttractionReview = {
      id: `rev_${Date.now()}`,
      attractionId: selectedAttractionId,
      rating,
      reviewText: reviewText.trim(),
      commentText: commentText.trim() || undefined,
      contributorNickname: playerProfile.nickname,
      contributorAvatar: playerProfile.avatarId,
      createdAt: new Date().toISOString(),
      helpfulCount: 0,
    };

    onAddReview(newRev);
    sfx.playQuestComplete();

    try {
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    } catch {
      // ignore
    }

    setReviewText('');
    setCommentText('');
    setErrorMsg(null);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <div className="py-6 space-y-8">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#FFF1C9] border-3 border-[#253D2C] shadow-[0_6px_0_0_#253D2C] space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#55C83F]/25 border border-[#253D2C] text-[#185B38] text-xs font-mono font-bold shadow-[0_2px_0_0_#253D2C]">
          <MessageSquare size={14} className="text-[#D96546]" />
          <span>KOMUNITAS PENJELAJAH</span>
        </div>

        <h2 className="font-pixel text-xl sm:text-2xl font-black text-[#185B38] tracking-wider">
          {t.communityTitle}
        </h2>

        <p className="text-xs sm:text-sm text-[#253D2C] font-mono max-w-2xl leading-relaxed font-medium">
          {t.communitySubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Attraction Selector & Form */}
        <div className="lg:col-span-5 bg-[#FFF1C9] border-3 border-[#253D2C] rounded-3xl p-6 space-y-5 shadow-[0_6px_0_0_#253D2C]">
          <div className="space-y-1.5">
            <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
              Pilih Daya Tarik:
            </label>
            <select
              value={selectedAttractionId}
              onChange={(e) => {
                setSelectedAttractionId(e.target.value);
                sfx.playSelect();
              }}
              className="w-full px-3.5 py-2.5 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] font-medium outline-none focus:bg-white focus:border-[#55C83F]"
            >
              {attractionList.map((a) => (
                <option key={a.id} value={a.id}>
                  [{a.destinationId === 'gabugan' ? 'Gabugan' : 'Pengilon'}] {a.name}
                </option>
              ))}
            </select>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t-2 border-[#253D2C]/20">
            <h4 className="font-pixel text-xs font-bold text-[#185B38] uppercase">
              {t.reviewTitle}
            </h4>

            {/* Star Rating */}
            <div className="space-y-1">
              <label className="block text-xs font-mono font-bold text-[#253D2C]">
                {t.ratingLabel}
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      setRating(star);
                      sfx.playClick();
                    }}
                    className="p-1 text-[#98613C] hover:text-[#D96546] cursor-pointer transition-colors"
                  >
                    <Star
                      size={22}
                      className={star <= rating ? 'text-[#FFD34F] fill-[#FFD34F] drop-shadow' : 'text-[#E9E0B4]'}
                    />
                  </button>
                ))}
                <span className="text-xs font-mono text-[#D96546] font-bold ml-2">
                  {rating} / 5 Bintang
                </span>
              </div>
            </div>

            {/* Written Review */}
            <div className="space-y-1">
              <label className="block text-xs font-mono font-bold text-[#253D2C]">
                Catatan Pengalaman:
              </label>
              <textarea
                rows={3}
                value={reviewText}
                onChange={(e) => {
                  setReviewText(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder={t.reviewPlaceholder}
                className="w-full px-4 py-2.5 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] outline-none focus:bg-white focus:border-[#55C83F]"
                required
              />
            </div>

            {/* Short Comment */}
            <div className="space-y-1">
              <label className="block text-xs font-mono font-bold text-[#253D2C]">
                {t.commentLabel}
              </label>
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Saran singkat untuk wisatawan lain..."
                className="w-full px-4 py-2 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] outline-none focus:bg-white focus:border-[#55C83F]"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-mono text-[#D96546] font-bold animate-pulse">
                ⚠ {errorMsg}
              </p>
            )}

            {submittedNotice && (
              <p className="text-xs font-mono text-[#185B38] font-bold">
                ✓ {t.reviewSavedToast} (+10 XP)
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider shadow-[0_3px_0_0_#253D2C] cursor-pointer flex items-center justify-center gap-2 transition-all active:translate-y-0.5"
            >
              <Send size={15} />
              <span>{t.submitReview}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Reviews Display */}
        <div className="lg:col-span-7 bg-[#FFF1C9] border-3 border-[#253D2C] rounded-3xl p-6 space-y-6 shadow-[0_6px_0_0_#253D2C]">
          <div className="flex items-center justify-between border-b-2 border-[#253D2C]/20 pb-3">
            <div>
              <h3 className="font-pixel text-sm font-bold text-[#185B38]">
                Ulasan untuk: {currentAttraction?.name}
              </h3>
              <p className="text-[11px] font-mono text-[#D96546] font-bold">
                {currentAttraction?.categoryName} · {currentAttraction?.region}
              </p>
            </div>

            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#FFF9E6] border border-[#253D2C] text-[#185B38]">
              {filteredReviews.length} Ulasan
            </span>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="p-8 text-center space-y-2 border-3 border-dashed border-[#253D2C] rounded-2xl bg-[#FFF9E6]">
              <MessageSquare size={32} className="text-[#98613C] mx-auto" />
              <p className="text-xs font-mono text-[#253D2C] font-medium">
                {t.noReviewsYet}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] space-y-2.5 shadow-[0_2px_0_0_#253D2C]"
                >
                  {/* Top user row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AvatarSprite avatarId={rev.contributorAvatar} size="sm" />
                      <div>
                        <span className="font-pixel text-xs font-bold text-[#185B38]">
                          {rev.contributorNickname}
                        </span>
                        <div className="flex items-center gap-0.5 mt-0.5">
                          {[1, 2, 3, 4, 5].map((st) => (
                            <Star
                              key={st}
                              size={12}
                              className={
                                st <= rev.rating
                                  ? 'text-[#FFD34F] fill-[#FFD34F]'
                                  : 'text-[#E9E0B4]'
                              }
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono text-[#253D2C]/60 font-semibold">
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs text-[#253D2C] font-mono leading-relaxed font-medium">
                    "{rev.reviewText}"
                  </p>

                  {/* Comment if any */}
                  {rev.commentText && (
                    <div className="p-2.5 rounded-xl bg-[#FFF1C9] border border-[#253D2C]/30 text-[11px] font-mono text-[#78350F] font-semibold">
                      💬 Tips: {rev.commentText}
                    </div>
                  )}

                  {/* Helpful Button */}
                  <div className="pt-1 flex items-center justify-end">
                    <button
                      onClick={() => {
                        onLikeReview(rev.id);
                        sfx.playClick();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#FFF1C9] hover:bg-[#FFE07D] border border-[#253D2C] text-[10px] font-mono text-[#185B38] font-bold cursor-pointer shadow-[0_1px_0_0_#253D2C] active:translate-y-0.5 transition-all"
                    >
                      <ThumbsUp size={12} />
                      <span>{t.helpfulBtn} ({rev.helpfulCount})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
