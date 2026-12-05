# DAILYSLAY

A responsive habit tracker with a monthly and a weekly stone that get carved as you complete habits.

## Run it

1. Keep `index.html`, `style.css` and `app.js` in the same folder.
2. Double-click `index.html` to open it in any modern browser. No server or install needed.
3. Optional: run `python3 -m http.server` in the folder and open http://localhost:8000.

To use it on your phone, host the folder on any static host (GitHub Pages, Netlify) and open the link.

## How it works

- **Monthly habits**: add as many as you like, tick days in the grid, click a name to rename it, × to delete. Pick any month and year at the top.
- **Weekly habits**: separate checklist with checkboxes. Use ‹ › to move between weeks. Each week has its own checks, so a new week starts empty.
- **Stones**: set a goal % for the month and for the week. Carving = progress ÷ goal, so reaching your goal fully reveals the image.
- **Your own image**: upload a picture, or type a name or word to carve instead.
- **Report**: shown on the page and downloadable as an HTML file (open it and use Print > Save as PDF if you want a PDF).

## Saving

Everything is stored in your browser's localStorage, so it survives refreshes and reopening. Data is per browser and device. Clearing site data erases it.

## Files

- `index.html`: page structure
- `style.css`: responsive layout (stacked on phones, two columns from 900px)
- `app.js`: data, rendering, stone carving, report download

## Arena update

- **You vs you**: this month is compared with last month. Your rank (Clone up to Absolute Giga Chad) comes from a score: 75% monthly completion plus 25% weekly-habit completion. Thresholds: 0, 10, 25, 40, 55, 65, 75, 85, 92, 98.
- **Sculptures**: completing habits earns chisel strikes. Drag on the stone to spend them and carve it yourself. Monthly and weekly stones have their own word, image and tint.
- **Reminders**: set any times and messages. Click "Allow notifications" once. They only fire while the page is open in a browser tab; otherwise nothing can run in the background.
