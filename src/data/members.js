// Deterministic generation of 700 member credentials
export const MEMBERS = (() => {
  const members = {};
  let seed = 482910;
  function rand() {
    seed = (seed * 1664525 + 1013904223) & 0xFFFFFFFF;
    return (seed >>> 0) / 4294967296;
  }
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const digits = '0123456789';

  for (let i = 1; i <= 700; i++) {
    const id = 'MEM' + String(i).padStart(3, '0');
    const d1 = digits[Math.floor(rand() * 10)];
    const d2 = digits[Math.floor(rand() * 10)];
    const d3 = digits[Math.floor(rand() * 10)];
    const d4 = digits[Math.floor(rand() * 10)];
    const c1 = chars[Math.floor(rand() * chars.length)];
    const c2 = chars[Math.floor(rand() * chars.length)];
    members[id] = `VP${d1}${d2}${d3}${d4}${c1}${c2}`;
  }
  return members;
})();

export function downloadCredentialsCSV() {
  let csv = 'Member ID,Password,Status\n';
  Object.entries(MEMBERS).forEach(([id, pass]) => {
    csv += `${id},${pass},Active\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'member_credentials.csv';
  a.click();
  URL.revokeObjectURL(url);
}
