# MASHQ (مشق)

> **Practise first. Tap with confidence. / پہلے مشق کریں، پھر اعتماد سے ٹیپ کریں**  
> Build4Better Hackathon · NED University · 31 October 2026

Mashq is a production-quality, bilingual (English + Urdu) web rehearsal studio that helps older adults and digital newcomers practise everyday digital tasks safely and gain real confidence without fear of breaking things, losing money, being scammed, or looking foolish.

---

## 1. Target User

- **Primary Persona — Learner ("Amma / Abbu"):** Older adults (aged 50–75) who use basic calls and messages but freeze when encountering video call permissions, banking apps, OTP screens, or suspicious messages. They fear breaking the phone, losing money, being tricked, or embarrassing themselves by asking busy children.
  - **Demo Persona:** **Mrs. Nasreen, 62**, living in Karachi. Wants to join video calls with her granddaughter Areeba, pay utility bills independently, and distinguish legitimate messages from fraud callers demanding OTP codes.
- **Secondary Persona — Family Helper ("Beta / Beti"):** Young adult family members (like Mrs. Nasreen's son **Hamza, 24**) who want to support their parents' digital independence with patient empathy rather than snatching the phone and doing tasks for them.

---

## 2. Solution & Features

Mashq replaces passive video tutorials and condescending chatbots with an **interactive rehearsal sandbox** guided by a patient bilingual voice coach:

1. **Mission Engine & 4-Level Hint Ladder:**
   - Level 0: Pure rehearsal — patient instruction and "Why it matters".
   - Level 1 (Nudge): Gentle text hint pointing to the general area.
   - Level 2 (Highlight): Pulsing gold spotlight around the exact target.
   - Level 3 (Show Me): An animated Ghost Finger demonstrates the exact tap for 1.8 seconds.
   - **The "Now You Try" Rule:** Mashq *never* performs the task for the learner. After showing how, the simulator resets and waits for the learner to perform the action themselves.
2. **Realistic Behavioral Simulators (Non-Infringing Fictional Brands):**
   - **Chatly:** Video call rehearsal with realistic link taps, camera/mic permissions, unmuting, and a reactive granddaughter (**Areeba**) who responds: *"Dadi, I can't hear you! Did you press the red mic button?"* until the user unmutes.
   - **SafeBank:** Mobile banking transfer rehearsal featuring numeric PIN entry, masked balances, recipient selection, and a realistic **OTP Fraud Call Trap** where a simulated fake bank officer calls asking for the code.
   - **Scam Lab:** Multi-vector interactive inbox where learners spot red-flags in lottery scams, SIM deactivation threats, and urgent fake relative requests.
3. **Bilingual Voice Guide with Guaranteed Offline Fallback:**
   - Spoken step instructions in English and Urdu with speed adjustment (0.75x, 0.9x, 1.0x) and character pitch modulation.
   - 3-tier fallback chain: Pre-recorded audio $\to$ Browser Web Speech API $\to$ Polite text note. Zero broken audio icons.
4. **Family Circle & "I'm Stuck" Empathy Card (Zero Backend):**
   - Generates client-side compressed share links and QR codes via `lz-string` (no servers, no accounts, complete privacy).
   - Family helpers receive exact step context and 3 Golden Rules: *"Never snatch the phone; count to 10 before speaking; celebrate the attempt."*
   - **First Real Try (.ics):** Generates calendar invites to schedule 15 calm minutes of real-life practice with family members.
5. **Printable Bedside Cheat Sheets (`/cards`):**
   - One-page high-contrast printable summary (`@media print`) with 3 golden takeaways to keep by the bedside phone table.
6. **Plain Language Jargon Buster (`/glossary`):**
   - 10+ common technical terms (OTP, Cache, Browser, Link, Permission) explained with real-world analogies (e.g. *OTP = A disposable key that self-destructs after 5 minutes*).
7. **Calm Panic Button:**
   - Always accessible during practice. Reassures the learner: *"Nothing is broken, no money was sent. Take a deep breath."* Allows restarting the step safely.

---

## 3. Setup and Run

### Prerequisites
- Node.js 18.x or 20.x
- npm 9.x or later

### Installation & Execution
```bash
# Clone the repository
git clone <repo-url>
cd version2

# Install dependencies
npm install

# Run Vite development server
npm run dev
# Open http://localhost:5173 in your browser

# Run complete Vitest unit test suite (51 tests)
npm test

# Run ESLint check
npm run lint

# Build production bundle
npm run build
```

---

## 4. Tech Stack

- **Framework & Language:** React 18, TypeScript (Strict, 0 `any` types), Vite
- **Styling & Design Tokens:** Tailwind CSS + custom CSS tokens (`src/styles/tokens.css`)
  - Minimum 56px touch targets for older adults
  - High contrast ratios (WCAG AAA compliant)
  - Urdu Noto Naskh Arabic typography with 1.9 line height
- **State Management:** Zustand with `persist` middleware (`mashq.v1` key in `localStorage`)
- **Internationalization:** `i18next` + `react-i18next` with full RTL layout support
- **Icons & QR:** `lucide-react`, `qrcode.react`
- **Data Compression:** `lz-string` for serverless shareable state cards
- **Testing:** `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`

---

## 5. AI Tools & Credits

- **AI Assistance Disclosure:** In accordance with the Build4Better rulebook, the Google DeepMind Antigravity AI pair programming assistant was utilized during the hackathon window to assist in architectural planning, token structuring, Vitest test suite creation, and localized Urdu phrasing. All state machine logic, reactive simulator implementations, and product decisions were guided and verified by the development team.
- **Third-Party Open-Source Credits:**
  - React & Vite ecosystems
  - Tailwind CSS & Lucide Icons
  - Zustand (Jotai/Zustand team)
  - i18next community
  - LZ-String by pieroxy

---

## 6. Known Limitations & Mocked Features

To protect users and provide a genuinely safe sandbox, all simulation behaviors are sandboxed locally:

| Feature / System | Real Working Code | Simulated Practice Mode | Notes |
|---|---|---|---|
| **Mission Engine & Hint Ladder** | **Real** | — | Evaluates all user actions, manages hints, enforces "Now you try" rule |
| **Voice Guide & TTS** | **Real** | — | Web Speech API synthesis with speed controls and offline graceful degradation |
| **Family Circle & Share Links** | **Real** | — | Pure client-side LZ-string compression to URL param & SVG QR code |
| **User Settings & Confidence History** | **Real** | — | Stored in browser `localStorage`; zero tracking, zero cloud accounts |
| **Printable Cheat Sheets** | **Real** | — | Responsive browser print CSS (`@media print`) formatted for high contrast paper |
| **Chatly Video Calls** | — | **Simulated** | Fictional brand. Calls, camera permissions, and granddaughter Areeba are simulated |
| **SafeBank Money Transfers** | — | **Simulated** | Fictional brand. Bank balances, transfers, and fraud call OTP traps are sandboxed |
| **Scam Lab Interactive Messages** | — | **Simulated** | Interactive inbox with clickable fraud indicators and educational feedback |
| **Live Financial / Telephony APIs** | — | **Mocked by Design** | Intentionally zero real money or telecom connections to prevent any real-world loss |

---

## 7. Links

- **Live Application:** [https://mashq.vercel.app](https://mashq.vercel.app) *(Static deploy)*
- **Interactive Component Kitchen Sink:** `http://localhost:5173/kitchen-sink`
- **Jargon Buster:** `http://localhost:5173/glossary`
- **Family Circle Preview:** `http://localhost:5173/circle`

---

## 8. Final Submitted Commit Hash

- **Final Submission Commit:** `36afa2c`
- **Git Release Tag:** `v1.0-submission`
- **Build Timestamp:** 31 October 2026 · Build4Better Hackathon
