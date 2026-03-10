import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import ReportLostItemPage from './pages/ReportLostItemPage';
import ReportFoundItemPage from './pages/ReportFoundItemPage';
import ItemDetailsPage from './pages/ItemDetailsPage';
import SearchItemsPage from './pages/SearchItemsPage';
import ClaimItemPage from './pages/ClaimItemPage';
import MessagesPage from './pages/MessagesPage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';
import AdminPanelPage from './pages/AdminPanelPage';
import StaffPanelPage from './pages/StaffPanelPage';
import DashboardLayout from './layouts/DashboardLayout';
import { useAuth } from './context/AuthContext';

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="route-loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role_name)) return <Navigate to="/dashboard" replace />;
  return children;
}

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="route-loading">Loading...</div>;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />

      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/report-lost" element={<ReportLostItemPage />} />
        <Route path="/report-found" element={<ReportFoundItemPage />} />
        <Route path="/search" element={<SearchItemsPage />} />
        <Route path="/items/:id" element={<ItemDetailsPage />} />
        <Route path="/claim" element={<ClaimItemPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/admin" element={<ProtectedRoute roles={['Admin']}><AdminPanelPage /></ProtectedRoute>} />
        <Route path="/staff" element={<ProtectedRoute roles={['Staff']}><StaffPanelPage /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;