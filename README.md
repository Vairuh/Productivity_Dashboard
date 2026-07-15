# 📋 Productivity Dashboard

A personal productivity dashboard built with pure HTML, CSS, and JavaScript — one home screen that opens into five focused tools: a to-do list, an hour-by-hour daily planner, a Pomodoro timer, a live weather + clock header, and a motivational quote panel.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![No Framework](https://img.shields.io/badge/Framework-None-success)

## ✨ Features

- **To-Do List** — Add tasks with a title, extra details, and an "important" flag. Tasks persist in `localStorage`, so your list survives a page refresh.
- **Daily Planner** — An 18-slot hour-by-hour grid (6 AM–12 AM) where you can jot a plan for each hour. Every slot autosaves to `localStorage` as you type.
- **Pomodoro Timer** — A real 25-minute work / 5-minute break cycle with start, pause, and reset controls, and a visual session indicator that switches color between work and break.
- **Live Weather & Clock** — The header pulls real current weather (temperature, condition, humidity, wind) from WeatherAPI.com through a serverless proxy (see below), and the date/time update live every second.
- **Motivational Quotes** — Fetches a random quote and author from a public quotes API to display on load.
- **Card-based navigation** — Each tool lives behind its own full-screen panel, opened from a clean dashboard of cards and closed with a dedicated back button — no page reloads, just DOM show/hide.

## 🚧 In Progress

- **Theme switcher** — The toggle is in the nav bar, but the light/dark theme logic isn't wired up yet.
- **Daily Goals panel** — Currently a placeholder screen; goal-tracking functionality is planned.

## 🛠️ Tech Stack

- **HTML5** — Semantic dashboard structure with per-feature full-screen sections
- **CSS3** — Custom properties (CSS variables) for theming groundwork, Flexbox layouts, custom `@font-face` typography
- **Vanilla JavaScript** — DOM manipulation, `localStorage` persistence, `fetch` for live weather and quote data, `setInterval` for the clock and Pomodoro timer
- **Vercel Serverless Function** — A single `/api/weather` endpoint that holds the WeatherAPI.com key as a server-side environment variable, so the key never ships to the browser

No frameworks, no build tools on the frontend — just one small serverless function for the weather proxy.

## ⚙️ How It Works

- **Panel navigation** — Every dashboard card and its matching full-screen panel share a numeric `id`. Clicking a card shows the panel at that same index; the panel's back button hides it again.
- **To-Do & Planner persistence** — Both features read their saved state from `localStorage` on load and re-save on every change, so data isn't lost between visits — all without a database.
- **Live data** — On load, the dashboard calls its own `/api/weather` endpoint (which fetches from WeatherAPI.com server-side and returns just the data) for current conditions in Dehradun, and a public quotes API directly for a random motivational quote, then renders both into the DOM.
- **Secured weather key** — `api/weather.js` is a Vercel serverless function. It reads `WEATHER_API_KEY` from an environment variable set in the Vercel dashboard — never committed to the repo — calls WeatherAPI.com with it, and returns only the resulting JSON to the browser.
- **Pomodoro logic** — A single countdown interval alternates between a 25-minute work state and a 5-minute break state, updating the timer display and session label each second.

## 📁 Project Structure

```
DOM/
├── index.html                    # Dashboard shell + all five feature panels
├── style.css                     # Layout, theming variables, custom fonts
├── script.js                     # To-do, planner, timer, weather, and quote logic
├── api/
│   └── weather.js                # Serverless proxy — keeps the WeatherAPI key server-side
├── package.json                  # Marks the project as an ES module for the serverless function
├── favicon_io/                   # Favicon set
├── fonnts.com-Aeonik-*.ttf        # Custom typeface (Light / Regular / Bold)
└── *.jpg                          # Feature card thumbnails & header background
```

## 🏃 Getting Started

Everything works by just opening `index.html` — **except live weather**, which needs the serverless function running (either locally via Vercel's CLI, or deployed).

### Local development
```bash
git clone https://github.com/<your-username>/productivity-dashboard.git
cd productivity-dashboard
npm install -g vercel
vercel dev
```
`vercel dev` runs both the static site and the `/api/weather` function locally. You'll be prompted to link a Vercel project the first time — accept the defaults.

### Deploying (recommended: Vercel, not GitHub Pages)
GitHub Pages only serves static files, so it can't run `api/weather.js`. Deploy to Vercel instead:

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and import the repo.
3. In the project's **Settings → Environment Variables**, add:
   - Key: `WEATHER_API_KEY`
   - Value: your WeatherAPI.com key
4. Deploy. Vercel gives you a live URL (e.g. `https://productivity-dashboard.vercel.app`) — drop that into your portfolio.

> The weather API key lives only in Vercel's environment variables — it's never committed to the repo, and never sent to the browser. `api/weather.js` fetches from WeatherAPI.com server-side and returns just the data.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
