# Type Hair site (preview)

A rebuild of shoptypehair.com, page by page. Nothing here is connected to the live Shopify store.

## Layout

- `site/` the static preview: `index.html`, `styles.css`, `app.js` (cart drawer, toast, image fade-in), `img/`.
- `src/` original product packshots used to build the hero.
- `tools/hero8.py` builds `site/img/hero8.jpg` and `hero8-m.jpg` from the packshots (Pillow).
- `tools/shot.js` full-page screenshot: `node tools/shot.js index.html d` (1440) or `m` (390). Writes `/tmp/shot-d.png` / `/tmp/shot-m.png`.
- `tools/t4.js`, `tools/t4d.js` cart and FAQ tests at 390 and 1440.

The test scripts use `@sparticuz/chromium` for a headless cloud sandbox. Locally you can swap `executablePath` for Playwright's own Chromium (`npx playwright install chromium`).

## Homepage (take 8)

Modeled section by section on Blind Barber's homepage, all light:

1. Full-bleed product hero, no text, links to the shop row.
2. "Shop Type": three cards on a studio tile, outline "Add - $price" buttons.
3. Contained photo banner with the logo mark and a white button.
4. Two splits: how to use, and about.
5. A note from Mylz (his real quote).
6. FAQ on a #f7f7f7 band.
7. Footer with TikTok, Instagram and YouTube icons (TikTok first).

Design tokens: Schibsted Grotesk, ink #141414, mute #6b6b6b, rule #e3e3e3, tile #ebeae6, square corners, 48px uppercase buttons.

## Take 8.1

Same design system as take 8. Image changes only, plus a small layout change:

- Hero is two panels: a customer portrait and the spray and clay. Phones show the portrait only.
- "On our customers": four customer photos from the live clay page, after the shop row.
- `client-1` to `client-5` replaced with the 640px originals from the live site.
- How to use now shows `cut-4`, so no photo appears twice.
- Kicker labels above headings removed.

## Rules from review

- No dark sections, no stock or AI-looking images.
- No kicker labels above headings. None of the live site's AI renders.
- No captions like "real clients, cut and styled by..." and no social links under headings. Socials live in the footer only.

## Next

Shop page, then product pages, one at a time for review.
