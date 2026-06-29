# KALI — Gamified Life RPG System

Turn your real life into an RPG. Complete quests. Level up your stats. Become your Level 100 self.
Powered by KALI, your AI life-management intelligence.

## Stack

- Next.js 14 App Router
- Supabase Auth and PostgreSQL
- Local rule-based KALI generation
- Render hosting

## Setup Your Own Instance

### 1. Clone

```bash
git clone https://github.com/mydhilik6-web/kali-system.git
cd kali-system
```

### 2. Install

```bash
npm install
```

### 3. Supabase

- Create a free project at supabase.com
- Run `supabase/schema.sql` in the Supabase SQL Editor
- Copy your Project URL, anon key, and service role key

### 4. Environment

```bash
cp .env.example .env.local
```

Fill in every value in `.env.local`.

### 5. Run Locally

```bash
npm run dev
```

### 6. Deploy to Render

- Connect this GitHub repo to Render
- Create a new Web Service
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Add all environment variables from `.env.example` in the Render dashboard

## Security

No personal data is stored in this repository. All user data lives in your own private Supabase instance. `.env.local`, PDFs, uploads, dependencies, and build output are ignored by git.
