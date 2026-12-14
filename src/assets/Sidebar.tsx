import { NavLink } from 'react-router-dom';
import Icon from './Icon';

const NAV_ITEMS = [
  { to: '/dashboard', icon: 'dashboard', label: 'Ringkasan' },
  { to: '/pengajuan', icon: 'fact_check', label: 'Pengajuan Ruangan' },
  { to: '/ruangan', icon: 'meeting_room', label: 'Daftar Ruangan' },
  { to: '/riwayat', icon: 'history', label: 'Riwayat Peminjaman' },
];

const LINK_CLASS =
  'flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg whitespace-nowrap transition-colors duration-120 ease-out';
const IDLE_CLASS = 'text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-light-on-surface';
const ACTIVE_CLASS = 'bg-light-primary text-light-on-primary';

export default function Sidebar() {
  return (
    <aside className="w-full lg:w-64 lg:h-screen lg:sticky lg:top-0 shrink-0 bg-light-surface-container border-b lg:border-b-0 lg:border-r border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md lg:gap-gutter-xl">
      <div className="flex flex-col gap-gutter-lg lg:gap-gutter-xl min-h-0">
        <div className="flex items-center gap-gutter-md">
          <div className="w-10 h-10 rounded-[8px] bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <Icon name="domain" />
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-lg text-light-secondary">SIMPRU Kampus</span>
            <span className="font-label text-label-md text-light-on-surface-variant">Portal Sarpras</span>
          </div>
        </div>

        <nav aria-label="Navigasi Utama" className="flex flex-row lg:flex-col gap-gutter-xs overflow-x-auto lg:overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `${LINK_CLASS} ${isActive ? ACTIVE_CLASS : IDLE_CLASS}`}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="pt-gutter-md border-t border-light-outline-variant">
        <NavLink
          to="/anggota"
          className={({ isActive }) => `${LINK_CLASS} ${isActive ? ACTIVE_CLASS : IDLE_CLASS}`}
        >
          <Icon name="info" />
          <span>About</span>
        </NavLink>
      </div>
    </aside>
  );
}