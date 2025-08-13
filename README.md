# Cosmic Explorer – NASA APOD Fetcher 🌌

A responsive web app that fetches NASA's **Astronomy Picture of the Day (APOD)** with a date picker, previous/next navigation, dark mode, and one-click download.

## 🚀 Live Demo
- Deploy on Netlify/GitHub Pages by uploading the `public/` folder.
- (Optional) Add your NASA API key in `public/config.js`.

## ✨ Features
- Fetch APOD by **date picker**
- **Previous / Next** day navigation
- **Dark/Light** mode toggle (saved to localStorage)
- **Download** image button (for images)
- Handles **videos** (YouTube/Vimeo) gracefully
- **Error handling** and **loading states**
- Responsive UI (mobile-first)

## 🧰 Tech Stack
- HTML5, CSS3, JavaScript (Vanilla)
- NASA APOD API

## 📦 Project Structure
```
public/
  index.html
  styles.css
  script.js
  config.js   # put your NASA API key here (optional)
README.md
REPORT.md
DEMO_SCRIPT.md
```

## 🔑 API Key (Optional but Recommended)
- Get a free key: https://api.nasa.gov/ (APOD)
- Put it in `public/config.js`:
```js
window.NASA_API_KEY = "YOUR_API_KEY_HERE"; // fallback to DEMO_KEY if missing
```

## 🧪 Local Development
Just open `public/index.html` in a browser, or serve locally:
```bash
# python 3
python -m http.server 5500 -d public
# or Node
npx serve public
```

## ☁️ Deploy
**GitHub Pages**
1. Create repo and push code.
2. In GitHub → Settings → Pages → Deploy from branch → `main` → `/root` (or `/public` if you move files).
3. Wait for the link to appear.

**Netlify**
1. Drag & drop the `public/` folder to Netlify dashboard **or** connect repo.
2. Publish directory: `public`

## 🔍 Environment / Privacy
- By default, the app uses NASA `DEMO_KEY` with rate limits.
- If you use a personal key, avoid committing it to a public repo.
  - Keep it in `config.js` (in repo) or set as an **environment variable** in Netlify.

## 🧭 Future Enhancements
- Save favorite APODs
- Keyword search across past APODs
- Share to social platforms
- Offline caching

## 📸 Screenshots
(Add your own after deployment)
- Home view
- Video view
- Dark mode

---

© 2025 Cosmic Explorer
# cosmic-explorer
# cosmic-explorer
