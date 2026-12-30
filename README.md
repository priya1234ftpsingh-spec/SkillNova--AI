# SkillNova — AI Learning & Coding Assistant

SkillNova is a full-stack **MERN + Groq AI** chatbot web application designed for coding help, interview preparation, debugging, and structured learning. It features ultra-fast AI responses, rich Markdown rendering with copyable code blocks, multi-turn conversation memory, and persistent chat history stored in MongoDB Atlas.

> **Designed & Developed by:** Priya Singh

---

## Features

- **Ultra-Fast AI Responses** — Powered by the Groq SDK (`openai/gpt-oss-20b`) with a system prompt enforcing structured Markdown output.
- **Multi-Turn Conversation Memory** — Sends the last 12 messages from the active conversation to Groq so follow-up questions keep context.
- **Rich Markdown & Code Blocks** — Safe rendering via `react-markdown` + `remark-gfm` (prevents XSS), responsive scrollable tables, inline code pills, and fenced code blocks with language labels and a **one-click Copy button**.
- **Persistent Chat History** — Saves conversations and messages in MongoDB Atlas using a referenced document schema (`Conversation` → `Message`).
- **Searchable, Responsive Sidebar** — Persistent collapsible sidebar on desktop and slide-out drawer on mobile, with instant title search, loading skeletons, active chat highlight, reopen support, and cascade delete.
- **Modern Dark Studio UI** — Built with React 19, Tailwind CSS v4 + Typography plugin, Framer Motion transitions, starter prompt cards, auto-resizing textarea (`Enter` to send / `Shift + Enter` for newline), optimistic UI with rollback, and clear error banners.

---

## Tech Stack

### Frontend
- **React 19** + **Vite**
- **Tailwind CSS v4** & **`@tailwindcss/typography`**
- **Axios** (REST API communication)
- **Framer Motion** (animations & view transitions)
- **React Markdown** & **remark-gfm** (safe Markdown + GitHub-Flavored tables/lists)
- **React Icons**

### Backend
- **Node.js** (ES Modules) + **Express 5**
- **MongoDB Atlas** + **Mongoose**
- **Groq SDK** (`openai/gpt-oss-20b`)
- **dotenv**, **cors**, **nodemon**

---

## Project Structure

```text
skillNova/
├── backend/
│   ├── config/
│   │   └── groq.js               # Groq SDK client setup
│   ├── controllers/
│   │   └── chatbotMsg.js         # Chat, memory, history & delete logic
│   ├── models/
│   │   ├── conversation.js       # Conversation schema
│   │   └── message.js            # Message schema (ref: Conversation)
│   ├── routes/
│   │   └── chatbot.route.js      # Express routes (/bot/v1/*)
│   ├── index.js                  # Server entry point
│   └── package.json
├── frontend/
│   ├── index.html                # Entry HTML + Inter & JetBrains Mono fonts
│   ├── vite.config.js            # Vite + React + Tailwind plugin config
│   ├── src/
│   │   ├── component/
│   │   │   ├── Bot.jsx           # Main chat workspace
│   │   │   ├── HistoryDrawer.jsx # Responsive sidebar with search
│   │   │   ├── MarkdownRenderer.jsx # Safe Markdown + copyable code blocks
│   │   │   └── Navbar.jsx        # Workspace header
│   │   ├── pages/
│   │   │   └── landing.jsx       # Hero landing page & chat preview
│   │   ├── App.jsx               # Animated view switcher
│   │   ├── index.css             # Tailwind v4 + Typography + custom theme
│   │   └── main.jsx              # React entry point
│   └── package.json
├── .gitignore
└── README.md
```

---

## REST API Endpoints

Base URL: `http://localhost:4002/bot/v1`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/message` | Creates/reuses a conversation, loads last 12 messages for context, calls Groq AI, saves both messages, and returns `{ conversationId, title, botMessage }`. |
| `GET` | `/history` | Returns all saved conversations sorted by `updatedAt` (newest first). |
| `GET` | `/history/:id` | Returns `{ conversation, messages }` so a saved chat can be reopened. |
| `DELETE` | `/history/:id` | Cascade-deletes all messages in a conversation and then removes the conversation. |

---

## Getting Started (Run Locally)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- A [MongoDB Atlas](https://cloud.mongodb.com/) cluster (or local MongoDB URI)
- A [Groq API key](https://console.groq.com/)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/skillNova.git
cd skillNova
```

### 2. Configure Backend Environment
Create `backend/.env`:
```env
PORT=4002
MONGO_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

*(Optional)* Create `frontend/.env` when deploying to a different backend URL:
```env
VITE_API_URL=http://localhost:4002/bot/v1
```

### 3. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Start Both Servers
Open **two terminals**:

**Terminal 1 — Backend**
```bash
cd backend
npm start
```
Runs at `http://localhost:4002`.

**Terminal 2 — Frontend**
```bash
cd frontend
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## Build for Production

```bash
cd frontend
npm run build
```

To check linting rules:
```bash
cd frontend
npm run lint
```

---

## Future Improvements

- User authentication (JWT + bcrypt) for private per-user chat history
- Token-by-token streaming responses (SSE)
- Syntax highlighting inside code blocks
- Rate limiting & Zod/Joi request validation
- Client-side URL routing with `react-router-dom`

---

## Author

**Priya Singh**
