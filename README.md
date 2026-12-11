# Presently Showcase

Product landing page for [Presently](https://github.com/DevRitesh08/Presently), built with Flask for Vercel deployment.

## Features

- Dark obsidian (`#0B0B0D`) and warm alabaster (`#F4F1EA`) theme toggle persisted in `localStorage`, paired with an interactive Dark/Light preview switcher in the hero stage.
- Custom dual-ring cursor, magnetic buttons, spotlight card hover glow, scroll-velocity marquee, and scroll-driven screenshot reveals.
- Real screenshots captured from Presently covering the landing portals, faculty dashboard, share modal, rotating QR live session, review queue, analytics, shortage alerts, and student privacy flows.

## Local Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5002`.

Optional environment variables:
- `PRESENTLY_APP_URL` (defaults to `https://devritesh08-presently-app-wmm3i8.streamlit.app/`)
- `PRESENTLY_GITHUB_URL` (defaults to `https://github.com/DevRitesh08/Presently`)

## Vercel Deployment

The repository includes `vercel.json` targeting `app.py` via `@vercel/python`. Connect the repository in Vercel or deploy with `vercel`.
