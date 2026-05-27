# Skin Type Finder

A mobile-first frontend prototype for **Dubbu’s** webshop. Users take a short quiz, upload a photo, receive a simulated skin-type result, and see personalised product recommendations.

Built as a multimedia design exam project (MMK). **Prototype only** — no real AI, backend, database, authentication, or checkout.

## Tech stack

- React 19 + Vite
- CSS (global design tokens + page-specific styles)
- Local state navigation in `App.jsx` (no React Router)

## Run locally

```bash
npm install
npm run dev
```

Open the URL in the terminal (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## User flow

```
Landing → Quiz (5 questions) → Upload → Result → Products
```

| Screen    | Purpose |
|-----------|---------|
| Landing   | Hero, steps overview, start CTA |
| Quiz      | 5 questions, dot navigation, saved answers |
| Upload    | Photo picker, simulated skin analysis animation |
| Result    | Skin type, characteristics, product CTA |
| Products  | Recommended + routine products, shop CTA |

## Project structure

```
src/
├── App.jsx              # Screen routing & shared state (uploaded photo)
├── main.jsx
├── index.css            # Design tokens (Dubbu UI Style Guide)
├── assets/              # Optimised images (WebP hero, PNG products)
├── components/          # Button, PageContainer, ProductCard, QuizOption, …
├── data/                # quizQuestions, skinResult, products
└── pages/               # One folder per screen + CSS
```

## Design system

| Token        | Value        |
|--------------|--------------|
| Soft white   | `#F7F4EF`    |
| Text         | `#000000`    |
| Dark grey    | `#292929`    |
| Light grey   | `#EAEAEA`    |
| Accent rose  | `#C97C74`    |
| Headlines    | Times New Roman |
| Body / UI    | Manrope      |
| Mobile frame | 375px max-width |
| Buttons      | Square corners (0 border-radius) |

## Simulated behaviour

- Quiz answers are stored in component state only (not sent anywhere).
- Photo upload uses the device file picker; analysis is a timed animation.
- Skin type result is static demo content (`Oily`).
- “Shop routine” opens a thank-you overlay — no real payment or Dubbu API.

## Assets

Keep only files referenced in code:

- `hero-landing.webp` — landing hero
- `result-hero.webp` — default result profile photo
- `product-*.png` — product images

Images are compressed for faster mobile loading (hero ~100 KB WebP vs ~1 MB JPEG).

## Author notes for exam presentation

1. Start on **Landing** → **Start analysis**.
2. Complete the **quiz** (use dots to go back and change answers).
3. **Upload** a face photo → wait for analysis animation.
4. View **Result** → **Recommended products**.
5. **Shop routine** shows the prototype end state (thank-you modal).

---

*Skin Type Finder · Dubbu · Frontend prototype 2026*
