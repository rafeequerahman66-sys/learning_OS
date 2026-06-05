# Learning OS

Personal AI & Web3 Learning Operating System.
Tracks your curriculum, projects, daily sessions; includes an AI mentor and per-topic easy-learning notes.

---

## What you're deploying

A single-page React app:
- **Learning Paths** — 43 topics across AI and Web3, organized into phases
- **Today** — daily study log with auto-streak
- **Knowledge Vault** — searchable notes + code snippets
- **Bootcamps** — week-by-week tracker (Applied LLMs Mastery 2024 pre-loaded)
- **Projects** — kanban-style (planning → building → shipped)
- **AI Mentor** — chat with Claude, scoped to your progress
- **Progress** — 30-day chart + path breakdowns
- **Per-topic Easy-Learning Guide** — one-click AI-generated study cards

---

## Prerequisites

You need accounts on these (free tiers all work):
- **GitHub** — to host the code
- **Vercel** — to host the deployed app
- **Anthropic** — for the API key the Mentor and Easy-Learning Notes use
  - Get one at: https://console.anthropic.com/

You need **Node.js 18+** installed locally if you want to test before pushing.

---

## Deploy in ~10 minutes

### 1. (Optional) Test locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. Everything works except AI Mentor + Easy-Learning Notes
(those need the API key, which lives in Vercel env vars — fine to add post-deploy).

### 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/learning-os.git
git push -u origin main
```

Replace `YOUR_USERNAME` with yours. Create the empty repo on GitHub first
(github.com/new) — private is fine.

### 3. Deploy to Vercel

1. Go to https://vercel.com/new
2. Click "Import" next to the `learning-os` repo
3. Vercel auto-detects Vite — leave defaults
4. **Before clicking Deploy**, expand "Environment Variables" and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from console.anthropic.com (starts with `sk-ant-`)
5. Click Deploy

You'll have a live URL in ~30 seconds.

### 4. Use it

Open your `*.vercel.app` URL. Your progress saves to your browser's localStorage.

---

## How storage works

- **localStorage** — per-browser, per-device
- Survives reloads and browser restarts
- Cleared if you wipe browser data
- Does **not** sync across devices (if you want that, you'd need a database backend — Supabase, Turso, or Firebase. Separate build.)

---

## How the AI mentor stays secure

The browser never sees your Anthropic API key. The frontend calls `/api/mentor`
(a Vercel serverless function in `api/mentor.js`), which attaches the key
server-side and forwards the request to Anthropic.

If you accidentally exposed the key, regenerate it on console.anthropic.com
and update the Vercel env var.

---

## Customizing

| Want to change... | Edit... |
|---|---|
| The AI model | `api/mentor.js` doesn't pick a model — frontend does, in `src/App.jsx`. Search for `claude-sonnet-4-6` and replace with `claude-opus-4-8` (smarter), `claude-haiku-4-5-20251001` (cheaper), etc. |
| Curriculum topics | `PATHS` constant near top of `src/App.jsx` |
| Default resources/notes | `TOPIC_DEFAULTS` constant in `src/App.jsx` |
| Bootcamp courses | `COURSES` constant in `src/App.jsx` |
| Mini-project suggestions | `PROJECT_SUGGESTIONS` constant in `src/App.jsx` |
| Colors / typography | `tokens` object in `src/App.jsx` |

All curriculum content lives in a few constants at the top of one file —
designed for fast iteration.

---

## Project structure

```
.
├── api/
│   └── mentor.js       # Vercel serverless function (Anthropic proxy)
├── src/
│   ├── App.jsx         # Full app (~2000 lines)
│   ├── main.jsx        # React entry point
│   └── storage.js      # localStorage shim (artifact compatibility layer)
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
```

---

## Known limitations

- **No device sync** — localStorage only
- **No export/import** — your data is in your browser; not portable yet
- **No backup** — if you clear browser data, it's gone

These are all addressable with a database backend if you want to invest there.
For most personal-tracking use cases, localStorage is enough.

---

## License

Personal use. Modify freely.
