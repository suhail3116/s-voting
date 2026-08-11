import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Lock, Users, ArrowRight, Check } from 'lucide-react';
import { CANDIDATES } from '../data/candidates';

export default function Ballot({ user, hasVoted, onOpenConfirm }) {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelect = (id) => {
    if (hasVoted) return;
    setSelectedId(prev => prev === id ? null : id);
  };

  const selectedCandidate = CANDIDATES.find(c => c.id === selectedId);

  return (
    <div className="voting-main">
      <div className="section-header">
        <div className="section-eyebrow">📋 Official Ballot · 2024 Election</div>
        <h2 className="section-title">Cast Your Vote</h2>
        <p className="section-desc">
          Review all candidates carefully. You may cast exactly one vote. Your selection is final and cannot be changed after submission.
        </p>
      </div>

      <div className="vote-rules">
        <div className="rule-pill">
          <CheckCircle2 size={15} color="var(--gold)" />
          One vote per member
        </div>
        <div className="rule-pill">
          <Lock size={15} color="var(--gold)" />
          Your vote is confidential
        </div>
        <div className="rule-pill">
          <ShieldCheck size={15} color="var(--gold)" />
          Results update in real time
        </div>
        <div className="rule-pill">
          <Users size={15} color="var(--gold)" />
          All 700 members eligible
        </div>
      </div>

      {hasVoted ? (
        <div className="voted-banner">
          <div className="voted-icon">
            <CheckCircle2 size={44} color="#4ADA96" />
          </div>
          <h3>You Have Already Voted</h3>
          <p>Your vote has been recorded. You cannot vote again. Thank you for participating in this election.</p>
        </div>
      ) : null}

      <div className="candidates-grid">
        {CANDIDATES.map((c, index) => {
          const isSelected = selectedId === c.id;
          return (
            <div
              key={c.id}
              className={`candidate-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelect(c.id)}
              style={hasVoted ? { opacity: 0.5, pointerEvents: 'none', cursor: 'not-allowed' } : {}}
            >
              {isSelected ? (
                <div className="selection-check">
                  <Check size={16} strokeWidth={3} />
                </div>
              ) : (
                <div className="card-number">
                  {String(index + 1).padStart(2, '0')}
                </div>
              )}

              <div
                className="candidate-avatar"
                style={{
                  background: `${c.color}22`,
                  border: `2px solid ${c.color}55`,
                  color: c.color
                }}
              >
                {c.avatar}
              </div>

              <div className="candidate-name">{c.name}</div>
              <div className="candidate-position">Running for: {c.position}</div>
              <div className="candidate-party">
                {c.party} · {c.experience}
              </div>

              <div className="candidate-meta">
                {c.tags.map((t, idx) => (
                  <span key={idx} className="meta-tag">
                    {t}
                  </span>
                ))}
                <span className="meta-tag">{c.years} yrs</span>
              </div>
            </div>
          );
        })}
      </div>

      {!hasVoted && (
        <div className="submit-panel">
          <div className="submit-info">
            {selectedCandidate ? (
              <>
                <h4>
                  Selected: <span className="selected-name">{selectedCandidate.name}</span>
                </h4>
                <p>
                  Running for {selectedCandidate.position} · {selectedCandidate.party}
                </p>
              </>
            ) : (
              <>
                <h4>No candidate selected</h4>
                <p>Click a candidate card above to select them</p>
              </>
            )}
          </div>

          <button
            className="btn btn-gold"
            disabled={!selectedCandidate}
            onClick={() => onOpenConfirm(selectedCandidate)}
          >
            Submit Vote
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
