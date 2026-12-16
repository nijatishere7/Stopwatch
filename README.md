# React Stopwatch

Stopwatch with start, stop and reset, accurate to hundredths of a second, built with React hooks.

## Project Overview

**React Stopwatch** is a single-screen timer that shows minutes, seconds and hundredths. It keeps time from the system clock, so pausing and resuming never drifts.

This project was designed and developed end-to-end, including the timing logic with `useRef` and `useEffect` and the timer interface.

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- React Icons

### Hosting
- Vercel

## How It Works

1. Start saves `Date.now() - elapsedTime` in a ref, so a resumed timer continues where it stopped.
2. While running, an interval updates the elapsed time every 10 ms; the effect clears it on stop.
3. Elapsed milliseconds are formatted as `MM : SS : hundredths` with zero padding.

## Platform Features

### Timer
- Start, stop (pause) and reset
- Resume without losing time
- Clock-based timing, not tick counting
- Interval cleaned up on stop and unmount

### Interface
- Large digit display with Min / Sec / Ms labels
- Icon buttons with tooltips

## Main Pages

### App
- `/` — Stopwatch

## Quick Start

Requires **Node.js 20+**.

```powershell
npm install
npm run dev              # http://localhost:5173
```

## Author

**Nijat Allahverdiyev** — Full Stack Developer
