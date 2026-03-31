# MindGuard AI 🧠💙

A privacy-first, full-stack AI platform for mental health assessment, emotional support, crisis detection, and safe guidance. Built with Next.js, Node.js, MongoDB, and Google Gemini AI.

---

## What It Does

MindGuard AI provides a calm, anonymous, and ethically designed space for users to:

- Complete structured mental health self-assessments (PHQ-9 & GAD-7)
- Chat with an emotion-aware AI powered by Google Gemini
- Log and track daily moods with trend visualization
- Write private journal entries with emotional analysis
- Get crisis-aware support with real helpline escalation
- Participate in a community support forum
- View wellness scores and personal analytics on a dashboard

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS v4 |
| UI Components | shadcn/ui, Radix UI, Lucide React, Framer Motion |
| Charts | Recharts |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas via Mongoose |
| AI | Google Gemini API (`@google/generative-ai`) |
| Auth | JWT + bcryptjs |
| Security | Helmet, CORS, express-rate-limit |
| Notifications | Nodemailer, Twilio |

---

## Project Structure

```
mindguard-ai/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register, login, profile
│   │   ├── chatController.js      # Gemini AI chat + crisis detection
│   │   ├── assessmentController.js# PHQ-9 / GAD-7 scoring
│   │   ├── moodController.js      # Mood logging
│   │   ├── journalController.js   # Journal entries
│   │   ├── analyticsController.js # Wellness score + trends
│   │   └── forumController.js     # Community posts
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification
│   │   └── errorHandler.js        # Global error handler
│   ├── models/
│   │   ├── User.js
│   │   ├── ChatMessage.js
│   │   ├── Assessment.js
│   │   ├── MoodLog.js
│   │   ├── JournalEntry.js
│   │   └── ForumPost.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── chatRoutes.js
│   │   ├── assessmentRoutes.js
│   │   ├── moodRoutes.js
│   │   ├── journalRoutes.js
│   │   ├── analyticsRoutes.js
│   │   └── forumRoutes.js
│   ├── utils/
│   │   ├── crisisKeywords.js      # Crisis detection (English + Hindi)
│   │   ├── scoringLogic.js        # PHQ-9, GAD-7, wellness scoring
│   │   └── fallbackResponses.js   # AI fallback messages
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── page.tsx               # Landing / Home
    │   ├── layout.tsx             # Root layout
    │   ├── onboarding/            # User registration flow
    │   ├── login/                 # Login page
    │   ├── dashboard/             # Wellness dashboard
    │   ├── assessment/            # PHQ-9 / GAD-7 assessment
    │   ├── chat/                  # AI chat interface
    │   ├── journal/               # Journal editor
    │   ├── forum/                 # Community forum
    │   └── resources/             # Mental health resources
    ├── components/
    │   ├── landing/               # Hero, Trust, Features, Ethics sections
    │   ├── chat/                  # ChatWindow, ChatBubble, CrisisSupportCard
    │   ├── dashboard/             # WellnessScoreCard, MoodLogCard, TrendPreview
    │   ├── assessment/            # QuestionStepper, AssessmentResult
    │   ├── journal/               # JournalEditor, EmotionBreakdown
    │   ├── charts/                # MoodTrendChart (Recharts)
    │   ├── animations/            # FadeIn (Framer Motion)
    │   ├── common/                # GlassCard, PageHero, SectionTitle
    │   └── layout/                # Navbar, PageContainer
    ├── lib/
    │   ├── api.ts                 # Axios instance with JWT interceptor
    │   ├── auth.ts                # Login, register, logout helpers
    │   ├── storage.ts             # localStorage token/user helpers
    │   ├── constants.ts           # App-wide constants
    │   └── utils.ts               # Utility functions
    └── package.json
```

---

## Key Features

### Mental Health Assessments
Uses clinically-inspired PHQ-9 (depression) and GAD-7 (anxiety) questionnaires. Scores are calculated server-side and mapped to severity levels: minimal, mild, moderate, moderately severe, and severe — each with tailored recommendations.

### AI Chat with Crisis Detection
Every chat message is scanned for crisis keywords in both English and Hindi before being sent to Gemini. Three severity levels are detected:
- `critical` — immediate crisis intervention, shows emergency helplines
- `high` — suggests professional support
- `moderate` — empathetic support continues

Indian helplines integrated: iCall, Vandrevala Foundation, NIMHANS, Emergency (112).

### Wellness Score
A composite score (0–100) calculated from PHQ-9, GAD-7, mood average, sleep average, streak days, and exercise count. Mapped to risk levels: low, moderate, high, critical.

### Mood Tracking & Journal
Users log daily moods and write journal entries. Trends are visualized using Recharts. Journal entries include emotional tone analysis.

### Community Forum
Anonymous community posts for peer support and shared experiences.

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd mindguard-ai
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_here
MONGODB_URI=your_mongodb_atlas_uri
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`
Backend API runs at `http://localhost:5000`

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/chat` | Send message to AI |
| POST | `/api/assessment` | Submit assessment answers |
| GET | `/api/assessment` | Get assessment history |
| POST | `/api/mood` | Log mood entry |
| GET | `/api/mood` | Get mood history |
| POST | `/api/journal` | Create journal entry |
| GET | `/api/journal` | Get journal entries |
| GET | `/api/analytics` | Get wellness analytics |
| GET | `/api/forum` | Get forum posts |
| POST | `/api/forum` | Create forum post |
| GET | `/api/health` | Server health check |

---

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port (default: 5000) |
| `NODE_ENV` | `development` or `production` |
| `FRONTEND_URL` | Frontend origin for CORS |
| `JWT_SECRET` | Secret key for JWT signing |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `GEMINI_API_KEY` | Google Gemini API key |

---

## Ethics & Privacy

- Anonymous-first design — no real names required
- No data sold or shared with third parties
- AI is used for guidance and reflection, not diagnosis
- Crisis detection surfaces human helplines, not just AI responses
- All sensitive outputs are presented with calm, non-alarming language
- Users are always reminded this is not a replacement for licensed care

---

## Disclaimer

MindGuard AI is built for emotional support, self-reflection, and risk-aware guidance. It is **not** a replacement for licensed medical or mental health care. In situations involving immediate risk or serious distress, please contact emergency services or a mental health professional.
