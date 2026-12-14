import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import RoomListPage from './pages/RoomListPage';
import HistoryPage from './pages/HistoryPage';
import BookingFormPage from './pages/BookingFormPage';
import MembersPage from './pages/MemberPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/ruangan" element={<RoomListPage />} />
        <Route path="/riwayat" element={<HistoryPage />} />
        <Route path="/pengajuan" element={<BookingFormPage />} />
        <Route path="/anggota" element={<MembersPage />} />
      </Routes>
    </BrowserRouter>
  );
}