import React from 'react';
import { Link } from 'react-router-dom';

function NotificationBell({ count = 0 }) {
  return (
    <Link className="notification-bell" to="/notifications">
      Notifications <span>{count}</span>
    </Link>
  );
}

export default NotificationBell;