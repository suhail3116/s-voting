import React, { useState } from 'react';
import { Lock, ArrowRight, Shield, AlertCircle } from 'lucide-react';
import { MEMBERS } from '../data/members';

export default function MemberLogin({ onLoginSuccess, onOpenAdminModal }) {
  const [memberId, setMemberId] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedId = memberId.trim().toUpperCase();

    if (!formattedId || !password) {
      setErrorMsg('Please enter your Member ID and password.');
      return;
    }

    if (!MEMBERS[formattedId]) {
      setErrorMsg('Member ID not found. Please check your ID (e.g. MEM001).');
      return;
    }

    if (MEMBERS[formattedId] !== password) {
      setErrorMsg('Incorrect password. Please try again.');
      return;
    }

    setErrorMsg('');
    onLoginSuccess(formattedId);
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-container">
        <div className="login-emblem">
          <div className="emblem-ring">
            <Lock size={36} />
          </div>
          <h1 className="login-title">SecureVote</h1>
          <p className="login-subtitle">Official Election Portal · 2024</p>
        </div>

        <div className="login-card">
          <h3>
            <Lock size={18} color="var(--gold)" />
            Member Login
          </h3>

          {errorMsg && (
            <div className="alert alert-error">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Member ID</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. MEM001"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                autoComplete="off"
                spellCheck="false"
              />
              <p className="form-hint">Unique member identifier (MEM001 – MEM700)</p>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-gold" style={{ width: '100%', marginTop: '8px' }}>
              Sign In &amp; Proceed to Vote
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="login-divider">
            <span>or</span>
          </div>

          <button className="admin-link-btn" onClick={onOpenAdminModal}>
            <Shield size={14} />
            Administrator Access
          </button>
        </div>
      </div>
    </div>
  );
}
