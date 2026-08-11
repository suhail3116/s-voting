const VOTES_KEY = 'sv_votes_2024';
const VOTED_KEY = 'sv_voted_2024';

export function getVotes() {
  try {
    return JSON.parse(localStorage.getItem(VOTES_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

export function getVoted() {
  try {
    return JSON.parse(localStorage.getItem(VOTED_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

export function saveVote(memberId, candidateId) {
  const votes = getVotes();
  votes[candidateId] = (votes[candidateId] || 0) + 1;
  localStorage.setItem(VOTES_KEY, JSON.stringify(votes));

  const voted = getVoted();
  voted[memberId] = {
    candidateId,
    timestamp: new Date().toISOString()
  };
  localStorage.setItem(VOTED_KEY, JSON.stringify(voted));
}

export function resetVotes() {
  localStorage.removeItem(VOTES_KEY);
  localStorage.removeItem(VOTED_KEY);
}
