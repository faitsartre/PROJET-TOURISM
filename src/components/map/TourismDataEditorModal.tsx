import React, { useState } from 'react';
import { AttractionInfo } from '../../types/village';
import { X, Plus, Save, Download, Upload, RotateCcw, Check, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { sfx } from '../../utils/sfx';

interface TourismDataEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  attractions: Record<string, AttractionInfo>;
  onSaveAttractions: (updated: Record<string, AttractionInfo>) => void;
  onResetDefault: () => void;
}

export const TourismDataEditorModal: React.FC<TourismDataEditorModalProps> = ({
  isOpen,
  onClose,
  attractions,
  onSaveAttractions,
  onResetDefault,
}) => {
  if (!isOpen) return null;

  const attractionList = Object.values(attractions);
  const [selectedId, setSelectedId] = useState<string>(attractionList[0]?.id || '');
  const [formData, setFormData] = useState<Record<string, AttractionInfo>>(attractions);
  const [savedNotice, setSavedNotice] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [showImportArea, setShowImportArea] = useState(false);
  const [importError, setImportError] = useState('');

  const currentItem = formData[selectedId] || attractionList[0];

  const handleFieldChange = (field: keyof AttractionInfo, value: unknown) => {
    if (!currentItem) return;
    setFormData((prev) => ({
      ...prev,
      [currentItem.id]: {
        ...prev[currentItem.id],
        [field]: value,
      },
    }));
  };

  const handleSaveAll = () => {
    onSaveAttractions(formData);
    setSavedNotice(true);
    sfx.playQuestComplete();
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'ruangdesa_data_wisata.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    sfx.playClick();
  };

  const handleImportJson = () => {
    try {
      setImportError('');
      const parsed = JSON.parse(importJsonText);
      if (typeof parsed === 'object' && parsed !== null) {
        setFormData(parsed);
        onSaveAttractions(parsed);
        setShowImportArea(false);
        setImportJsonText('');
        setSavedNotice(true);
        sfx.playQuestComplete();
        setTimeout(() => setSavedNotice(false), 2500);
      } else {
        setImportError('Format JSON tidak valid.');
      }
    } catch {
      setImportError('Gagal memproses JSON. Pastikan sintaks benar.');
    }
  };

  const handleAddNew = () => {
    const newId = `attraction_${Date.now()}`;
    const newAttraction: AttractionInfo = {
      id: newId,
      destinationId: 'gabugan',
      destinationName: 'Desa Wisata Gabugan',
      region: 'Turi, Sleman, D.I. Yogyakarta',
      name: 'Titik Wisata Baru',
      categoryName: 'Daya Tarik Budaya',
      badge: 'Destinasi Baru',
      tagline: 'Pesona baru di Desa Wisata RuangDesa',
      description: 'Tuliskan deskripsi lengkap mengenai daya tarik ini...',
      culturalNote: 'Ceritakan nilai budaya dan kearifan lokal di sini...',
      ticketPrice: 'Gratis / Sukarela',
      openingHours: '08:00 - 17:00 WIB',
      facilities: ['Toilet', 'Area Parkir', 'Pemandu Lokal'],
      tips: 'Kenakan pakaian sopan dan nikmati suasana pedesaan.',
      officialSourceUrl: 'https://www.desawisatagabugan.com/en',
      verificationStatus: 'verified',
      imageTheme: 'rumah',
      experienceType: 'Eksplorasi Budaya',
      activities: ['Melihat suasana desa', 'Berbincang santai'],
      suggestedDuration: '45 Menit',
      localProduct: 'Hasil bumi lokal',
    };

    setFormData((prev) => ({
      ...prev,
      [newId]: newAttraction,
    }));
    setSelectedId(newId);
    sfx.playClick();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-[#253D2C]/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FFF1C9] border-4 border-[#253D2C] rounded-3xl shadow-[0_8px_0_0_#253D2C] overflow-hidden text-[#253D2C] flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 md:p-5 bg-[#FFF9E6] border-b-3 border-[#253D2C] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#55C83F] border-2 border-[#253D2C] flex items-center justify-center shadow-[0_2px_0_0_#253D2C]">
              <SlidersHorizontal size={16} className="text-[#185B38]" />
            </div>
            <div>
              <h3 className="font-pixel text-xs sm:text-sm font-bold text-[#185B38] tracking-tight flex items-center gap-2">
                <span>PANEL PENGELOLA & DATA WISATA DESA</span>
                {savedNotice && (
                  <span className="bg-[#55C83F] text-[#185B38] border border-[#253D2C] text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                    <Check size={12} /> Tersimpan!
                  </span>
                )}
              </h3>
              <p className="text-xs text-[#253D2C]/80 font-mono font-medium">
                Sesuaikan informasi daya tarik untuk diaplikasikan ke desa wisata Anda
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              sfx.playClick();
            }}
            className="w-8 h-8 rounded-xl bg-[#FFF1C9] hover:bg-white text-[#253D2C] border-2 border-[#253D2C] flex items-center justify-center transition-all cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content Split: Left Sidebar List, Right Form Editor */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden font-mono">
          {/* Left Column: Attraction Selector */}
          <div className="w-full md:w-72 bg-[#FFF9E6] border-b md:border-b-0 md:border-r-3 border-[#253D2C] p-3 overflow-y-auto shrink-0 flex flex-col gap-1.5">
            <div className="flex items-center justify-between pb-2 mb-1 border-b-2 border-[#253D2C]/20">
              <span className="text-xs font-bold font-pixel uppercase tracking-wider text-[#185B38]">
                Daftar Lokasi ({Object.keys(formData).length})
              </span>
              <button
                onClick={handleAddNew}
                className="text-xs bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border border-[#253D2C] px-2 py-1 rounded-lg font-pixel font-bold flex items-center gap-1 cursor-pointer shadow-[0_1px_0_0_#253D2C]"
              >
                <Plus size={12} /> Tambah
              </button>
            </div>

            {Object.values(formData).map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedId(item.id);
                  sfx.playClick();
                }}
                className={`p-2.5 rounded-xl text-left transition-all cursor-pointer w-full border-2 ${
                  selectedId === item.id
                    ? 'bg-[#FFD34F] border-[#253D2C] text-[#78350F] font-bold shadow-[0_2px_0_0_#253D2C]'
                    : 'bg-[#FFF1C9] border-[#253D2C]/30 text-[#253D2C] hover:bg-white'
                }`}
              >
                <div className="text-xs font-bold truncate">{item.name}</div>
                <div className="text-[10px] text-[#253D2C]/70 truncate font-semibold">{item.categoryName}</div>
              </button>
            ))}
          </div>

          {/* Right Column: Form Fields */}
          <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
            {currentItem ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                      Nama Daya Tarik / Bangunan
                    </label>
                    <input
                      type="text"
                      value={currentItem.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                      Kategori Wisata
                    </label>
                    <input
                      type="text"
                      value={currentItem.categoryName}
                      onChange={(e) => handleFieldChange('categoryName', e.target.value)}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                      Label / Badge (Cth: Warisan Budaya, Kuliner Khas)
                    </label>
                    <input
                      type="text"
                      value={currentItem.badge}
                      onChange={(e) => handleFieldChange('badge', e.target.value)}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                      Ikon Visual Tema
                    </label>
                    <select
                      value={currentItem.imageTheme}
                      onChange={(e) => handleFieldChange('imageTheme', e.target.value as AttractionInfo['imageTheme'])}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    >
                      <option value="rumah">Rumah Warga & Pawon</option>
                      <option value="homestay">Homestay Pondok Melati</option>
                      <option value="kebun">Kebun Sayur Organik</option>
                      <option value="bunga">Kebun Bunga Warna-Warni</option>
                      <option value="salak">Kebun Salak Pondoh</option>
                      <option value="balai">Balai Warga & Pendopo</option>
                      <option value="batik">Lokakarya Batik</option>
                      <option value="glamping">Glamping Tend</option>
                      <option value="kolam">Kolam Renang Edupark</option>
                      <option value="cafe">Cafe & Resto</option>
                      <option value="sawah">Sawah Terasering</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                    Slogan / Tagline Singkat
                  </label>
                  <input
                    type="text"
                    value={currentItem.tagline}
                    onChange={(e) => handleFieldChange('tagline', e.target.value)}
                    className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                    Deskripsi Daya Tarik & Cerita
                  </label>
                  <textarea
                    rows={3}
                    value={currentItem.description}
                    onChange={(e) => handleFieldChange('description', e.target.value)}
                    className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                    Kearifan Lokal / Filosofi Budaya
                  </label>
                  <textarea
                    rows={2}
                    value={currentItem.culturalNote}
                    onChange={(e) => handleFieldChange('culturalNote', e.target.value)}
                    className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#185B38] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                      Harga Tiket / Biaya Kunjungan
                    </label>
                    <input
                      type="text"
                      value={currentItem.ticketPrice}
                      onChange={(e) => handleFieldChange('ticketPrice', e.target.value)}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                      Jam Buka / Operasional
                    </label>
                    <input
                      type="text"
                      value={currentItem.openingHours}
                      onChange={(e) => handleFieldChange('openingHours', e.target.value)}
                      className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                    Fasilitas (Pisahkan dengan tanda koma)
                  </label>
                  <input
                    type="text"
                    value={currentItem.facilities.join(', ')}
                    onChange={(e) =>
                      handleFieldChange(
                        'facilities',
                        e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                      )
                    }
                    className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#185B38] mb-1 font-pixel">
                    Tips Pengunjung
                  </label>
                  <input
                    type="text"
                    value={currentItem.tips}
                    onChange={(e) => handleFieldChange('tips', e.target.value)}
                    className="w-full bg-[#FFF9E6] border-2 border-[#253D2C] rounded-xl px-3 py-2 text-xs text-[#253D2C] font-mono outline-none focus:bg-white focus:border-[#55C83F]"
                  />
                </div>
              </>
            ) : (
              <div className="text-[#253D2C]/70 text-center py-12 text-sm font-mono font-medium">
                Pilih atau tambahkan lokasi wisata dari daftar samping.
              </div>
            )}
          </div>
        </div>

        {/* JSON Import Area Drawer (Collapsible) */}
        {showImportArea && (
          <div className="p-4 bg-[#FFF9E6] border-t-3 border-[#253D2C] shrink-0 space-y-2 font-mono">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#185B38] font-pixel">Tempel Data JSON Wisata:</span>
              <button
                onClick={() => setShowImportArea(false)}
                className="text-xs text-[#253D2C] hover:text-[#185B38] font-bold"
              >
                ✕ Tutup
              </button>
            </div>
            <textarea
              rows={3}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder="Tempel format JSON di sini..."
              className="w-full bg-white border-2 border-[#253D2C] rounded-xl p-2.5 text-xs font-mono text-[#253D2C] outline-none"
            />
            {importError && (
              <div className="text-xs text-[#D96546] font-bold flex items-center gap-1">
                <AlertCircle size={12} /> {importError}
              </div>
            )}
            <button
              onClick={handleImportJson}
              className="px-3 py-1.5 bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] rounded-xl text-xs font-pixel font-bold cursor-pointer shadow-[0_2px_0_0_#253D2C]"
            >
              Terapkan JSON
            </button>
          </div>
        )}

        {/* Bottom Actions Bar */}
        <div className="p-4 bg-[#FFF9E6] border-t-3 border-[#253D2C] flex flex-wrap items-center justify-between gap-3 shrink-0 font-mono">
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJson}
              className="px-3 py-1.5 rounded-xl bg-[#FFF1C9] hover:bg-white border-2 border-[#253D2C] text-xs font-bold text-[#253D2C] flex items-center gap-1.5 cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
            >
              <Download size={13} /> Ekspor JSON
            </button>
            <button
              onClick={() => setShowImportArea(!showImportArea)}
              className="px-3 py-1.5 rounded-xl bg-[#FFF1C9] hover:bg-white border-2 border-[#253D2C] text-xs font-bold text-[#253D2C] flex items-center gap-1.5 cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
            >
              <Upload size={13} /> Impor JSON
            </button>
            <button
              onClick={() => {
                if (window.confirm('Kembalikan semua data wisata ke pengaturan default?')) {
                  onResetDefault();
                  onClose();
                  sfx.playClick();
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-[#F07870]/20 hover:bg-[#F07870] border-2 border-[#D96546] text-xs font-bold text-[#D96546] hover:text-white flex items-center gap-1.5 cursor-pointer shadow-[0_2px_0_0_#253D2C] active:translate-y-0.5"
            >
              <RotateCcw size={13} /> Reset Default
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveAll}
              className="px-4 py-2 rounded-xl bg-[#55C83F] hover:bg-[#75D94B] text-[#185B38] border-2 border-[#253D2C] text-xs font-pixel font-bold flex items-center gap-1.5 shadow-[0_3px_0_0_#253D2C] active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Save size={14} /> Simpan Perubahan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
