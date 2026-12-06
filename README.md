# Skill Gap

Built by Bibek.

Upload a resume, add a self-description and a job description, and get an AI-generated interview report: match score, technical and behavioral questions, skill gaps and a 7-day preparation plan.

## Stack
- Frontend: React, Vite, Tailwind
- Backend: Node.js, Express, SQLite (node:sqlite, raw SQL), Google Gemini

Each user provides their own Gemini API key inside the app.

## Run locally

Backend (`http://localhost:3000`):
```
cd Backend
cp example.env .env   # fill in JWT_SECRET
npm install
npm run dev
```

Frontend (`http://localhost:5173`):
```
cd Frontend
cp .env.example .env
npm install
npm run dev
```

## Project structure
```
Backend/   Express API, SQLite storage (data.db is created on first run)
Frontend/  React + Vite client
```
