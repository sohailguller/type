# Type Hair site (preview)

A rebuild of shoptypehair.com, page by page. Nothing here is connected to the live Shopify store.

## Layout

- `site/` the static preview: `index.html`, `styles.css`, `app.js` (cart drawer, toast, image fade-in), `img/`.
- `src/` original product packshots used to build the hero.
- `tools/hero8.py` builds `site/img/hero8.jpg` and `hero8-m.jpg` from the packshots (Pillow).
- `tools/shot.js` full-page screenshot: `node tools/shot.js index.html d` (1440) or `m` (390). Writes `/tmp/shot-d.png` / `/tmp/shot-m.png`.
- `tools/t4.js`, `tools/t4d.js` cart and FAQ tests at 390 and 1440.

The test scripts use `@sparticuz/chromium` for a headless cloud sandbox. Locally you can swap `executablePath` for Playwright's own Chromium (`npx playwright install chromium`).

## Homepage (take 9)

All light, wording carried over from the live shoptypehair.com homepage and clay page:

1. Hero: "Fusion is here." headline, live subline and buttons, three specs, then a customer portrait and the clay over the spray.
2. "Pick your Fusion.": pack, clay (Mango / Rouge swatch, Rouge sold out), spray, with compare-at prices.
3. "On our customers.": four customer photos from the live clay page (`client-1` to `client-5`, now the 640px originals).
4. "Styles it. Strengthens it.": the three parts and the Fusion vs typical stylers table.
5. How to use, photo banner, "Why we built Fusion.", Mylz's quote, ambassadors, FAQ, footer.

Design tokens: Schibsted Grotesk (400, 500, 800), ink #141414, mute #6b6b6b, rule #e3e3e3, tile #ebeae6, mango #f2b31c as the only accent, square corners, 48px buttons.

## Rules from review

- No dark sections, no stock or AI-looking images.
- Sentence case only: no all-caps text, no kicker labels above headings.
- None of the live site's AI renders. Only the packshots and the real customer and shop photos.
- No captions like "real clients, cut and styled by..." and no social links under headings. Socials live in the footer only.

## Next

Shop page, then product pages, one at a time for review.
