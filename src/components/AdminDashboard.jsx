import React, { useState, useEffect } from 'react';
import { RefreshCw, Download, Trash2, Shield, Users, Vote, PieChart, CheckCircle2 } from 'lucide-react';
import { CANDIDATES } from '../data/candidates';
import { downloadCredentialsCSV } from '../data/members';
import { getVotes, getVoted, resetVotes } from '../services/storage';

export default function AdminDashboard() {
  const [votesData, setVotesData] = useState({});
  const [votedData, setVotedData] = useState({});

  const refreshData = () => {
    setVotesData(getVotes());
    setVotedData(getVoted());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const totalVotesCast = Object.keys(votedData).length;
  const turnoutPct = ((totalVotesCast / 700) * 100).toFixed(1);
  const remainingVoters = 700 - totalVotesCast;

  const candidateResults = CANDIDATES.map(c => {
    const count = votesData[c.id] || 0;
    const pct = totalVotesCast ? ((count / totalVotesCast) * 100).toFixed(1) : '0.0';
    return { ...c, count, pct };
  }).sort((a, b) => b.count - a.count);

  const handleExportCSV = () => {
    let csv = 'Rank,Candidate Name,Position,Party,Votes,Vote Share %\n';
    candidateResults.forEach((c, index) => {
      csv += `${index + 1},"${c.name}","${c.position}","${c.party}",${c.count},${c.pct}%\n`;
    });
    csv += `\nTotal Votes Cast,${totalVotesCast}\n`;
    csv += `Turnout,${turnoutPct}%\n`;

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `election_results_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetVotes = () => {
    if (window.confirm('⚠️ ADMIN WARNING\n\nThis will permanently delete ALL votes and voter records.\n\nThis action cannot be undone. Type YES to confirm in the next prompt.')) {
      const confirmation = window.prompt('Type YES to confirm reset:');
      if (confirmation === 'YES') {
        resetVotes();
        refreshData();
        alert('✅ All votes have been reset.');
      }
    }
  };

  // Generate list of 700 voter IDs
  const voterChips = Array.from({ length: 700 }, (_, i) => {
    const id = 'MEM' + String(i + 1).padStart(3, '0');
    const hasVoted = Boolean(votedData[id]);
    return { id, hasVoted };
  });

  return (
    <div className="admin-main">
      <div className="section-header">
        <div className="section-eyebrow">🛡️ Administrative Dashboard</div>
        <h2 className="section-title">Election Results & Analytics</h2>
        <p className="section-desc">Live vote tallies, voter participation data, and administrative election management.</p>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Total Members</div>
          <div className="stat-value">700</div>
          <div className="stat-sub">Registered voters</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Votes Cast</div>
          <div className="stat-value" style={{ color: '#4ADA96' }}>
            {totalVotesCast}
          </div>
          <div className="stat-sub">Participation: {turnoutPct}%</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Remaining</div>
          <div className="stat-value" style={{ color: '#FF9A5C' }}>
            {remainingVoters}
          </div>
          <div className="stat-sub">Yet to vote</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Candidates</div>
          <div className="stat-value" style={{ color: 'var(--gold-light)' }}>
            {CANDIDATES.length}
          </div>
          <div className="stat-sub">On the ballot</div>
        </div>
      </div>

      <div className="admin-actions">
        <button className="btn btn-outline btn-sm" onClick={refreshData}>
          <RefreshCw size={14} /> Refresh Data
        </button>
        <button className="btn btn-outline btn-sm" onClick={handleExportCSV}>
          <Download size={14} /> Export Results CSV
        </button>
        <button className="btn btn-outline btn-sm" onClick={downloadCredentialsCSV}>
          <Users size={14} /> Export 700 Member Passwords
        </button>
        <button className="btn btn-danger btn-sm" onClick={handleResetVotes}>
          <Trash2 size={14} /> Reset All Votes
        </button>
      </div>

      <div className="results-table">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Candidate</th>
              <th>Party</th>
              <th>Votes</th>
              <th style={{ minWidth: '220px' }}>Share</th>
            </tr>
          </thead>
          <tbody>
            {candidateResults.map((c, i) => {
              const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : 'rank-other';
              const barWidth = totalVotesCast ? ((c.count / totalVotesCast) * 100).toFixed(1) : 0;
              return (
                <tr key={c.id}>
                  <td>
                    <div className={`rank-badge ${rankClass}`}>{i + 1}</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        className="candidate-avatar"
                        style={{
                          width: '36px',
                          height: '36px',
                          fontSize: '13px',
                          background: `${c.color}22`,
                          border: `1.5px solid ${c.color}55`,
                          color: c.color,
                          margin: 0
                        }}
                      >
                        {c.avatar}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{c.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-light)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                          {c.position}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ color: 'var(--text-light)', fontSize: '13px' }}>{c.party}</span>
                  </td>
                  <td style={{ fontFamily: 'DM Mono, monospace', fontSize: '16px', fontWeight: 700, color: 'var(--gold-light)' }}>
                    {c.count}
                  </td>
                  <td>
                    <div className="vote-bar-wrap">
                      <div className="vote-bar-bg">
                        <div className="vote-bar" style={{ width: `${barWidth}%` }} />
                      </div>
                      <div className="vote-pct">{c.pct}%</div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="voters-section">
        <h3>Voter Participation Log (700 Members)</h3>
        <div className="voters-grid">
          {voterChips.map(v => (
            <div
              key={v.id}
              className={`voter-chip ${v.hasVoted ? 'voted' : ''}`}
              title={`${v.id}${v.hasVoted ? ' — Voted' : ' — Not yet voted'}`}
            >
              {v.id} {v.hasVoted ? '✓' : ''}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
