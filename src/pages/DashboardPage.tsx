import { useState, type ComponentProps } from 'react';
import Icon from '../assets/Icon';
import Sidebar from '../assets/Sidebar';

type BookingStatus = 'approved' | 'pending';
type Filter = 'all' | BookingStatus;
type Decision = 'approved' | 'rejected';
type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

interface Booking {
  id: number;
  room: string;
  borrower: string;
  date: string;
  time: string;
  status: BookingStatus;
}

const INITIAL_BOOKINGS: Booking[] = [
  { id: 1, room: 'Aula Utama Gedung A', borrower: 'BEM Fakultas Teknik', date: '14 Des 2026', time: '08:00 – 12:00', status: 'approved' },
  { id: 2, room: 'Lab Komputer Terpadu 2', borrower: 'HIMA Informatika', date: '14 Des 2026', time: '13:00 – 16:00', status: 'pending' },
  { id: 3, room: 'Ruang Seminar B-204', borrower: 'Prodi Manajemen', date: '15 Des 2026', time: '09:00 – 11:30', status: 'approved' },
  { id: 4, room: 'Ruang Kuliah 302', borrower: 'UKM Debat Bahasa', date: '15 Des 2026', time: '15:30 – 18:00', status: 'pending' },
  { id: 5, room: 'Auditorium Pascasarjana', borrower: 'Dekanat FTI', date: '16 Des 2026', time: '08:30 – 12:30', status: 'approved' },
  { id: 6, room: 'Studio Multimedia C-101', borrower: 'LPM Pers Kampus', date: '16 Des 2026', time: '13:30 – 16:30', status: 'pending' },
  { id: 7, room: 'Ruang Rapat Senat', borrower: 'Senat Mahasiswa', date: '17 Des 2026', time: '10:00 – 12:00', status: 'approved' },
];

const APPROVALS = [
  { id: 1, room: 'Lab Komputer Terpadu 2', detail: 'HIMA Informatika • 14 Des, 13:00' },
  { id: 2, room: 'Ruang Kuliah 302', detail: 'UKM Debat • 15 Des, 15:30' },
  { id: 3, room: 'Studio Multimedia C-101', detail: 'LPM Pers • 16 Des, 13:30' },
];

const ROOMS = [
  'Aula Utama Gedung A',
  'Lab Komputer Terpadu 2',
  'Ruang Seminar B-204',
  'Ruang Kuliah 302',
  'Studio Multimedia C-101',
];

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Menunggu' },
  { value: 'approved', label: 'Disetujui' },
];

const STATUS_BADGE: Record<BookingStatus, { label: string; className: string }> = {
  approved: { label: 'Disetujui', className: 'text-success' },
  pending: { label: 'Menunggu', className: 'text-light-secondary' },
};

const FIELD_CLASS =
  'w-full px-gutter-md py-gutter-sm rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden';

const PRIMARY_BUTTON_CLASS =
  'rounded-[8px] cursor-pointer bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-120 ease-out';

const CARD_CLASS = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg';

const LABEL_CLASS = 'font-label text-label-md text-light-on-surface';

function MetricCard(props: { title: string; value: number; unit: string; icon: string; iconColor: string }) {
  return (
    <article className={`${CARD_CLASS} p-gutter-lg flex flex-col justify-between gap-gutter-md`}>
      <div className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-label text-label-lg text-light-on-surface">{props.title}</h2>
        <Icon name={props.icon} className={`text-title-lg! ${props.iconColor}`} />
      </div>
      <div className="flex items-center gap-gutter-sm">
        <span className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-[8px] bg-light-primary text-light-on-primary font-headline text-headline-md tabular-nums">
          {props.value}
        </span>
        <span className="font-body text-body-md text-light-on-surface-variant">{props.unit}</span>
      </div>
    </article>
  );
}

function BookingModal({ onClose, onSave }: { onClose: () => void; onSave: (booking: Booking) => void }) {
  const handleSubmit: SubmitHandler = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    if (!text('borrower')) return;

    onSave({
      id: Date.now(),
      room: text('room'),
      borrower: text('borrower'),
      date: text('date'),
      time: text('time'),
      status: text('status') as BookingStatus,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/40"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`${CARD_CLASS} w-full max-w-lg shadow-lg p-gutter-lg flex flex-col gap-gutter-lg`}>
        <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-light-outline-variant">
          <h2 id="booking-modal-title" className="font-headline text-headline-md text-light-on-surface">
            Catat Peminjaman Baru
          </h2>
          <button
            type="button"
            aria-label="Tutup formulir"
            onClick={onClose}
            className="p-gutter-xs rounded-[8px] cursor-pointer text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface"
          >
            <Icon name="close" />
          </button>
        </div>

        <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-gutter-xs">
            <span className={LABEL_CLASS}>Ruangan</span>
            <select name="room" className={`${FIELD_CLASS} font-body text-body-md`}>
              {ROOMS.map((room) => (
                <option key={room} value={room}>{room}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className={LABEL_CLASS}>Unit / Peminjam</span>
            <input name="borrower" type="text" required placeholder="contoh: HIMA Informatika" className={`${FIELD_CLASS} font-body text-body-md`} />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className={LABEL_CLASS}>Tanggal</span>
              <input name="date" type="text" required defaultValue="18 Des 2026" className={`${FIELD_CLASS} font-body text-body-md`} />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className={LABEL_CLASS}>Rentang Waktu</span>
              <input name="time" type="text" required defaultValue="09:00 – 12:00" className={`${FIELD_CLASS} font-mono text-mono-sm`} />
            </label>
          </div>
          <label className="flex flex-col gap-gutter-xs">
            <span className={LABEL_CLASS}>Status Awal</span>
            <select name="status" className={`${FIELD_CLASS} font-body text-body-md`}>
              <option value="approved">Disetujui</option>
              <option value="pending">Menunggu</option>
            </select>
          </label>
          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-gutter-sm rounded-[8px] cursor-pointer border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container font-label text-label-lg"
            >
              Batal
            </button>
            <button type="submit" className={`${PRIMARY_BUTTON_CLASS} px-gutter-lg py-gutter-sm font-label text-label-lg`}>
              Simpan Jadwal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [filter, setFilter] = useState<Filter>('all');
  const [decisions, setDecisions] = useState<Record<number, Decision>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const visibleBookings = bookings.filter((b) => filter === 'all' || b.status === filter);
  const pendingCount = 12 - Object.keys(decisions).length;

  const decide = (id: number, decision: Decision) =>
    setDecisions((prev) => ({ ...prev, [id]: decision }));

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body antialiased">
      <Sidebar />

      <main className="flex-1 min-w-0 p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Dasbor Sarpras</h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Pantau ketersediaan ruang kuliah, laboratorium, serta tinjau pengajuan peminjaman yang masuk hari ini.
          </p>
        </header>

        <section aria-label="Ringkasan Statistik Ruangan" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <MetricCard title="Menunggu Persetujuan" value={pendingCount} unit="pengajuan baru" icon="pending_actions" iconColor="text-accent" />
          <MetricCard title="Ruangan Terpakai Hari Ini" value={18} unit="sesi aktif" icon="event_busy" iconColor="text-light-on-surface-variant" />
          <MetricCard title="Total Ruangan Tersedia" value={42} unit="siap dipinjam" icon="verified" iconColor="text-success" />
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-start">
          <section aria-label="Daftar Pengajuan Peminjaman" className="xl:col-span-8 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-light-on-surface">Jadwal &amp; Pengajuan Terbaru</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Daftar peminjaman ruang kuliah, laboratorium, dan aula kampus.
                </p>
              </div>
              <div role="tablist" aria-label="Filter status pengajuan" className="flex items-center gap-gutter-xs bg-light-surface-container p-gutter-xs rounded-[8px] border border-light-outline-variant">
                {FILTERS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={filter === value}
                    onClick={() => setFilter(value)}
                    className={`px-gutter-md py-gutter-xs rounded-sm cursor-pointer font-label text-label-md transition-colors duration-120 ease-out ${
                      filter === value
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className={`${CARD_CLASS} overflow-x-auto`}>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                    {['Ruangan', 'Peminjam', 'Waktu', 'Status'].map((heading, i) => (
                      <th
                        key={heading}
                        scope="col"
                        className={`${i === 0 || i === 3 ? 'px-gutter-lg' : 'px-gutter-md'} ${i === 3 ? 'text-right' : ''} py-gutter-md font-label text-label-md text-light-on-surface-variant`}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {visibleBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="px-gutter-lg py-gutter-md font-label text-label-lg text-light-on-surface">{booking.room}</td>
                      <td className="px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface-variant">{booking.borrower}</td>
                      <td className="px-gutter-md py-gutter-md">
                        <div className="flex flex-col">
                          <span className="font-label text-label-md text-light-on-surface">{booking.date}</span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">{booking.time}</span>
                        </div>
                      </td>
                      <td className="px-gutter-lg py-gutter-md text-right">
                        <span className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container font-label text-label-md ${STATUS_BADGE[booking.status].className}`}>
                          {STATUS_BADGE[booking.status].label}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside aria-label="Tindakan Cepat Sarpras" className="xl:col-span-4 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className={`${PRIMARY_BUTTON_CLASS} w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md`}
            >
              <Icon name="add" />
              <span className="font-label text-label-lg">Catat Peminjaman Baru</span>
            </button>

            <section className={`${CARD_CLASS} shadow-sm p-gutter-lg flex flex-col gap-gutter-md`}>
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-md text-light-on-surface">Persetujuan Masuk</h2>
                <span className="font-label text-label-md text-light-secondary">3 mendesak</span>
              </div>

              <div className="divide-y divide-light-outline-variant">
                {APPROVALS.map((item) => (
                  <div key={item.id} className="py-gutter-md first:pt-0 last:pb-0 flex items-center justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <span className="font-label text-label-lg text-light-on-surface truncate">{item.room}</span>
                      <span className="font-body text-label-md text-light-on-surface-variant truncate">{item.detail}</span>
                    </div>
                    <div className="flex items-center gap-gutter-xs shrink-0">
                      {decisions[item.id] ? (
                        <span className={`font-label text-label-md ${decisions[item.id] === 'approved' ? 'text-success' : 'text-light-error'}`}>
                          {decisions[item.id] === 'approved' ? 'Disetujui' : 'Ditolak'}
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            aria-label={`Setujui pengajuan ${item.room}`}
                            onClick={() => decide(item.id, 'approved')}
                            className="w-8 h-8 rounded-full cursor-pointer bg-success text-light-on-primary hover:opacity-90 flex items-center justify-center transition-opacity duration-120"
                          >
                            <Icon name="check" className="text-title-md!" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Tolak pengajuan ${item.room}`}
                            onClick={() => decide(item.id, 'rejected')}
                            className="w-8 h-8 rounded-full cursor-pointer border border-light-error text-light-error hover:bg-light-error hover:text-light-on-error flex items-center justify-center transition-colors duration-120"
                          >
                            <Icon name="close" className="text-title-md!" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>

      {isModalOpen && <BookingModal onClose={() => setIsModalOpen(false)} onSave={addBooking} />}
    </div>
  );
}