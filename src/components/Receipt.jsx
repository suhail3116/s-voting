import React from 'react';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export default function Receipt({ user, receiptData, onLogout }) {
  const { candidateName, position, timestamp } = receiptData;

  return (
    <div className="success-page-wrapper">
      <div className="success-box">
        <div className="success-anim">
          <CheckCircle2 size={48} />
        </div>

        <h2 className="success-title">Vote Recorded!</h2>
        <p className="success-desc">
          Your vote has been securely recorded and counted. Thank you for exercising your democratic right.
        </p>

        <div className="success-receipt">
          <div className="receipt-row">
            <span className="receipt-label">Voter ID</span>
            <span className="receipt-val">{user}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Voted For</span>
            <span className="receipt-val">{candidateName}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Position</span>
            <span className="receipt-val">{position}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Timestamp</span>
            <span className="receipt-val">{timestamp}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Status</span>
            <span className="receipt-val" style={{ color: '#4ADA96' }}>
              ✓ CONFIRMED
            </span>
          </div>
        </div>

        <button className="btn btn-outline" onClick={onLogout}>
          <ArrowLeft size={16} />
          Back to Login
        </button>
      </div>
    </div>
  );
}
