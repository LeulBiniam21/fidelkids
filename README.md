# 🦁 FidelKids 🇪🇹 — Ethiopian Language Proficiency Test & Heritage Learning

[![React 19](https://img.shields.io/badge/React-19.0.0-61dafb.svg?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646cff.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Turso DB](https://img.shields.io/badge/Database-Turso%20%2F%20LibSQL-4ff8d2.svg?logo=sqlite&logoColor=black)](https://turso.tech/)
[![Addis AI](https://img.shields.io/badge/AI%20Voice-Addis%20AI-ffc800.svg)](https://addisai.et/)
[![Styling](https://img.shields.io/badge/Design-Duolingo%203D%20Design%20System-58cc02.svg)](https://englishtest.duolingo.com/)
[![Made By](https://img.shields.io/badge/Made%20By-Negus%20AI%20👑-gold.svg)](https://github.com/)

An authentic, ultra-responsive digital certification and learning platform replicating the official **Duolingo English Test** (`englishtest.duolingo.com/applicants`), tailored specifically for **Amharic (አማርኛ)** and **Ge'ez (ግዕዝ)** language education for Ethiopian children and diaspora communities worldwide.

---

## 📑 Table of Contents

1. [Project Overview](#-project-overview)
2. [What Has Already Been Built](#-what-has-already-been-built)
   - [1. Duolingo English Test Replica Design](#1-duolingo-english-test-replica-design)
   - [2. Smart UX & Navigation System](#2-smart-ux--navigation-system)
   - [3. Multilingual Engine (English, Amharic, Ge'ez)](#3-multilingual-engine-english-amharic-geez)
   - [4. Adaptive Practice Test Simulator](#4-adaptive-practice-test-simulator)
   - [5. Scores & Official Certificate System](#5-scores--official-certificate-system)
   - [6. Global Institutions Directory & Live Search](#6-global-institutions-directory--live-search)
   - [7. Complete Authentication & Student Dashboard](#7-complete-authentication--student-dashboard)
   - [8. Audio & Speech Engine](#8-audio--speech-engine)
   - [9. Hybrid Database Infrastructure (Turso + Local Fallback)](#9-hybrid-database-infrastructure-turso--local-fallback)
3. [What the Project Needs (Prerequisites & Dependencies)](#-what-the-project-needs-prerequisites--dependencies)
4. [Getting Started & Installation Guide](#-getting-started--installation-guide)
5. [Environment Variables Reference](#-environment-variables-reference)
6. [Project Architecture & Directory Structure](#-project-architecture--directory-structure)
7. [Available Scripts](#-available-scripts)
8. [Design System & Palette Reference](#-design-system--palette-reference)
9. [Attribution & Credits](#-attribution--credits)

---

## 🌟 Project Overview

**FidelKids** transforms Ethiopian heritage language learning by combining the viral, gamified UX of Duolingo with the rigorous certification framework of the Duolingo English Test.

The platform allows young learners, parents, and schools in Ethiopia and the global diaspora (USA, Canada, UK, Germany, Australia) to:
- Certify their Amharic and Ge'ez language fluency online in under 1 hour.
- Practice real computer-adaptive question types with instant scoring chimes and explanations.
- Receive certified score reports on a **10–160 point scale** mapped to international CEFR levels.
- Send official scores to over 5,000 partner schools, cultural institutes, and universities for free.

---

## 🚀 What Has Already Been Built

### 1. Duolingo English Test Replica Design
- **Signature 3D Tactile Buttons:** Handcrafted CSS buttons featuring Duolingo's iconic `4px` bottom bevel (`duo-btn-green`, `duo-btn-blue`, `duo-btn-outline`) with realistic press-down feedback.
- **Hero Section:**
  - High-impact value proposition (*"The convenient, fast, and affordable Ethiopian language test"*).
  - Dual action CTAs: `PRACTICE FREE` and `BUY A TEST • $29`.
  - Trust bullets: No travel to test centers, computer-adaptive AI, and free score reporting.
  - **Duolingo Certified Result Snapshot Card:** Displays a verified 🦁 Anbessa credential badge with overall score **135 / 160**, CEFR C1 status, and mini subscore progress bars.
- **3 Core Pillars (Why Take the Test):**
  - 🏠 **Convenient:** Online testing anywhere, anytime from home.
  - ⚡ **Fast:** Under 1 hour test time; verified results delivered within 48 hours.
  - 💰 **Affordable:** Costs $29 (a fraction of standard exams); free unlimited practice and score sharing.
- **"How It Works in 3 Easy Steps":**
  - `1. Prepare` — Computer with webcam & microphone in a quiet room with valid ID.
  - `2. Take the test` — 45-minute adaptive test and short video interview.
  - `3. Share results` — Verified results ready in 48 hours, shareable anywhere.
- **Pre-Footer CTA Banner:** Bold call-to-action (*"Certify your language proficiency today"*) with one-click enrollment buttons.
- **Official DET Footer:**
  - Includes full social media channel links: **Instagram, X / Twitter, YouTube, LinkedIn, Facebook, and TikTok**.
  - Site map links for Test Takers, Heritage Schools, Research, and Technical Support.
  - Branded signature: **"Made by Negus AI 👑"**.
  - Dual Ethiopian Heritage Ribbon (one green, one yellow, one red) flanking top header and bottom footer.

### 2. Smart UX & Navigation System
- **Taskbar-Style Smart Auto-Hiding Header:**
  - **Scroll Down:** Header smoothly glides up and hides (`transform: translateY(-100%)`) to maximize reading area.
  - **Scroll Up (or near top):** Header instantly reveals (`transform: translateY(0)`) with smooth `cubic-bezier(0.16, 1, 0.3, 1)` physics.
- **Floating Scroll-to-Top Up Arrow (`↑`):**
  - Automatically pops up in bottom-right corner when scrolled past `280px`.
  - Clicking triggers smooth programmatic scrolling from footer/bottom back to the header.
  - Styled with tactile 3D Duolingo green button styling and pop-in animation.
- **Expanded Header Spacing:**
  - Height expanded to `78px` with `32px` padding and spacious `26px` navigation tabs.
- **Dark Mode (`theme-dark`):**
  - Full dark mode theme toggle (`🌙` / `☀️`) persisting in `localStorage`.
  - Authentic Duolingo dark color tokens (`#131f24`, `#182226`, `#202f36`, `#2e3e46`).

### 3. Multilingual Engine (English, Amharic, Ge'ez)
A unified dictionary in `src/translations/translations.ts` providing seamless, instant language switching without page reloads:
- 🇬🇧 **English (`en`)** — Full international English interface.
- 🇪🇹 **Amharic (`am` / አማርኛ)** — Native Ethiopic script for Ethiopian domestic and diaspora learners.
- 📜 **Ge'ez (`gez` / ግዕዝ)** — Classical liturgical Ge'ez script translation with ancient numerals (`፩, ፪, ፫, ፬, ፭...`).
- Language preference is automatically saved to `localStorage`.

### 4. Adaptive Practice Test Simulator
An interactive testing module (`PracticeTestSection.tsx`) simulating real computer-adaptive exam conditions:
- **Interactive Question Types:**
  1. *Read and Complete (ክፍተቱን ሙላ / ምላዕ ክፍተተ):* Identifying missing Fidel characters in common greetings.
  2. *Listen and Select (አድምጥና ምረጥ / ስማዕ ወኅረይ):* Audio prompt playback followed by vocabulary selection.
  3. *Ge'ez Numerals (የግዕዝ ቁጥሮች / ኈለቆታተ ግዕዝ):* Matching ancient numerals (`፫`) to modern quantities.
- **Real-Time Scoring & Feedback:** Immediate green/red visual states, audio celebration chimes on correct answers, and educational explanations.
- **Score Counter & Progress Tracking:** Tracks user performance (`Score: X / 3`) with option to restart or proceed to full certification.

### 5. Scores & Official Certificate System
- **10–160 Score Scale:** Modeled on the Duolingo English Test point system and calibrated to CEFR standards:
  - `120–160`: Advanced Fluency (C1 / C2)
  - `90–115`: Upper-Intermediate (B2)
  - `60–85`: Intermediate (B1)
  - `10–55`: Elementary (A1 / A2)
- **4 Integrated Subscores:**
  - 📖 **Literacy (ንባብ እና ጽሕፈት):** Reading Fidel scripts & accurate spelling.
  - 🎧 **Comprehension (መረዳት):** Understanding spoken dialogs & cultural narratives.
  - 🗣️ **Conversation (ንግግር):** Verbal response & natural pronunciation.
  - ✍️ **Production (ፈጠራ):** Original sentence synthesis & picture descriptions.
- **Digital Official Certificate Card:**
  - Candidate Name, Verification ID (`FK-2026-ET-9842`), and Verification Stamp.
  - Visual subscore breakdown with colored percentage bars.

### 6. Global Institutions Directory & Live Search
- **Instant Client-Side Filtering:** Search input to find accepting institutions by university name or city.
- **Recognized Institutions:** Includes Columbia University, Yale University, NYU, Johns Hopkins, Duke University, McGill, Imperial College London, and Addis Ababa University.
- **Unrestricted Score Sharing Badge:** Free unlimited official score delivery.

### 7. Complete Authentication & Student Dashboard
- **Dedicated Auth Experience (`currentView === 'auth'`):**
  - Left column: **Talking Lion Mascot Anbessa 🦁** with realistic blinking animations and speech bubble.
  - Right column: **Duolingo 3D Auth Card** supporting login, sign up, kid nickname, age selector (`3` to `12+`), and avatar picker (`🦁`, `🦅`, `🐘`, `🦒`, `🐆`, `👑`).
  - Single Sign-On simulation (Google and Telebirr 🇪🇹).
- **Student Dashboard / Success View (`currentView === 'dashboard'`):**
  - Displays authenticated user profile, daily streak counter (`🔥 1`), energy count, and quick return to practice.

### 8. Audio & Speech Engine
- **Synthesized Web Audio API (`src/utils/audio.ts`):** Custom waveform oscillators generating tactile clicks, select beeps, celebration chimes, and mascot greetings without external audio files.
- **Addis AI Integration (`src/services/addisAi.ts`):** Client connector for native Amharic neural voice synthesis (`am-hamen` voice model) and automated translation.

### 9. Hybrid Database Infrastructure (Turso + Local Fallback)
- **`src/server/db.ts`:**
  - Connects to **Turso Cloud Database** via `@libsql/client` when `TURSO_AUTH_TOKEN` is supplied.
  - **Zero-Config Fallback:** If no remote credentials are provided, automatically initializes a local embedded SQLite database (`local_fidelkids.db`), ensuring user registration and login work instantly out-of-the-box.
  - Auto-initializes `users` table with id, email, password_hash, kid_name, kid_age, avatar, streak, and energy fields.

---

## 📦 What the Project Needs (Prerequisites & Dependencies)

### System Requirements
| Requirement | Minimum Version | Recommended |
|---|---|---|
| **Node.js** | `v18.0.0` | `v20.x` or `v22.x` |
| **npm** | `v9.0.0` | `v10.x` |
| **Operating System** | Windows 10/11, macOS, or Linux | Windows 11 / macOS Sonoma |
| **Browser** | Chrome 90+, Edge 90+, Firefox 90+, Safari 15+ | Latest Google Chrome |

### Core Dependencies (`package.json`)
- **`react` (^19.0.0)** & **`react-dom` (^19.0.0)**: Modern React user interface engine.
- **`@libsql/client` (^0.18.0)**: LibSQL / Turso cloud database client with SQLite fallback.
- **`addisai` (^0.14.0)**: Official client library for Addis AI speech and translation services.
- **`vite` (^6.2.0)**: Next-generation fast frontend build tool.
- **`typescript` (~5.7.2)**: Static typing and interface enforcement.

### Optional Cloud Keys (For Production Deployments)
The application works immediately in local fallback mode. For production cloud sync, you can supply:
- **Turso Cloud Database:** `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`.
- **Addis AI API:** `ADDIS_AI_API_KEY` (for cloud neural TTS voice synthesis).

---

## 🛠️ Getting Started & Installation Guide

### Step 1: Open Terminal in Project Directory
```powershell
cd C:\Users\leulb\Desktop\github
```

### Step 2: Install Node Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables (Optional)
Create a `.env` file in the project root if you want to connect to remote cloud services:
```env
# Turso Database Configuration (Optional - falls back to local SQLite)
TURSO_DATABASE_URL=libsql://fidelkids-leulbiniam2-ux.aws-eu-west-1.turso.io
TURSO_AUTH_TOKEN=your_turso_auth_token_here

# Addis AI API (Optional - native voice fallback)
ADDIS_AI_API_KEY=your_addis_ai_api_key_here
```

### Step 4: Run Development Server
```bash
npm run dev
```
The application will launch on:
👉 **`http://localhost:5173/`**

### Step 5: Build for Production
To test TypeScript type safety and compile optimized production assets:
```bash
npm run build
```
Compiled static assets will be output to the `dist/` directory.

### Step 6: Preview Production Build
```bash
npm run preview
```

---

## 🔑 Environment Variables Reference

| Variable Name | Required? | Default Fallback | Purpose |
|---|---|---|---|
| `TURSO_DATABASE_URL` | Optional | `libsql://fidelkids-leulbiniam2-ux.aws-eu-west-1.turso.io` | Remote Turso cloud database URL |
| `TURSO_AUTH_TOKEN` | Optional | `""` (Empty string) | Authentication bearer token for Turso. When empty, uses `file:local_fidelkids.db`. |
| `ADDIS_AI_API_KEY` | Optional | N/A | API key for Addis AI cloud text-to-speech and translation |
| `PORT` | Optional | `5173` | Local Vite development port |

---

## 📂 Project Architecture & Directory Structure

```
C:\Users\leulb\Desktop\github\
├── dist/                             # Compiled production bundle (HTML, CSS, JS)
├── node_modules/                     # Installed npm dependencies
├── public/                           # Static public assets
├── src/
│   ├── assets/                       # Image assets and SVG icons
│   │   ├── hero.png                  # Mascot and hero graphics
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── components/                   # Modular React UI components
│   │   ├── AuthForm.tsx              # 3D Duolingo login/signup form card
│   │   ├── AuthModal.tsx             # Modal dialog container for auth
│   │   ├── Footer.tsx                # DET footer with social media & Negus AI credit
│   │   ├── Header.tsx                # Smart auto-hiding header with theme/lang toggles
│   │   ├── HeroSection.tsx           # Value proposition & certified score snapshot card
│   │   ├── InstitutionsSection.tsx   # Global universities with real-time search bar
│   │   ├── MascotHero.tsx            # Animated talking Lion mascot (Anbessa 🦁)
│   │   ├── PracticeTestSection.tsx   # Interactive sample exam simulator with instant scoring
│   │   ├── ScoresSection.tsx         # 10-160 scoring scale, 4 subscores, and certificate
│   │   ├── SocialLinks.tsx           # Global social media icon links
│   │   ├── SuccessView.tsx           # Student success dashboard & streak tracker
│   │   └── TestFeatures.tsx          # 3 pillars: Convenient, Fast, and Affordable
│   │
│   ├── server/
│   │   └── db.ts                     # Turso LibSQL client with automatic SQLite fallback
│   │
│   ├── services/
│   │   └── addisAi.ts                # Client service for Amharic TTS and translation
│   │
│   ├── translations/
│   │   └── translations.ts           # Trilingual dictionary (English, Amharic, Ge'ez)
│   │
│   ├── utils/
│   │   └── audio.ts                  # Web Audio API sound generator (chimes, clicks, greetings)
│   │
│   ├── App.css                       # Comprehensive Duolingo 3D design system & Dark Mode
│   ├── App.tsx                       # Master application controller, state, & scroll engine
│   ├── index.css                     # Global base styles, reset, & Ethiopic font imports
│   └── main.tsx                      # Vite React application entry point
│
├── .gitignore                        # Git ignored files (node_modules, dist, .env)
├── local_fidelkids.db                # Local SQLite database file (fallback storage)
├── package.json                      # Project dependencies and script declarations
├── tsconfig.json                     # TypeScript compiler configuration
├── tsconfig.app.json                 # Client TypeScript configuration
├── tsconfig.node.json                # Node/Vite TypeScript configuration
└── vite.config.ts                    # Vite bundler configuration
```

---

## ⚡ Available Scripts

| Command | Action |
|---|---|
| `npm run dev` | Starts Vite local development server with Hot Module Replacement (HMR) at `http://localhost:5173/` |
| `npm run build` | Compiles TypeScript (`tsc -b`) and bundles production assets via Vite into `dist/` |
| `npm run preview` | Locally serves the compiled production files from `dist/` to verify release performance |

---

## 🎨 Design System & Palette Reference

The interface strictly follows Duolingo's bold, rounded, accessible visual grammar:

| Role | Light Mode Hex | Dark Mode Hex | Usage |
|---|---|---|---|
| **Duolingo Green (Primary)** | `#58cc02` | `#58cc02` | Primary action buttons (`PRACTICE FREE`, Sign Up), checked states |
| **Duolingo Green Shadow (3D)** | `#46a302` | `#3b8802` | Bottom bevel for tactile press-down sensation |
| **Duolingo Blue (Secondary)** | `#1cb0f6` | `#1cb0f6` | Secondary CTAs (`BUY A TEST`), active tab indicators |
| **Duolingo Blue Shadow (3D)** | `#1899d6` | `#1482b8` | Bottom bevel for secondary 3D buttons |
| **Lion Gold / Accent** | `#ffc800` | `#ffc800` | Mascot avatar, highlights, and reward stars |
| **Background** | `#ffffff` | `#131f24` | Main page background |
| **Card / Surface Background** | `#ffffff` / `#f7f9fa` | `#182226` / `#202f36` | Test cards, subscore containers, institution badges |
| **Borders & Dividers** | `#e5e5e5` | `#2e3e46` | Clean card outlines with `2px` stroke |
| **Primary Text** | `#1a2b3c` / `#3c3c3c` | `#ffffff` | High contrast readable headings |
| **Secondary Text** | `#777777` / `#607274` | `#afafaf` | Subtitles, descriptions, and metadata |
| **Ethiopian Ribbon** | `#009a44`, `#fed100`, `#ef3340` | Heritage flag stripe (One Green, One Yellow, One Red) |

---

## 👑 Attribution & Credits

- **Concept & Architecture:** Inspired by the **Duolingo English Test** (`englishtest.duolingo.com/applicants`).
- **Creator & Development:** **Negus AI 👑**.
- **Cultural Heritage:** Dedicated to preserving and celebrating Ethiopian languages (**Amharic** and **Ge'ez**) across the world.
