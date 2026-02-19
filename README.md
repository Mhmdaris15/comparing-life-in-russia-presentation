# 🌍 Russia: Daily Life & Economy

An interactive presentation comparing **Western media portrayal** vs **reality on the ground** in modern Russia, covering daily life, education, public safety, and the economy.

**🔗 [View Live Presentation](https://mhmdaris15.github.io/comparing-life-in-russia-presentation/)**

## 📋 Overview

This presentation was created for a Toastmasters speech. It examines four key areas through a balanced lens:

| Topic | Media Narrative | Reality |
|-------|----------------|---------|
| **Daily Life** | Fear, shortages, empty shelves | 54% life satisfaction (record high) |
| **Education** | Propaganda machines | Universal free schooling, 100% literacy |
| **Public Safety** | Repression & surveillance | Declining crime, heavy security trade-off |
| **Economy** | Predicted collapse | +3.6% GDP growth, but rising inflation |

## ✨ Features

- **11 interactive slides** with smooth transitions
- **Keyboard navigation** — Arrow keys and Space bar
- **Progress bar** tracking slide position
- **Responsive design** — works on all screen sizes
- **Beautiful typography** — Inter + Merriweather via Google Fonts

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **Vite 7** — blazing-fast dev server and build
- **Tailwind CSS v4** — utility-first styling
- **Lucide React** — beautiful icon set
- **GitHub Pages** — automatic deployment via GitHub Actions

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm

### Installation

```bash
git clone https://github.com/Mhmdaris15/comparing-life-in-russia-presentation.git
cd comparing-life-in-russia-presentation
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

The production build will be output to the `dist/` directory.

## 📁 Project Structure

```
src/
├── components/          # Shared UI components
│   ├── Slide.tsx        # Slide wrapper with transitions
│   └── BulletPoint.tsx  # Animated entrance component
├── slides/              # Individual slide components
│   ├── index.ts         # Barrel export (ordered array)
│   ├── TitleSlide.tsx
│   ├── AgendaSlide.tsx
│   ├── DailyLifeMediaSlide.tsx
│   ├── DailyLifeRealitySlide.tsx
│   ├── EducationSlide.tsx
│   ├── PublicSafetySlide.tsx
│   ├── EconomyNarrativeSlide.tsx
│   ├── EconomyRealitySlide.tsx
│   ├── VerdictSlide.tsx
│   ├── ConclusionSlide.tsx
│   └── QuestionsSlide.tsx
├── App.tsx              # Main app shell & navigation
├── main.tsx             # Entry point
└── index.css            # Global styles & Tailwind import
```

## 📄 License

This project is for educational purposes.

---

**Author:** Muhammad Aris Septanugroho
