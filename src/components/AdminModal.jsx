import React, { useState } from 'react';
import { Shield, AlertCircle, ArrowRight, X } from 'lucide-react';
import { ADMIN_CREDENTIALS } from '../data/candidates';

export default function AdminModal({ onClose, onAdminLoginSuccess }) {
  const [adminId, setAdminId] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (adminId.trim() === ADMIN_CREDENTIALS.id && adminPass === ADMIN_CREDENTIALS.password) {
      setErrorMsg('');
      onAdminLoginSuccess();
    } else {
      setErrorMsg('Invalid administrator credentials.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: 'var(--text-light)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div className="modal-icon">
          <Shield size={32} />
        </div>

        <div className="modal-title">Admin Access</div>
        <div className="modal-desc">
          Enter your administrator credentials to access the election dashboard.
        </div>

        {errorMsg && (
          <div className="alert alert-error" style={{ marginBottom: '16px' }}>
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label className="form-label">Admin ID</label>
            <input
              type="text"
              className="form-input"
              placeholder="Admin identifier"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className="form-group" style={{ textAlign: 'left' }}>
            <label className="form-label">Admin Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Admin password"
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-gold btn-sm">
              Access Dashboard
              <ArrowRight size={14} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
