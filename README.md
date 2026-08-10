# ⚡ Premium 3D Cyberpunk & Rave Interactive Portfolio

Production-quality, highly interactive personal portfolio website for **Nandana Prabhakaran** (Creative Developer & AI/ML Engineer), built with **Next.js 14**, **TypeScript**, **Three.js / React Three Fiber**, **Tailwind CSS**, **Framer Motion**, and **Prisma / MySQL**.

---

## 🎨 Visual Aesthetic & Features

- **Rave Cyberpunk Aesthetic**: Dark foundation (`#05000D`), Electric Purple (`#7A00FF`), Cyber Cyan (`#00F5FF`), Acid Green (`#B6FF00`), Neon Pink (`#FF00AA`).
- **Interactive 3D Three.js WebGL Scene**: Rotating neon crystalline core & wireframe orb responding dynamically to cursor position & scroll depth, accompanied by a multi-colored particle field.
- **Dual-Ring Custom Glow Cursor**: Magnetic button hover states, contextual cursor labels (`VIEW`, `CONTACT`, `RESUME`, `FILTER`).
- **Futuristic Boot Loading Sequence**: Terminal initialization boot screen displaying system diagnostic logs and progress bar.
- **Web Audio Cyber Synth Synthesizer**: Interactive audio toggle with animated neon equalizer bars playing a low-frequency ambient synth drone.
- **Cinematic Transitions**: Barba.js style smooth page and section transition sweeps.
- **Prisma & MySQL Architecture**: Dynamic database models for Projects, Skills, Experiences, Education, and Contact Messages, with automatic fallback to seed dataset.

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm / yarn / pnpm

### Installation

```bash
# Install dependencies
npm install
```

### Environment Setup

Create `.env.local` based on `.env.example`:

```env
DATABASE_URL="mysql://root:password@localhost:3306/portfolio_db"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### Running Locally

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Database & Prisma Setup

To connect to a live MySQL database and seed initial data:

```bash
# Generate Prisma Client
npx prisma generate

# Run Database Migrations
npx prisma db push

# Seed Sample Data
npm run db:seed
```

*Note: If MySQL is offline or uninitialized, the application automatically falls back to local data, ensuring 100% working stability.*

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **3D & WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations**: Framer Motion, CSS Keyframes, Web Audio API
- **Backend & Database**: Next.js API Routes, Node.js, Prisma ORM, MySQL
- **Icons**: Lucide React

---

## 📄 License

MIT © Nandana Prabhakaran
