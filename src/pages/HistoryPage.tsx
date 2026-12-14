import Sidebar from '../assets/Sidebar';

type HistoryStatus = 'Selesai' | 'Ditolak' | 'Dibatalkan';

interface HistoryItem {
  room: string;
  borrower: string;
  date: string;
  time: string;
  status: HistoryStatus;
}

const HISTORY: HistoryItem[] = [
  { room: 'Aula Utama Gedung A', borrower: 'BEM Fakultas Teknik', date: '12 Des 2026', time: '08:00 – 12:00', status: 'Selesai' },
  { room: 'Lab Komputer Terpadu 2', borrower: 'HIMA Informatika', date: '11 Des 2026', time: '13:00 – 16:00', status: 'Selesai' },
  { room: 'Ruang Seminar B-204', borrower: 'Prodi Manajemen', date: '10 Des 2026', time: '09:00 – 11:30', status: 'Ditolak' },
  { room: 'Auditorium Pascasarjana', borrower: 'Dekanat FTI', date: '09 Des 2026', time: '08:30 – 14:00', status: 'Selesai' },
  { room: 'Studio Multimedia C-101', borrower: 'LPM Pers Kampus', date: '08 Des 2026', time: '13:30 – 16:30', status: 'Dibatalkan' },
  { room: 'Ruang Rapat Senat', borrower: 'Senat Mahasiswa', date: '07 Des 2026', time: '10:00 – 12:30', status: 'Selesai' },
  { room: 'Lab Bahasa 1', borrower: 'Prodi Sastra Inggris', date: '05 Des 2026', time: '09:00 – 11:00', status: 'Selesai' },
  { room: 'Ruang Kuliah 105', borrower: 'HIMA Hukum', date: '04 Des 2026', time: '14:00 – 17:00', status: 'Ditolak' },
  { room: 'Balai Mahasiswa', borrower: 'UKM Paduan Suara', date: '03 Des 2026', time: '16:00 – 19:00', status: 'Selesai' },
  { room: 'Lab Riset AI', borrower: 'Kelompok Riset Visi', date: '01 Des 2026', time: '10:00 – 15:00', status: 'Selesai' },
];

const STATUS_CLASS: Record<HistoryStatus, string> = {
  Selesai: 'bg-light-surface-container text-success',
  Ditolak: 'bg-light-error-container text-light-on-error-container',
  Dibatalkan: 'bg-light-surface-container text-light-on-surface-variant',
};

export default function HistoryPage() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body antialiased">
      <Sidebar />

      <main className="flex-1 min-w-0 p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Riwayat Peminjaman</h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Arsip lengkap seluruh pengajuan dan penggunaan ruang kuliah, laboratorium, serta aula kampus yang telah diproses.
          </p>
        </header>

        <section
          aria-label="Tabel Riwayat Peminjaman Ruangan"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-x-auto"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-label-md text-light-on-surface-variant">
                <th scope="col" className="px-gutter-lg py-gutter-md font-semibold">Ruangan</th>
                <th scope="col" className="px-gutter-md py-gutter-md font-semibold">Peminjam</th>
                <th scope="col" className="px-gutter-md py-gutter-md font-semibold">Waktu</th>
                <th scope="col" className="px-gutter-lg py-gutter-md font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {HISTORY.map((item) => (
                <tr key={`${item.room}-${item.date}-${item.time}`}>
                  <td className="px-gutter-lg py-gutter-md font-label text-label-lg text-light-on-surface">{item.room}</td>
                  <td className="px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface-variant">{item.borrower}</td>
                  <td className="px-gutter-md py-gutter-md">
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface">{item.date}</span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">{item.time}</span>
                    </div>
                  </td>
                  <td className="px-gutter-lg py-gutter-md text-right">
                    <span className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md ${STATUS_CLASS[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}