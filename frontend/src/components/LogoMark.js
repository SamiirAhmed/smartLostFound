import React from 'react';

function LogoMark({ compact = false }) {
  return (
    <div className={`logo-mark ${compact ? 'compact' : ''}`}>
      <span className="logo-badge">SL</span>
      {!compact && (
        <div>
          <p className="logo-title">Smart Lost & Found</p>
          <small className="logo-subtitle">Recover what matters</small>
        </div>
      )}
    </div>
  );
}

export default LogoMark;