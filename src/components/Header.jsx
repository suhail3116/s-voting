import React from 'react';
import { Vote, Shield, LogOut } from 'lucide-react';

export default function Header({ user, isAdmin, onLogout }) {
  return (
    <header className="site-header">
      <div className="header-logo">
        <div className="logo-icon">
          {isAdmin ? <Shield size={22} /> : <Vote size={22} />}
        </div>
        <div>
          <div className="logo-text">SecureVote</div>
          <div className="logo-sub">
            {isAdmin ? 'Admin Dashboard' : 'Election Portal'}
          </div>
        </div>
      </div>

      <div className="header-right">
        <div className="user-badge">
          <div className="user-dot" style={isAdmin ? { background: '#4ADA96' } : {}} />
          <span>{isAdmin ? 'ADMINISTRATOR' : user}</span>
        </div>
        <button
          className={`btn ${isAdmin ? 'btn-danger' : 'btn-outline'} btn-sm`}
          onClick={onLogout}
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>
    </header>
  );
}
