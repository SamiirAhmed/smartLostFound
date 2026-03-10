import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';
import LogoMark from './LogoMark';

function Sidebar({ open, onClose, onLogout, user }) {
  const location = useLocation();
  const status = new URLSearchParams(location.search).get('status');

  const menu = [
    { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
    { label: 'Lost Items', to: '/search?status=lost', icon: 'lost' },
    { label: 'Found Items', to: '/search?status=found', icon: 'found' },
    { label: 'Report Item', to: '/report-lost', icon: 'report' },
    { label: 'Messages', to: '/messages', icon: 'message' },
    { label: 'Notifications', to: '/notifications', icon: 'notify' },
    { label: 'Profile', to: '/profile', icon: 'profile' },
  ];

  const isSearchStatusActive = (value) => location.pathname === '/search' && status === value;
  return (
    <>
      <div className={`sidebar-overlay ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar-panel ${open ? 'open' : ''}`}>
        <div className="sidebar-top">
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">x</button>
          <Link to="/dashboard" onClick={onClose}>
            <LogoMark compact={false} />
          </Link>
        </div>

        <nav className="sidebar-menu">
          {menu.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={onClose}
              className={() => {
                if (item.to.includes('status=lost')) {
                  return `sidebar-link ${isSearchStatusActive('lost') ? 'active' : ''}`;
                }
                if (item.to.includes('status=found')) {
                  return `sidebar-link ${isSearchStatusActive('found') ? 'active' : ''}`;
                }
                const targetPath = item.to.split('?')[0].split('#')[0];
                return `sidebar-link ${location.pathname === targetPath ? 'active' : ''}`;
              }}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button className="sidebar-link sidebar-logout" onClick={onLogout}>
          <Icon name="logout" />
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
}

export default Sidebar;
