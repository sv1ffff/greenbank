# GreenBank

A landing page for a fictional credit-card company. It takes a visitor from the hero card through the services, the application process and an FAQ, with a personalise section in the middle that fans the card out in its three finishes.

**Live demo:** https://greenbank.saiff.cyou

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 3
- Static export, deployed on Cloudflare Pages

## What's inside

- Hero with a fanned stack of the card and a personalise section showing its three finishes
- Services, process and stats sections driven by small typed data files
- FAQ accordion, partner logos and a contact section
- Scroll reveals with `IntersectionObserver` and CSS only, no animation library

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the static site to `out/`.

## Note

A concept project: the brand, copy, rates and testimonials are fictional. It was built to show design and front-end work, not to sell a real card.
