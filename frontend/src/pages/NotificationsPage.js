import React, { useEffect, useState } from 'react';
import api from '../services/api';

function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);

  const load = async () => {
    const res = await api.get('/api/notifications');
    setNotifications(res.data);
  };

  useEffect(() => { load(); }, []);

  const markRead = async () => {
    await api.patch('/api/notifications/read');
    load();
  };

  return (
    <section>
      <div className="page-head"><h1>Notifications</h1></div>
      <article className="panel-card">
        <div className="between">
          <h3>All Notifications</h3>
          <button className="btn btn-secondary" onClick={markRead}>Mark All Read</button>
        </div>
        <div className="message-list">
          {notifications.length === 0 && <p>No notifications.</p>}
          {notifications.map((n) => (
            <article key={n.notification_id} className={`message-item ${n.is_read ? 'muted' : ''}`}>
              <p>{n.message}</p>
              <small>{new Date(n.created_at).toLocaleString()}</small>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
}

export default NotificationsPage;