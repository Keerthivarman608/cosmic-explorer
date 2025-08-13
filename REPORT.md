# Internship Project Report – Cosmic Explorer (Agnirva)

## 1. Title
**Cosmic Explorer – NASA APOD Fetcher**

## 2. Abstract
Cosmic Explorer is a responsive web application that retrieves NASA’s Astronomy Picture of the Day (APOD). Users can browse images/videos for any date, navigate day by day, toggle dark mode, and download media when available.

## 3. Objectives
- Integrate a public API (NASA APOD)
- Build a clean, responsive UI
- Handle loading, errors, and different media types
- Provide simple deployment for public access

## 4. System Design
**Frontend:** HTML, CSS, JavaScript (no framework)  
**API:** NASA APOD (HTTPS REST)  
**State:** LocalStorage for theme, URL query for date  
**Deployment:** Netlify / GitHub Pages

## 5. Implementation
- `index.html`: structure & controls (date picker, nav buttons, theme toggle)
- `script.js`: fetch APOD, render image/video, manage navigation & states
- `styles.css`: responsive layout and dark mode
- `config.js`: optional key injection

## 6. Testing
- Manual tests across Chrome/Firefox/Edge + mobile emulation
- Edge cases: invalid dates, video vs image, API rate limits, network errors
- Lighthouse: targeted >90 Performance/Best Practices/SEO (optimize images, minify CSS if needed)

## 7. Results
- Working APOD fetcher with consistent UX
- Robust handling of errors and non-image media
- Simple one-click deploy

## 8. Challenges & Solutions
- **API rate limits:** fallback to DEMO_KEY and informative messages
- **Video handling:** embed via `<iframe>` with graceful layout
- **CORS & hosting quirks:** tested on static hosts and local servers

## 9. Conclusion & Future Work
Cosmic Explorer demonstrates API integration, responsive design, and deployment readiness. Future work includes favorites, keyword search, and offline caching.

## 10. References
- NASA APOD API – https://api.nasa.gov/
