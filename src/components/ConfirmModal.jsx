import React from 'react';
import { AlertTriangle, Check } from 'lucide-react';

export default function ConfirmModal({ candidate, onClose, onConfirm }) {
  if (!candidate) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-icon">
          <AlertTriangle size={32} />
        </div>

        <div className="modal-title">Confirm Your Vote</div>
        <div className="modal-desc">
          You are about to cast your vote. This action is <strong>irreversible</strong>. Please confirm your selection.
        </div>

        <div className="modal-candidate">
          <div className="modal-candidate-name">{candidate.name}</div>
          <div className="modal-candidate-pos">
            Running for {candidate.position} · {candidate.party}
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-outline btn-sm" onClick={onClose}>
            Go Back
          </button>
          <button className="btn btn-gold btn-sm" onClick={onConfirm}>
            Confirm &amp; Submit
            <Check size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
