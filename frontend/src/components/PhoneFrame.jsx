import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PhoneFrame({ title, backTo, rightElement, children, customBg }) {
  const navigate = useNavigate();

  return (
    <div className="phone-frame" style={customBg ? { background: customBg } : undefined}>
      <div className="mobile-statusbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>10:45</span>
          <span title="Notificación activa" style={{ fontSize: '0.78rem' }}>💬</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem' }}>
          <span>📶</span>
          <span>📡</span>
          <span>🔋</span>
        </div>
      </div>

      {title && (
        <div className="screen-header">
          {backTo ? (
            <button
              type="button"
              className="back-btn"
              onClick={() => navigate(backTo)}
              aria-label="Regresar"
            >
              ←
            </button>
          ) : (
            <span style={{ width: '32px' }} />
          )}
          <h1 className="screen-title">{title}</h1>
          <div style={{ minWidth: '32px', textAlign: 'right' }}>{rightElement || null}</div>
        </div>
      )}

      <div className="screen-body">{children}</div>

      <div className="android-navbar" aria-hidden="true">
        <span>■</span>
        <span>●</span>
        <span>◀</span>
      </div>
    </div>
  );
}
