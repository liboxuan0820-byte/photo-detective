# Photo Detective — AI 照片侦探

Upload a photo and let AI infer where — and when — it was taken, clue by clue.

Built for **AI OpenBuild** on Devpost (Dec 2026). Solo entry.

## How it works

- **Upload your own photo** (drag & drop or file picker). It is downscaled in your browser (max 1024px) before anything is sent.
- **Live analysis** calls Google Gemini (`gemini-2.5-flash`) with your own free API key (get one at https://aistudio.google.com/apikey). The key stays in your browser's local storage and is never sent anywhere except to Google for that one analysis.
- **Sample photos** (Wikimedia Commons) show instant demo results with no key needed — the analysis for each sample is pre-computed and stored in `samples.json`.
- The result shows the inferred country, city, time of day, season, year estimate and a confidence score, plus the reasoning chain: each visible clue (observation) and what it tells you (inference). The inferred place is also pinned on a map (OpenStreetMap / Nominatim).

## Run it

Static site, no build step. Serve the folder (`python3 -m http.server`) or open `index.html`, or visit the GitHub Pages demo link.

## Limitations (honest)

- The AI only works with what is visible. Generic indoor photos, plain skies, beaches or empty roads with no signs, text, vegetation or landmarks come back with low confidence — and the app says so instead of guessing. The desert-highway sample demonstrates this (confidence 15%).
- Guesses can be wrong between places that look alike. Treat every result as a best guess, not a fact.
- The year estimate is rough (car models, fashion, image quality) and can be off by several years.

## AI disclosure

This app was built with AI assistance, and its live analysis is done by Google Gemini. Sample demo results were written by a human after viewing each sample photo.

## Credits

Sample photos: Wikimedia Commons. Map: OpenStreetMap contributors, geocoding: Nominatim.
