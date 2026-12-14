import { useState, type ChangeEvent, type ComponentProps } from 'react';
import Icon from '../assets/Icon';
import Sidebar from '../assets/Sidebar';

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;
type Feedback = { type: 'error' | 'success'; message: string } | null;

const ROOMS = {
  'aula-utama': {
    name: 'Aula Utama Gedung A',
    capacity: 350,
    location: 'Gedung Rektorat • Lantai 1',
    facilities: ['Proyektor', 'Sistem Audio', 'AC Sentral'],
  },
  'lab-komputer-2': {
    name: 'Lab Komputer Terpadu 2',
    capacity: 45,
    location: 'Gedung FTI • Lantai 3',
    facilities: ['45 Unit PC', 'Proyektor', 'AC'],
  },
  'seminar-b204': {
    name: 'Ruang Seminar B-204',
    capacity: 80,
    location: 'Gedung B • Lantai 2',
    facilities: ['LCD TV', 'Mikrofon', 'AC'],
  },
  'kuliah-302': {
    name: 'Ruang Kuliah 302',
    capacity: 60,
    location: 'Gedung Kuliah • Lantai 3',
    facilities: ['Proyektor', 'Papan Tulis', 'AC'],
  },
  'studio-c101': {
    name: 'Studio Multimedia C-101',
    capacity: 25,
    location: 'Gedung C • Lantai 1',
    facilities: ['Kamera', 'Lighting', 'Peredam Suara'],
  },
};

type RoomId = keyof typeof ROOMS;

const EXTRAS = [
  { value: 'proyektor', label: 'Proyektor & Layar' },
  { value: 'audio', label: 'Sistem Audio & Mikrofon' },
  { value: 'kursi', label: 'Kursi Tambahan' },
];

const SCHEDULE = [
  { title: 'Rapat Koordinasi Dekanat', unit: 'Dekanat FTI', time: '13:00 – 15:30' },
  { title: 'Gladi Bersih Seminar', unit: 'BEM Fakultas Teknik', time: '16:00 – 18:00' },
];

const INITIAL_FORM = {
  room: 'aula-utama' as RoomId,
  date: '2026-12-16',
  startTime: '09:00',
  endTime: '12:00',
  pic: '',
  org: '',
  idNumber: '',
  phone: '',
  purpose: '',
  extras: ['proyektor'],
};

const CARD_CLASS = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm';
const FIELD_CLASS =
  'w-full px-gutter-md py-gutter-sm rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden transition-colors duration-120 ease-out';
const TEXT_FIELD_CLASS = `${FIELD_CLASS} font-body text-body-md`;
const MONO_FIELD_CLASS = `${FIELD_CLASS} font-mono text-mono-sm tabular-nums`;
const LABEL_CLASS = 'font-label text-label-md text-light-on-surface';

export default function BookingFormPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const room = ROOMS[form.room];

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleExtra = (value: string) =>
    setForm((prev) => ({
      ...prev,
      extras: prev.extras.includes(value)
        ? prev.extras.filter((item) => item !== value)
        : [...prev.extras, value],
    }));

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setFeedback(null);
  };

  const handleSubmit: SubmitHandler = (event) => {
    event.preventDefault();
    if (!form.pic.trim() || !form.org.trim() || !form.purpose.trim()) {
      setFeedback({
        type: 'error',
        message: 'Mohon lengkapi nama penanggung jawab, unit peminjam, dan keperluan kegiatan.',
      });
      return;
    }
    // TODO: kirim data `form` ke API
    setFeedback({
      type: 'success',
      message: `Peminjaman ruangan berhasil dicatat dan dijadwalkan untuk ${form.org.trim()}.`,
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body antialiased">
      <Sidebar />

      <main className="flex-1 min-w-0 p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Peminjaman Ruangan</h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Catat pengajuan peminjaman ruang kuliah, aula, atau laboratorium baru serta periksa ketersediaan jadwal sebelum konfirmasi.
          </p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start">
          <section aria-label="Formulir Peminjaman Ruangan" className={`${CARD_CLASS} xl:col-span-8 p-gutter-lg md:p-gutter-xl`}>
            <form className="flex flex-col gap-gutter-lg" onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-light-outline-variant">
                <h2 className="font-headline text-headline-md text-light-on-surface">Detail Pengajuan</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Lengkapi data peminjam, pilihan ruangan, serta waktu pelaksanaan kegiatan.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>Pilih Ruangan</span>
                  <select name="room" value={form.room} onChange={handleChange} className={TEXT_FIELD_CLASS}>
                    {Object.entries(ROOMS).map(([id, item]) => (
                      <option key={id} value={id}>
                        {item.name} ({item.capacity} org)
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>Tanggal Penggunaan</span>
                  <input name="date" type="date" required value={form.date} onChange={handleChange} className={TEXT_FIELD_CLASS} />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>Jam Mulai</span>
                  <input name="startTime" type="time" required value={form.startTime} onChange={handleChange} className={MONO_FIELD_CLASS} />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>Jam Selesai</span>
                  <input name="endTime" type="time" required value={form.endTime} onChange={handleChange} className={MONO_FIELD_CLASS} />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>Penanggung Jawab</span>
                  <input name="pic" type="text" required placeholder="Nama lengkap mahasiswa / dosen" value={form.pic} onChange={handleChange} className={TEXT_FIELD_CLASS} />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>Unit / Organisasi Peminjam</span>
                  <input name="org" type="text" required placeholder="contoh: HIMA Informatika / Prodi" value={form.org} onChange={handleChange} className={TEXT_FIELD_CLASS} />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>NIM / NIP Penanggung Jawab</span>
                  <input name="idNumber" type="text" required placeholder="contoh: 2023104501" value={form.idNumber} onChange={handleChange} className={MONO_FIELD_CLASS} />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className={LABEL_CLASS}>Nomor WhatsApp / Telepon</span>
                  <input name="phone" type="tel" inputMode="numeric" required placeholder="0812-3456-7890" value={form.phone} onChange={handleChange} className={MONO_FIELD_CLASS} />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className={LABEL_CLASS}>Keperluan Kegiatan</span>
                <textarea name="purpose" rows={3} required placeholder="Tuliskan nama acara, estimasi jumlah peserta, dan catatan fasilitas tambahan..." value={form.purpose} onChange={handleChange} className={TEXT_FIELD_CLASS} />
              </label>

              <fieldset className="flex flex-col gap-gutter-sm">
                <legend className={`${LABEL_CLASS} mb-gutter-xs`}>Perlengkapan Tambahan (Opsional)</legend>
                <div className="flex flex-wrap gap-gutter-md">
                  {EXTRAS.map((extra) => (
                    <label key={extra.value} className="inline-flex items-center gap-gutter-sm cursor-pointer">
                      <input
                        type="checkbox"
                        name="extras"
                        value={extra.value}
                        checked={form.extras.includes(extra.value)}
                        onChange={() => toggleExtra(extra.value)}
                        className="rounded-sm border-light-outline-variant text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-body text-body-md text-light-on-surface">{extra.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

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
                  onClick={handleReset}
                  className="px-gutter-lg py-gutter-sm rounded-[8px] cursor-pointer border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-label text-label-lg transition-colors duration-120 ease-out"
                >
                  Atur Ulang
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-[8px] cursor-pointer bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-120 ease-out"
                >
                  <Icon name="check_circle" />
                  <span className="font-label text-label-lg">Simpan Peminjaman</span>
                </button>
              </div>
            </form>
          </section>

          <aside aria-label="Informasi Ketersediaan Ruangan" className="xl:col-span-4 flex flex-col gap-gutter-lg">
            <section className={`${CARD_CLASS} p-gutter-lg flex flex-col gap-gutter-md`}>
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-md text-light-on-surface">{room.name}</h2>
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container text-success font-label text-label-md">
                  Tersedia
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {room.location} • Kapasitas {room.capacity} orang
              </p>
              <div className="flex flex-wrap gap-gutter-xs">
                {room.facilities.map((facility) => (
                  <span key={facility} className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface-variant">
                    {facility}
                  </span>
                ))}
              </div>
            </section>

            <section className={`${CARD_CLASS} p-gutter-lg flex flex-col gap-gutter-md`}>
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-md text-light-on-surface">Jadwal Terpakai</h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">16 Des 2026</span>
              </div>
              <div className="divide-y divide-light-outline-variant">
                {SCHEDULE.map((item) => (
                  <div key={item.title} className="py-gutter-sm first:pt-0 last:pb-0 flex items-center justify-between gap-gutter-md">
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface">{item.title}</span>
                      <span className="font-body text-label-md text-light-on-surface-variant">{item.unit}</span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">{item.time}</span>
                  </div>
                ))}
              </div>
              <p className="font-body text-label-md text-light-on-surface-variant pt-gutter-sm border-t border-light-outline-variant">
                Slot pukul 08:00 – 12:30 masih kosong dan dapat langsung disetujui.
              </p>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}