import { useState, type ComponentProps } from 'react';

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;
type Feedback = { type: 'error' | 'success'; message: string } | null;

export interface NewRoom {
  name: string;
  code: string;
  building: string;
  floor: number;
  category: string;
  capacity: number;
  status: 'available' | 'in-use' | 'maintenance';
  facilities: string[];
}

interface AddRoomModalProps {
  onClose: () => void;
  onSave: (room: NewRoom) => void;
}

const BUILDINGS = [
  { value: 'Gedung Rektorat', label: 'Gedung Rektorat' },
  { value: 'Gedung FTI', label: 'Gedung Fakultas Teknik & Informatika' },
  { value: 'Gedung Ekonomi & Bisnis', label: 'Gedung Ekonomi & Bisnis' },
  { value: 'Gedung Kuliah Bersama', label: 'Gedung Kuliah Bersama' },
  { value: 'Student Center', label: 'Student Center' },
];

const FLOORS = [1, 2, 3, 4].map((n) => ({ value: String(n), label: `Lantai ${n}` }));

const CATEGORIES = [
  { value: 'kuliah', label: 'Ruang Kuliah' },
  { value: 'lab', label: 'Laboratorium' },
  { value: 'seminar', label: 'Ruang Seminar' },
  { value: 'aula', label: 'Aula / Auditorium' },
  { value: 'rapat', label: 'Ruang Rapat' },
];

const CAPACITIES = [
  { value: '25', label: '20 – 30 Orang' },
  { value: '50', label: '40 – 60 Orang' },
  { value: '100', label: '80 – 120 Orang' },
  { value: '250', label: '150 – 350 Orang' },
];

const STATUSES = [
  { value: 'available', label: 'Tersedia' },
  { value: 'in-use', label: 'Dipakai' },
  { value: 'maintenance', label: 'Dalam Perawatan' },
];

const FIELD_CLASS =
  'w-full px-gutter-md py-gutter-sm rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden transition-colors duration-120 ease-out';
const TEXT_FIELD_CLASS = `${FIELD_CLASS} font-body text-body-md`;
const LABEL_CLASS = 'font-label text-label-md text-light-on-surface';
const SECTION_TITLE_CLASS = 'font-title text-title-md text-light-on-surface';
const ROW_CLASS = 'grid grid-cols-1 sm:grid-cols-2 gap-gutter-md';

function SelectField({ label, name, options }: { label: string; name: string; options: { value: string; label: string }[] }) {
  return (
    <label className="flex flex-col gap-gutter-xs">
      <span className={LABEL_CLASS}>{label}</span>
      <select name={name} className={TEXT_FIELD_CLASS}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

export default function AddRoomModal({ onClose, onSave }: AddRoomModalProps) {
  const [feedback, setFeedback] = useState<Feedback>(null);

  const handleSubmit: SubmitHandler = (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const data = new FormData(formElement);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const name = text('roomName');
    const code = text('roomCode');

    if (!name || !code) {
      setFeedback({ type: 'error', message: 'Mohon lengkapi nama ruangan dan kode ruangan terlebih dahulu.' });
      return;
    }

    onSave({
      name,
      code,
      building: text('building'),
      floor: Number(text('floor')),
      category: text('category'),
      capacity: Number(text('capacity')),
      status: text('status') as NewRoom['status'],
      facilities: text('facilities').split(',').map((s) => s.trim()).filter(Boolean),
    });
    formElement.reset();
    setFeedback({ type: 'success', message: `Ruangan ${name} (${code}) berhasil ditambahkan ke inventaris kampus.` });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/40"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-room-heading"
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-xl p-gutter-xl flex flex-col gap-gutter-lg text-light-on-surface font-body antialiased"
      >
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <h2 id="modal-room-heading" className="font-headline text-headline-md text-light-on-surface text-balance">
              Tambah Ruangan Baru
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Daftarkan ruang kuliah, laboratorium, atau aula baru ke dalam inventaris fasilitas kampus.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup modal tambah ruangan"
            onClick={onClose}
            className="inline-flex items-center justify-center p-gutter-sm rounded-[8px] cursor-pointer text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-120 ease-out"
          >
            <span className="material-symbols-outlined text-title-lg!" aria-hidden="true">close</span>
          </button>
        </div>

        <form className="flex flex-col gap-gutter-lg" onSubmit={handleSubmit} noValidate>
          <section aria-labelledby="section-identitas-modal" className="flex flex-col gap-gutter-md">
            <h3 id="section-identitas-modal" className={SECTION_TITLE_CLASS}>Identitas Ruangan</h3>
            <div className={ROW_CLASS}>
              <label className="flex flex-col gap-gutter-xs">
                <span className={LABEL_CLASS}>Nama Ruangan</span>
                <input name="roomName" type="text" required placeholder="contoh: Ruang Kuliah 208" className={TEXT_FIELD_CLASS} />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className={LABEL_CLASS}>Kode Ruangan</span>
                <input name="roomCode" type="text" required placeholder="contoh: R-208" className={`${FIELD_CLASS} font-mono text-mono-sm`} />
              </label>
            </div>
          </section>

          <hr className="border-t border-light-outline-variant" />

          <section aria-labelledby="section-lokasi-modal" className="flex flex-col gap-gutter-md">
            <h3 id="section-lokasi-modal" className={SECTION_TITLE_CLASS}>Lokasi, Kapasitas &amp; Fasilitas</h3>
            <div className={ROW_CLASS}>
              <SelectField label="Gedung / Fakultas" name="building" options={BUILDINGS} />
            </div>
            <div className={ROW_CLASS}>
              <SelectField label="Lantai" name="floor" options={FLOORS} />
              <SelectField label="Kategori Ruangan" name="category" options={CATEGORIES} />
            </div>
            <div className={ROW_CLASS}>
              <SelectField label="Kapasitas Maksimal" name="capacity" options={CAPACITIES} />
              <SelectField label="Status Ketersediaan" name="status" options={STATUSES} />
            </div>
            <label className="flex flex-col gap-gutter-xs">
              <span className={LABEL_CLASS}>Fasilitas &amp; Catatan Ruangan</span>
              <input name="facilities" type="text" placeholder="contoh: Proyektor LCD, AC Sentral, Sistem Audio, Papan Tulis Kaca" className={TEXT_FIELD_CLASS} />
            </label>
          </section>

          {feedback && (
            <div
              role="alert"
              className={`px-gutter-md py-gutter-sm rounded-[8px] font-body text-body-md ${
                feedback.type === 'error'
                  ? 'bg-light-error-container text-light-on-error-container'
                  : 'bg-light-surface-container border border-success text-success'
              }`}
            >
              {feedback.message}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-gutter-sm rounded-[8px] cursor-pointer border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-label text-label-lg transition-colors duration-120 ease-out"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-[8px] cursor-pointer bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-120 ease-out"
            >
              <span className="material-symbols-outlined text-title-lg!" aria-hidden="true">save</span>
              <span className="font-label text-label-lg">Simpan Ruangan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}