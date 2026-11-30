import React, { useState } from 'react';
import { DestinationId, AttractionInfo } from '../../types/village';
import { Language, PlayerProfile, UserPhotoContribution } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { compressImageFile, storePhotoBlob, deletePhotoBlob } from '../../utils/photoStorage';
import { AvatarSprite } from '../character/AvatarSprite';
import { sfx } from '../../utils/sfx';
import confetti from 'canvas-confetti';
import { 
  Camera, 
  Plus, 
  MapPin, 
  Calendar, 
  Trash2, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  Upload, 
  X,
  ExternalLink
} from 'lucide-react';

interface PhotoJournalSectionProps {
  language: Language;
  playerProfile: PlayerProfile;
  contributions: UserPhotoContribution[];
  onAddContribution: (contrib: UserPhotoContribution) => void;
  onDeleteContribution: (id: string) => void;
  onSelectContributionAttraction: (contrib: UserPhotoContribution) => void;
}

export const PhotoJournalSection: React.FC<PhotoJournalSectionProps> = ({
  language,
  playerProfile,
  contributions,
  onAddContribution,
  onDeleteContribution,
  onSelectContributionAttraction,
}) => {
  const t = TRANSLATIONS[language];
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Form states
  const [destId, setDestId] = useState<DestinationId>('gabugan');
  const [placeName, setPlaceName] = useState('');
  const [category, setCategory] = useState('Agrowisata & Alam');
  const [description, setDescription] = useState('');
  const [caption, setCaption] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const categories = [
    'Agrowisata & Alam',
    'Budaya & Kesenian Tradisional',
    'Kuliner Khas Pedesaan',
    'Spot Panorama & Fotografi',
    'Rekreasi & Edukasi Keluarga',
    'Akomodasi & Homestay',
  ];

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Harap pilih file gambar (JPEG, PNG, atau WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Ukuran file maksimal 5MB.');
      return;
    }

    setUploadError(null);
    setIsCompressing(true);

    try {
      const compressedDataUrl = await compressImageFile(file, 900, 0.82);
      setImagePreview(compressedDataUrl);
      sfx.playClick();
    } catch {
      setUploadError('Gagal memproses gambar.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setUploadError(null);
    sfx.playClick();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!placeName.trim()) {
      setUploadError('Nama tempat wajib diisi.');
      return;
    }
    if (!description.trim() || description.trim().length < 10) {
      setUploadError('Deskripsi tempat minimal 10 karakter.');
      return;
    }
    if (!imagePreview) {
      setUploadError('Harap unggah sebuah foto.');
      return;
    }

    const newId = `contrib_${Date.now()}`;
    // Save to IndexedDB
    await storePhotoBlob(newId, imagePreview);

    // Pick an available default tile coordinate (e.g. x: 3, y: 6 for Gabugan, x: 5, y: 6 for Pengilon)
    const tileCoord = destId === 'gabugan' ? { x: 3, y: 6 } : { x: 5, y: 6 };

    const newContrib: UserPhotoContribution = {
      id: newId,
      destinationId: destId,
      placeName: placeName.trim(),
      category,
      description: description.trim(),
      caption: caption.trim() || placeName.trim(),
      visitDate: visitDate || new Date().toISOString().split('T')[0],
      photoUrl: imagePreview,
      contributorNickname: playerProfile.nickname,
      contributorAvatar: playerProfile.avatarId,
      createdAt: new Date().toISOString(),
      status: 'local_draft',
      tileCoord,
    };

    onAddContribution(newContrib);
    sfx.playQuestComplete();

    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } catch {
      // ignore
    }

    // Reset Form
    setPlaceName('');
    setDescription('');
    setCaption('');
    setVisitDate('');
    setImagePreview(null);
    setIsFormOpen(false);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <div className="py-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#FFF1C9] border-3 border-[#253D2C] shadow-[0_6px_0_0_#253D2C]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#55C83F]/25 border border-[#253D2C] text-[#185B38] text-xs font-mono font-bold">
            <Camera size={14} className="text-[#D96546]" />
            <span>KONTRIBUSI WISATAWAN</span>
          </div>

          <h2 className="font-pixel text-xl sm:text-2xl font-black text-[#185B38] tracking-wider">
            {t.journalTitle}
          </h2>

          <p className="text-xs sm:text-sm text-[#253D2C] font-mono max-w-2xl leading-relaxed font-medium">
            {t.journalSubtitle}
          </p>
        </div>

        <button
          onClick={() => {
            sfx.playClick();
            setIsFormOpen(!isFormOpen);
          }}
          className="px-5 py-3 rounded-2xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider shadow-[0_3px_0_0_#253D2C] flex items-center gap-2 cursor-pointer transition-transform active:translate-y-0.5 shrink-0"
        >
          <Plus size={16} />
          <span>{t.btnContributePhoto}</span>
        </button>
      </div>

      {/* Honest Local Prototype Notice */}
      <div className="p-4 rounded-2xl bg-[#FFF9E6] border-2 border-[#253D2C] text-xs font-mono text-[#253D2C] flex items-start gap-2.5 shadow-[0_2px_0_0_#253D2C]">
        <AlertCircle size={16} className="text-[#D96546] shrink-0 mt-0.5" />
        <p className="font-medium">
          <strong>Catatan Penyimpanan Lokal:</strong> Foto yang kamu unggah disimpan secara aman di browser lokalmu (IndexedDB). Foto langsung memunculkan penanda titik wisata baru di peta isometrik dengan status <em>Draf Lokal / Belum diverifikasi publik</em>.
        </p>
      </div>

      {/* Success Notice Toast */}
      {submittedNotice && (
        <div className="p-4 rounded-2xl bg-[#55C83F]/25 border-2 border-[#185B38] text-[#185B38] text-xs font-mono font-bold flex items-center gap-2 animate-in fade-in shadow-[0_2px_0_0_#253D2C]">
          <CheckCircle2 size={18} className="text-[#185B38] shrink-0" />
          <span>{t.submissionSuccess} Kamu memperoleh <strong>+20 XP</strong>!</span>
        </div>
      )}

      {/* Contribution Form (Collapsible) */}
      {isFormOpen && (
        <div className="bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_#253D2C] space-y-6 animate-in zoom-in-98 duration-200">
          <div className="flex items-center justify-between border-b-2 border-[#253D2C]/20 pb-3">
            <h3 className="font-pixel text-sm sm:text-base font-bold text-[#185B38]">
              {t.formContributeTitle}
            </h3>
            <button
              onClick={() => setIsFormOpen(false)}
              className="p-1 rounded-lg text-[#253D2C]/60 hover:text-[#253D2C] hover:bg-[#E9E0B4] cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Destination Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
                  {t.fieldDestination}
                </label>
                <select
                  value={destId}
                  onChange={(e) => setDestId(e.target.value as DestinationId)}
                  className="w-full px-3.5 py-2.5 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] font-medium outline-none focus:bg-white focus:border-[#55C83F]"
                >
                  <option value="gabugan">Desa Wisata Gabugan (Sleman, D.I. Yogyakarta)</option>
                  <option value="pengilon">Pengilon Edupark (Temanggung, Jawa Tengah)</option>
                </select>
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
                  {t.fieldCategory}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] font-medium outline-none focus:bg-white focus:border-[#55C83F]"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Place Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
                {t.fieldName}
              </label>
              <input
                type="text"
                value={placeName}
                onChange={(e) => setPlaceName(e.target.value)}
                placeholder="Contoh: Sudut Rindang Kebun Salak Pak Bejo"
                className="w-full px-4 py-2.5 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] font-medium outline-none focus:bg-white focus:border-[#55C83F]"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
                {t.fieldDescription}
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ceritakan apa yang membuat tempat ini unik, suasana alamnya, atau kearifan lokal yang kamu temui..."
                className="w-full px-4 py-2.5 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] font-medium outline-none focus:bg-white focus:border-[#55C83F]"
                required
              />
            </div>

            {/* Photo Upload Area */}
            <div className="space-y-2">
              <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
                {t.fieldPhoto}
              </label>

              {!imagePreview ? (
                <label className="border-2 border-dashed border-[#253D2C] hover:border-[#185B38] bg-[#FFF9E6] hover:bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors shadow-inner">
                  <Upload size={24} className="text-[#185B38]" />
                  <span className="font-mono text-xs font-bold text-[#185B38]">
                    {isCompressing ? 'Memproses foto...' : t.photoUploadPlaceholder}
                  </span>
                  <span className="font-mono text-[10px] text-[#253D2C]/60">
                    {t.photoUploadHelp}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="relative rounded-2xl overflow-hidden border-2 border-[#253D2C] max-w-sm">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-48 object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-[#D96546] text-white cursor-pointer shadow hover:scale-105"
                    title="Ganti Foto"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              {uploadError && (
                <p className="text-xs font-mono text-[#D96546] font-bold">⚠ {uploadError}</p>
              )}
            </div>

            {/* Caption & Date Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
                  {t.fieldCaption}
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Keterangan singkat foto..."
                  className="w-full px-3.5 py-2 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] outline-none focus:bg-white focus:border-[#55C83F]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-pixel text-[#253D2C] uppercase font-bold">
                  {t.fieldDate}
                </label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl font-mono text-xs text-[#253D2C] outline-none focus:bg-white focus:border-[#55C83F]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isCompressing}
                className="w-full py-3.5 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] font-pixel text-xs font-black uppercase tracking-wider shadow-[0_4px_0_0_#253D2C] cursor-pointer flex items-center justify-center gap-2 transition-all active:translate-y-0.5"
              >
                <Sparkles size={16} className="text-[#FFD34F]" />
                <span>{t.btnSubmitContribution}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Contributions Gallery Grid */}
      <div className="space-y-4">
        <h3 className="font-pixel text-sm font-bold text-[#185B38]">
          {t.myContributionsTitle} ({contributions.length})
        </h3>

        {contributions.length === 0 ? (
          <div className="p-8 rounded-3xl bg-[#FFF1C9] border-3 border-dashed border-[#253D2C] text-center space-y-2 shadow-[0_4px_0_0_#253D2C]">
            <Camera size={36} className="text-[#98613C] mx-auto" />
            <p className="font-mono text-xs text-[#253D2C] font-medium">
              {t.noContributionsYet}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contributions.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border-3 border-[#253D2C] bg-[#FFF1C9] overflow-hidden flex flex-col justify-between shadow-[0_6px_0_0_#253D2C] group hover:-translate-y-1 transition-all"
              >
                {/* Photo Display */}
                <div className="relative aspect-video bg-[#E9E0B4] border-b-2 border-[#253D2C] overflow-hidden">
                  <img
                    src={item.photoUrl}
                    alt={item.placeName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-[#FFF1C9] border border-[#253D2C] text-[10px] font-mono font-bold text-[#185B38]">
                    {item.destinationId === 'gabugan' ? 'Gabugan, Sleman' : 'Pengilon, Temanggung'}
                  </div>

                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#FFF1C9] border border-[#253D2C] text-[10px] font-mono text-[#78350F] font-semibold">
                    Draf Lokal
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-[#D96546] font-bold uppercase">
                      {item.category}
                    </div>
                    <h4 className="font-pixel text-xs font-bold text-[#185B38] mt-0.5">
                      {item.placeName}
                    </h4>
                    <p className="text-xs text-[#253D2C] font-mono mt-1 line-clamp-2 font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Contributor Card Footer */}
                  <div className="pt-3 border-t-2 border-[#253D2C]/20 flex items-center justify-between text-[11px] font-mono text-[#253D2C] mt-2">
                    <div className="flex items-center gap-1.5 font-bold">
                      <AvatarSprite avatarId={item.contributorAvatar} size="sm" />
                      <span>{item.contributorNickname}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectContributionAttraction(item)}
                        className="p-1.5 rounded-lg bg-[#FFD34F] hover:bg-[#FFE07D] border border-[#253D2C] text-[#78350F] cursor-pointer shadow-[0_1px_0_0_#253D2C]"
                        title="Buka Informasi di Peta"
                      >
                        <ExternalLink size={14} />
                      </button>

                      <button
                        onClick={() => {
                          onDeleteContribution(item.id);
                          deletePhotoBlob(item.id);
                          sfx.playRemove();
                        }}
                        className="p-1.5 rounded-lg bg-[#F07870]/30 hover:bg-[#F07870] border border-[#D96546] text-[#D96546] hover:text-white cursor-pointer shadow-[0_1px_0_0_#253D2C]"
                        title={t.deleteContribution}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
