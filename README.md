# Smart Mileage Tracker

Premium frontend-only mileage tracker built with React (Vite), Tailwind CSS, Framer Motion, and Recharts.

## Features

- Mileage entry system with auto-calculation:
  - Distance traveled
  - Mileage (km/l)
  - Cost per km
- Animated dashboard cards:
  - Latest mileage
  - Average mileage
  - Total fuel cost
  - Total fuel filled
- Trend charts:
  - Mileage over time
  - Fuel expenses over time
  - Cost/km over time
- Smart insights:
  - Detects mileage drops greater than 15%
- History table:
  - Date, distance, fuel, mileage, cost/km
  - Delete entries with animations
- localStorage persistence (no backend required)
- Future features UI placeholders:
  - GPS Tracking Mode
  - OBD Smart Sync
  - AI Mileage Prediction
  - Multi-Vehicle Support

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy on Vercel

1. Push your project to GitHub.
2. Open Vercel and import the repository.
3. Framework preset: `Vite`.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Click deploy.

No backend or environment variables are required for this app.
