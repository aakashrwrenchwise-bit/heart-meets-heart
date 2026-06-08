# 💕 Heart Meets Heart

A romantic, animated couple love-score web app — frontend (React + Tailwind + Framer Motion).
Designed to plug into a MERN + GenAI backend later.

## ✨ Features
- White + Red animated theme
- Cute 3D character illustrations
- Navbar, Hero, Quiz (10+10 questions), Score, Footer
- Smooth Framer Motion animations
- Mobile responsive
- Dummy questions/score — ready to be replaced with API + AI calls

## 🚀 Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🔌 Connecting your backend (later)

1. Replace dummy data in `src/data/questions.js` with an API fetch (e.g. `/api/questions`).
2. In `src/components/Quiz.jsx` → `handleSubmit`, POST answers to your backend (`/api/score`) and use the returned AI score/insight.
3. In `src/components/Score.jsx`, render the AI-generated message from `result.message`.

## 🧱 Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons

Made with ❤
