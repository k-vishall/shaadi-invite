# Wedding invitation website

The main page shows 14 designs. Designs 11 to 14 play like a video. Each has its own address, for example `#/3` for design 3.

## Change the details
Edit `src/details.ts`: names, parents, dates, times, places, WhatsApp number and all
website text in English and Hindi. The couple's names and the dates are real. Parents, times,
places and the WhatsApp number are still missing.

## Put it online
With Docker on the VPS: see [DEPLOY.md](DEPLOY.md). Live address: https://shaadi.giantwavetech.com

Without Docker: run `npm run build`, then upload the `dist` folder to any website host.

## Run it
    npm run dev
Open http://localhost:5173. To view it on a phone on the same Wi-Fi, use the
"Network" address that the command prints.

## Still to do before sharing with guests
- Fill in the missing details.
- Put the site online (`npm run build` creates the files in `dist/`).
- Connect a database so guests can see each other's notes (`src/wishes-store.ts`).
  Until then, each note stays on the phone it was written on.
