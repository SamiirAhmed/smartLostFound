import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopNavbar from '../components/TopNavbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    api.get('/api/notifications')
      .then((res) => {
        const unread = res.data.filter((n) => !n.is_read).length;
        setNotificationCount(unread);
      })
      .catch(() => setNotificationCount(0));
  }, [user]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  return (
    <div className="dashboard-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} onLogout={logout} user={user} />
      <div className="dashboard-main">
        <TopNavbar onMenuToggle={() => setOpen((v) => !v)} notificationCount={notificationCount} user={user} onLogout={logout} />
        <main className="dashboard-content">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
