# Interstellar, explained

Static site, no build step. Open `index.html`, or run `python3 -m http.server` here and visit http://localhost:8000.

- `data.js`: story, plot holes, facts, quiz text
- `app.js`: interactions. `flight.js`: 3D opening. `blackhole.js` and `tesseract.js`: 3D labs. `motion.js`: scroll scenes. `style.css`: styles
- `prerender.cjs`: copies the text in `data.js` into `index.html` for search engines. Run `node prerender.cjs` after editing `data.js`
- `assets/`: film stills (scenes and character portraits) and 3 silent clips of 4 s each, included for commentary
