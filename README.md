# 🗳️ SecureVote — Official Election Portal (React Web App)

SecureVote is a high-security, modern React-based electronic voting web application designed to support institutional elections for up to **700 registered members**. It features dynamic single-vote enforcement, confidential vote casting, voter receipt generation, real-time vote analytics, voter turnout tracking, and full admin capabilities.

---

## 🚀 Technology Stack

- **Frontend Framework:** React 18 (Vite build tool)
- **UI & Icons:** Lucide React Icons
- **Design System:** Custom CSS with Glassmorphism, Deep Navy (`#0B1D3A`) & Gold (`#C9A84C`) Palette, Responsive Grid Layouts
- **Storage & State:** Web LocalStorage API with real-time polling updates
- **Export Formats:** CSV (Election Results & Member Credentials)

---

## ✨ Features

### 👤 Member Voting Portal
- **Member Authentication:** Pre-configured secure access for 700 member accounts (`MEM001` through `MEM700`).
- **Interactive Ballot:** Detailed candidate cards with experience metrics, party affiliations, and selection indicators.
- **Strict Single-Vote Policy:** Prevents duplicate voting per member account using persistent state tracking.
- **Double Confirmation:** Irreversible vote confirmation modal to avoid accidental submissions.
- **Digital Receipt:** Generates a downloadable / viewable receipt with Voter ID, Candidate Name, Position, and Timestamp.

### 🛡️ Administrator Dashboard
- **Admin Authentication:** Restricted admin access (`ADMIN2024`).
- **Live Election Analytics:**
  - Registered Voters (700)
  - Votes Cast & Turnout Percentage
  - Remaining Voters Count
  - Active Ballot Candidates Count
- **Ranked Vote Breakdown Table:** Displays live leaderboards with animated percentage share bars.
- **700 Voter Participation Log:** Interactive status grid tracking every individual member (`MEM001` - `MEM700`) as **Voted** (green chip) or **Pending**.
- **Data Export Tools:**
  - Export Election Results CSV (Rankings, Vote Counts, Percentages, Turnout stats).
  - Export all 700 Member Credentials to CSV.
- **Reset System:** Two-step confirmation system to reset election data for testing.

---

## 🔑 Login Credentials

### Administrator Credentials
- **Admin ID:** `ADMIN2024`
- **Password:** `SecureAdmin@2024`

### Sample Member Credentials (out of 700 total)
| Member ID | Password | Status |
| :--- | :--- | :--- |
| `MEM001` | `VP3022QS` | Active |
| `MEM002` | `VP4010LK` | Active |
| `MEM003` | `VP6125KS` | Active |
| `MEM004` | `VP6932ML` | Active |
| `MEM005` | `VP5298PJ` | Active |

> 💡 *Note: The Admin Dashboard includes a button to export all 700 member passwords into a `member_credentials.csv` file at any time.*

---

## 🛠️ Getting Started & Installation

### Prerequisites
- Node.js (v16.0.0 or higher recommended)
- npm or yarn

### Installation Steps

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```
   *The application will open locally at `http://localhost:3000`.*

3. **Build for Production:**
   ```bash
   npm run build
   ```

4. **Preview Production Build:**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```
06 voting 700 id/
├── index.html               # Main HTML entrypoint
├── package.json             # App dependencies & scripts
├── vite.config.js           # Vite server configuration
├── README.md                # Project documentation
└── src/
    ├── main.jsx             # React entrypoint
    ├── App.jsx              # Root app component & state router
    ├── styles/
    │   └── index.css        # Navy & Gold glassmorphism design system
    ├── data/
    │   ├── candidates.js    # Candidate list & admin credentials
    │   └── members.js       # Deterministic 700 member generator & CSV exporter
    ├── services/
    │   └── storage.js       # LocalStorage persistence service
    └── components/
        ├── Header.jsx       # Navigation bar with user badge
        ├── MemberLogin.jsx  # Member login form
        ├── AdminModal.jsx   # Admin authentication modal
        ├── Ballot.jsx       # Candidate selection ballot
        ├── ConfirmModal.jsx # Vote confirmation modal
        ├── Receipt.jsx      # Successful vote receipt screen
        └── AdminDashboard.jsx # Election results analytics & voter grid
```
