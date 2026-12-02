<p align="center">
  <img src="assets/readme/hero.svg" alt="Rapid Chess — Tournament Event Landing Page" width="100%" />
</p>

<p align="center">
  <strong>Event landing page for the SNSCT Rapid Chess tournament featuring an animated chessboard backdrop, rules timeline, coordinators, and registration.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <a href="https://rapid-chess.vercel.app/"><img src="https://img.shields.io/badge/Live-Vercel-000000?logo=vercel" alt="Live Site" /></a>
  <img src="https://img.shields.io/github/last-commit/aswinkj2006/rapidChess" alt="Last Commit" />
</p>

---

## Overview

**Rapid Chess** is a responsive event microsite built for the SNSCT Rapid Chess tournament. It presents event schedule/venue details, a tournament rules timeline, coordinator contacts, and registration info over an animated chessboard background.

> **Live Site:** [rapid-chess.vercel.app](https://rapid-chess.vercel.app/)

## Features

- **Event Hero & Venue Cards**: Date, time, and venue details with glassmorphic styling (`Hero.jsx`).
- **Rules Timeline & Coordinators**: Structured tournament rules (`RulesTimeline.jsx`) and coordinator directory (`Coordinators.jsx`).
- **Registration & Animated Backdrop**: Registration section (`Registration.jsx`) and `AnimatedBackground.jsx` powered by Framer Motion and Tailwind CSS v4.

## Getting Started

```bash
git clone https://github.com/aswinkj2006/rapidChess.git
cd rapidChess
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
├── assets/readme/       # README hero SVG
├── src/
│   ├── components/      # Hero, RulesTimeline, Coordinators, Registration, AnimatedBackground
│   ├── App.jsx          # Main page layout
│   └── main.jsx         # React entry point
└── package.json         # Dependencies & Vite scripts
```

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**Aswin K J** — [@aswinkj2006](https://github.com/aswinkj2006)
