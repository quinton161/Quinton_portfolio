# Quinton Ndlovu — 3D Portfolio

Personal 3D portfolio website built with React, TypeScript, Three.js, React Three Fiber, and GSAP. Features animated sections, a 3D character scene, custom cursor interactions, a project carousel, and smooth scroll-driven transitions.

**Live site:** [quintonndlovu.tech](https://quintonndlovu.tech)  
**GitHub:** [github.com/quinton161](https://github.com/quinton161)  
**LinkedIn:** [linkedin.com/in/quinton-ndlovu-40b559341](https://www.linkedin.com/in/quinton-ndlovu-40b559341)

---

## About

I'm Quinton Ndlovu, a full-stack developer building fast, responsive web apps with React, TypeScript, and Next.js. Based in Victoria Falls, Zimbabwe — available for remote work worldwide.

---

## Featured Projects

| Project | Description |
|---|---|
| **Uncommon Attendance** | React + Convex real-time team time-tracking app deployed on Vercel |
| **Suburbia Skates** | Skateboarding brand & store built with Next.js |
| **Bakers Inn** | Bakery brand website with modern UI |
| **Africa Boxing Hub** | Sports & events platform |
| **Scrubworx Cleaning** | Cleaning services business site |
| **TechConnect** | Tech community platform |

---

## Tech Stack

### Core
- React 18
- TypeScript
- Vite

### Animation & 3D
- GSAP + `@gsap/react`
- Three.js
- `@react-three/fiber`
- `@react-three/drei`
- `@react-three/postprocessing`
- `@react-three/cannon`
- `@react-three/rapier`

### Supporting Libraries
- `react-icons`
- `react-fast-marquee`
- `@vercel/analytics`

---

## Project Structure

```text
.
├── public/
│   ├── images/            # Project screenshots and assets
│   └── models/            # 3D character model
├── src/
│   ├── components/
│   │   ├── Character/     # 3D scene + character logic
│   │   ├── styles/        # Per-component CSS
│   │   ├── About.tsx
│   │   ├── Career.tsx
│   │   ├── Contact.tsx
│   │   ├── Landing.tsx
│   │   ├── MainContainer.tsx
│   │   ├── Navbar.tsx
│   │   ├── TechStack.tsx
│   │   ├── WhatIDo.tsx
│   │   └── Work.tsx
│   ├── context/           # Global providers (loading state)
│   ├── data/              # Static data definitions
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/quinton161/Quinton_portfolio.git
   cd Quinton_portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (typically `http://localhost:5173`).

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with host exposed |
| `npm run build` | Type-check and build production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Deployment

Deployed on **Vercel** with automatic deployments on push to `main`.

```bash
npm run build   # generates dist/
```

Custom domain: `quintonndlovu.tech`

---

## License

This project is open source and available under the [MIT License](LICENSE).
