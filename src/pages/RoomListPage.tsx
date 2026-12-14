import { useState } from 'react';
import AddRoomModal, { type NewRoom } from '../assets/AddRoomModal';
import Icon from '../assets/Icon';
import Sidebar from '../assets/Sidebar';

type RoomStatus = 'available' | 'in-use' | 'maintenance';
type Filter = 'all' | RoomStatus;

interface Room {
  id: number;
  name: string;
  location: string;
  capacity: number;
  facilities: string[];
  status: RoomStatus;
  keywords: string; // kata kunci tambahan untuk pencarian
}

const INITIAL_ROOMS: Room[] = [
  { id: 1, name: 'Aula Utama A', location: 'Gedung Rektorat • Lt. 1', capacity: 350, facilities: ['Proyektor', 'Audio'], status: 'available', keywords: 'aula utama gedung a rektorat' },
  { id: 2, name: 'Lab Komputer 2', location: 'Gedung FTI • Lt. 3', capacity: 45, facilities: ['45 PC', 'AC'], status: 'in-use', keywords: 'lab komputer terpadu 2 fti' },
  { id: 3, name: 'R. Seminar B-204', location: 'Gedung B • Lt. 2', capacity: 80, facilities: ['LCD TV', 'AC'], status: 'available', keywords: 'ruang seminar b-204 ekonomi' },
  { id: 4, name: 'R. Kuliah 302', location: 'Gedung Kuliah • Lt. 3', capacity: 60, facilities: ['Proyektor', 'Papan'], status: 'available', keywords: 'ruang kuliah 302 teknik' },
  { id: 5, name: 'Auditorium Pasca', location: 'Gedung Pasca • Lt. 1', capacity: 220, facilities: ['Videotron', 'Audio'], status: 'in-use', keywords: 'auditorium pascasarjana' },
  { id: 6, name: 'Studio C-101', location: 'Gedung C • Lt. 1', capacity: 25, facilities: ['Kamera', 'Lighting'], status: 'available', keywords: 'studio multimedia c-101' },
  { id: 7, name: 'R. Rapat Senat', location: 'Gedung Rektorat • Lt. 2', capacity: 32, facilities: ['Konferensi', 'AC'], status: 'available', keywords: 'ruang rapat senat rektorat' },
  { id: 8, name: 'Lab Bahasa 1', location: 'Gedung Sastra • Lt. 2', capacity: 40, facilities: ['Headset', 'AC'], status: 'in-use', keywords: 'lab bahasa gedung sastra' },
  { id: 9, name: 'R. Kuliah 105', location: 'Gedung Hukum • Lt. 1', capacity: 55, facilities: ['Proyektor', 'AC'], status: 'available', keywords: 'ruang kuliah 105 hukum' },
  { id: 10, name: 'R. Diskusi D-201', location: 'Perpustakaan • Lt. 2', capacity: 16, facilities: ['Smart TV', 'Wi-Fi'], status: 'available', keywords: 'ruang diskusi d-201 perpustakaan' },
  { id: 11, name: 'Lab Riset AI', location: 'Gedung FTI • Lt. 4', capacity: 24, facilities: ['GPU Rig', 'AC'], status: 'in-use', keywords: 'lab riset ai gedung fti' },
  { id: 12, name: 'Balai Mahasiswa', location: 'Student Center • Lt. 1', capacity: 150, facilities: ['Panggung', 'Audio'], status: 'available', keywords: 'balai pertemuan mahasiswa' },
];

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'available', label: 'Tersedia' },
  { value: 'in-use', label: 'Dipakai' },
];

const STATUS_BADGE: Record<RoomStatus, { label: string; className: string }> = {
  available: { label: 'Tersedia', className: 'bg-light-primary text-light-on-primary' },
  'in-use': { label: 'Dipakai', className: 'bg-light-surface-container text-light-secondary' },
  maintenance: { label: 'Dalam Perawatan', className: 'bg-light-error-container text-light-on-error-container' },
};

const CARD_CLASS = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg';
const CHIP_CLASS =
  'px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface-variant';
const PRIMARY_BUTTON_CLASS =
  'rounded-[8px] cursor-pointer bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-120 ease-out';

function RoomCard({ room }: { room: Room }) {
  return (
    <article className={`${CARD_CLASS} h-full p-gutter-md flex flex-col justify-between gap-gutter-md shadow-sm`}>
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-title text-title-md text-light-on-surface">{room.name}</h2>
          <p className="font-body text-label-md text-light-on-surface-variant">{room.location}</p>
        </div>
        <div className="flex flex-wrap gap-gutter-xs">
          <span className={`${CHIP_CLASS} tabular-nums`}>{room.capacity} org</span>
          {room.facilities.map((facility, i) => (
            <span key={i} className={CHIP_CLASS}>{facility}</span>
          ))}
        </div>
      </div>
      <div className="flex justify-end">
        <span className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-sm font-label text-label-md ${STATUS_BADGE[room.status].className}`}>
          {STATUS_BADGE[room.status].label}
        </span>
      </div>
    </article>
  );
}

export default function RoomListPage() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const keyword = query.trim().toLowerCase();
  const visibleRooms = rooms.filter(
    (room) =>
      (filter === 'all' || room.status === filter) &&
      `${room.name} ${room.location} ${room.keywords}`.toLowerCase().includes(keyword),
  );

  const addRoom = (room: NewRoom) => {
  setRooms((prev) => [
    {
      id: Date.now(),
      name: room.name,
      location: `${room.building} • Lt. ${room.floor}`,
      capacity: room.capacity,
      facilities: room.facilities,
      status: room.status,
      keywords: room.code,
    },
    ...prev,
  ]);
};

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body antialiased">
      <Sidebar />

      <main className="flex-1 min-w-0 p-gutter-lg xl:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-wrap items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Daftar Ruangan</h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Kelola inventaris ruang kuliah, laboratorium, serta fasilitas kampus yang tersedia untuk dipinjam.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className={`${PRIMARY_BUTTON_CLASS} inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm`}
          >
            <Icon name="add" />
            <span className="font-label text-label-lg">Tambah Ruangan</span>
          </button>
        </header>

        <section aria-label="Pencarian dan Filter Ruangan" className="flex flex-wrap items-center justify-between gap-gutter-md">
          <label className="relative flex items-center w-full sm:w-96 lg:w-[440px]">
            <span className="sr-only">Cari ruangan</span>
            <Icon name="search" className="absolute left-gutter-md text-title-lg! text-light-on-surface-variant pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama ruangan atau gedung..."
              className="w-full pl-section pr-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-hidden transition-colors duration-120 ease-out"
            />
          </label>

          <div role="tablist" aria-label="Filter ketersediaan ruangan" className="flex items-center gap-gutter-xs bg-light-surface-container p-gutter-xs rounded-[8px] border border-light-outline-variant">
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
        </section>

        <section aria-label="Katalog Ruangan Kampus" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {visibleRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </section>

        {visibleRooms.length === 0 && (
          <p className="font-body text-body-md text-light-on-surface-variant">
            Tidak ada ruangan yang cocok. Coba kata kunci atau filter lain.
          </p>
        )}
      </main>

      {isModalOpen && <AddRoomModal onClose={() => setIsModalOpen(false)} onSave={addRoom} />}
    </div>
  );
}