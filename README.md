# Cherukunnu | ചെറുകുന്ന്

A one-stop portal for Cherukunnu, a village of little hills and backwaters in Kannur, Kerala.
Residents can find emergency and local numbers, ask neighbours for help or list their own
services, and read about the village's history, places and festivals. In Malayalam and English.

## What's in it

| Page | What it does |
|---|---|
| Home | "What do you need?" shortcuts (112, hospital, police, panchayat, help board), village facts, places, festival calendar |
| Help board | Neighbours post requests ("need an electrician") or list services; every post is reviewed before it goes live |
| Services | Verified emergency, local and utility numbers with tap-to-call, searchable in both languages; administration and schools |
| History & culture | Where the name comes from, Kolathiri to British rule, the backwaters and thuruths, landmarks |
| Places & festivals | Annapoorneswari Temple, Thavam Church, Oliyankara Juma Masjid, Mission Hospital; Vishu Vilakku and theyyam season |
| Gallery | Photos with a keyboard-friendly viewer; each photo has its own link |
| Getting here | Train, road and air, plus a map |

## How it's built

- **Angular 22**: standalone components, signals, zoneless change detection, new control flow, lazy-loaded routes.
- **Bilingual without a library.** Every piece of text is a typed `{ en, ml }` pair, and an `I18n` service holds the language in a signal. Switching is instant, nothing is fetched, and the compiler catches a missing translation. Malayalam is the default; the choice is remembered.
- **Content as data.** Pages render from typed files in `src/app/content/`, so updating a phone number or a festival means editing one line.
- **Help board API** (`/api/posts`). The page works out on its own whether the backend is running: without it, the board shows "opening soon" and the form is disabled instead of failing.
- **Design.** Backwater teal and paddy green on cotton white, with a kasavu gold stripe (the border of a set-mundu) as the one bold element. Manjari, self-hosted, covers both scripts. The logo is the five little hills that gave the village its name.
- **Accessibility.** Skip link, visible focus, `lang` set per language, tap targets sized for phones, phone numbers read digit by digit by screen readers, reduced motion respected.

## Run it

```sh
npm install
npm start        # http://localhost:4200
npm test
npm run build    # dist/cherukunnu/browser
```

Deployed on Vercel (`vercel.json` holds the SPA rewrite and image caching).

## History

The first version (2021, Angular 12) lives on in [e-gramam](https://github.com/niyathi-codes/e-gramam).
It was rebuilt in 2024 on Angular 18, and in 2026 rebuilt again as the portal above.

Phone numbers come from official sources: the Kerala Police site, St. Martin de Porres Hospital's
site and Kerala government helpline lists.
