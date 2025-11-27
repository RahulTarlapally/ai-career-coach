## AI Career Coach – Job Match & Skill Gap Analyzer (Cloudflare Workers AI)

An AI-powered career assistant that provides intelligent job recommendations, skill gap analysis, and personalized learning roadmaps — built entirely on Cloudflare Workers, Workers AI, and Pages.
AI Career Coach helps users understand which jobs fit them, what skills they already have, what they need to learn, and how they can prepare for tech roles. It uses Llama 3.1–8B on Workers AI to deliver structured, personalized analysis.


Live Demo:  https://ai-career-coach.rahultarlapally08.workers.dev

✨ Features
Personalized job role recommendations
kill gap and strength analysis
Custom 30/60/90-day learning roadmap
ATS keyword generator
nteractive real-time chat interface
Fast and serverless — runs fully on Cloudflare infrastructure

🏗 Architecture
User (Pages UI) → Cloudflare Worker → Workers AI (Llama 3.1) → JSON Response → UI rendering

User (Web UI)
    ↓
Cloudflare Pages (static UI)
    ↓
Cloudflare Worker (API)
    ├── /api/ai  → LLM inference + job analysis
    ├── /api/health
    └── KV Memory (optional)
        ↑
Workers AI (Llama 3.1-8B)
    ↓
Structured AI Response → UI Rendering



🧩 Tech Stack
Cloudflare Workers
Cloudflare Workers AI (Llama 3.1 8B)
Cloudflare Pages (frontend hosting)
JavaScript, TypeScript
KV Namespace for memory/state

Layer	              Technology

LLM	 ---->       Cloudflare Workers AI (Llama 3.1)
Backend	---->    Cloudflare Worker (TypeScript)
State ---->      Cloudflare KV (persistent memory)
Frontend ---->   Static HTML, CSS, JS
Deployment ----> rangler CLI + Workers AI bindings