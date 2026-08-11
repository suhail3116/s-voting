import React, { useState } from 'react';
import Header from './components/Header';
import MemberLogin from './components/MemberLogin';
import AdminModal from './components/AdminModal';
import Ballot from './components/Ballot';
import ConfirmModal from './components/ConfirmModal';
import Receipt from './components/Receipt';
import AdminDashboard from './components/AdminDashboard';
import { getVoted, saveVote } from './services/storage';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null); // String (e.g. 'MEM001') or null
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [pendingCandidate, setPendingCandidate] = useState(null);
  const [receiptData, setReceiptData] = useState(null);

  const handleMemberLogin = (memberId) => {
    setCurrentUser(memberId);
    setIsAdmin(false);
  };

  const handleAdminLogin = () => {
    setShowAdminModal(false);
    setIsAdmin(true);
    setCurrentUser('ADMIN2024');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    setReceiptData(null);
    setPendingCandidate(null);
  };

  const handleConfirmVote = () => {
    if (!pendingCandidate || !currentUser) return;
    saveVote(currentUser, pendingCandidate.id);

    setReceiptData({
      candidateName: pendingCandidate.name,
      position: pendingCandidate.position,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    });
    setPendingCandidate(null);
  };

  // Determine current voter state
  const votedRecords = getVoted();
  const hasVoted = currentUser && Boolean(votedRecords[currentUser]);

  return (
    <div className="app-wrapper">
      <div className="bg-pattern" />
      <div className="bg-grid" />
      <div className="bg-seal" />

      {/* Header is visible when user or admin is logged in */}
      {currentUser && (
        <Header user={currentUser} isAdmin={isAdmin} onLogout={handleLogout} />
      )}

      {/* Unauthenticated View */}
      {!currentUser && (
        <MemberLogin
          onLoginSuccess={handleMemberLogin}
          onOpenAdminModal={() => setShowAdminModal(true)}
        />
      )}

      {/* Admin Dashboard View */}
      {currentUser && isAdmin && (
        <AdminDashboard />
      )}

      {/* Member Voting Views */}
      {currentUser && !isAdmin && (
        receiptData ? (
          <Receipt
            user={currentUser}
            receiptData={receiptData}
            onLogout={handleLogout}
          />
        ) : (
          <Ballot
            user={currentUser}
            hasVoted={hasVoted}
            onOpenConfirm={(cand) => setPendingCandidate(cand)}
          />
        )
      )}

      {/* Modals */}
      {showAdminModal && (
        <AdminModal
          onClose={() => setShowAdminModal(false)}
          onAdminLoginSuccess={handleAdminLogin}
        />
      )}

      {pendingCandidate && (
        <ConfirmModal
          candidate={pendingCandidate}
          onClose={() => setPendingCandidate(null)}
          onConfirm={handleConfirmVote}
        />
      )}
    </div>
  );
}
