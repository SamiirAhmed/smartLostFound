import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from './Icon';

function TopNavbar({ onMenuToggle, notificationCount = 0, user, onLogout }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  const search = (e) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const logout = async () => {
    await onLogout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="top-navbar">
      <button className="menu-btn" onClick={onMenuToggle}>
        <Icon name="menu" />
      </button>

      <form className="top-search" onSubmit={search}>
        <Icon name="search" className="top-search-icon" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search items by name, location, or description"
        />
      </form>

      <div className="top-actions">
        <button className="icon-btn" onClick={() => navigate('/notifications')}>
          <Icon name="bell" />
          {notificationCount > 0 && <span className="icon-dot">{notificationCount}</span>}
        </button>

        <div className="profile-wrap">
          <button className="profile-btn" onClick={() => setShowProfile((s) => !s)}>
            <Icon name="user" />
            <span>{user?.full_name || 'User'}</span>
          </button>
          {showProfile && (
            <div className="profile-dropdown">
              <div className="profile-mini">
                <span className="avatar-placeholder">{(user?.full_name || 'U').charAt(0)}</span>
                <div>
                  <p>{user?.email}</p>
                  <p>{user?.role_name}</p>
                </div>
              </div>
              <button onClick={() => navigate('/profile')}>Profile</button>
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default TopNavbar;
