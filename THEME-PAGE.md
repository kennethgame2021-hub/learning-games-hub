# Theme Page — Background & Design

Last updated: 2026-12-09

This document records the background and design of the **theme page** (hub) for
the two learning-game sites. Read it before changing the hub pages.

## What "theme page" means

- **Theme page** — `hub/index.html`. The landing page where the child picks a
  world: P.3 (underwater) or P.5 (space).
- **Child page** — `hub/p3.html` and `hub/p5.html`. One per daughter/grade,
  each with its own theme and its subject game cards.

## Background

- The family has two daughters: P.3 (Level 1, age 8) and P.5 (Level 2, age 10).
  More games will be added in future, for these and possibly other grades.
- Each game is a separate, self-contained GitHub Pages site published from the
  **kennethgame2021-hub** account. Until now there was no shared home page, so
  the five sites were only reachable by typing their URLs.
- The hub gives each daughter one friendly, memorable page with big picture
  cards, and gives the parent one place to add links as new games are built.
- The hub is **not a game**: no score, no build step. It has one shared family
  password gate (same password as the games) and links out to the game sites in
  a new tab.

## Page map

| File | Role | Theme | Subjects |
|---|---|---|---|
| `index.html` | Theme page (chooser) | Split: underwater + space | — |
| `p3.html` | P.3 child page | Cute underwater | 中文科, 常識科 |
| `p5.html` | P.5 child page | Space explorer | 中文科, 人文科, 科學科 |
| `auth.js` | Shared password gate logic | — | — |
| `auth.css` | Shared lock-screen styles | Warm / sea / space | — |

Each child page links back to `index.html` and to the other grade page.

## Password gate

- The family password is the **same as the games**; it is not stored in
  plain text — `auth.js` compares a small hash.
- `index.html` asks for the password first. On success it stores a
  `sessionStorage` flag (`lg-hub-auth`), so opening `p3.html` / `p5.html` from
  the theme page does **not** ask again.
- Unlocked hub links also carry a short `#lg=…` marker. It makes the handoff
  work in a new tab or when the browser blocks `sessionStorage`; the next page
  reads the marker and removes it from the address bar with
  `history.replaceState`.
- The five subject games accept the same marker (`#lg=4f27f717`) and open
  directly into the game, then clean the URL. This works across the separate
  GitHub Pages sites. A direct game URL without the marker still shows the
  game's own password gate.
- Directly opening a child page URL in a fresh tab/session **does** show its
  themed lock screen. Unlocking there also unlocks the other hub pages for that
  tab session.
- The flag lives in `sessionStorage`, so closing the tab/browser locks the hub
  again. Each game keeps a `sessionStorage` flag for its own origin, so it does
  not ask again in that tab.
- This is a soft gate for family use, not real security: the pages are public
  static files and the DOM is still readable.
- To change the password, update `PWD_HASH` in `auth.js` (FNV-1a of
  `lg-hub|<password>`); keep it in sync with the games' `PWD` value.

## Live game links used by the hub

| Grade | Subject | URL |
|---|---|---|
| P.3 | 中文科 | https://kennethgame2021-hub.github.io/p3-chinese-game/ |
| P.3 | 常識科 | https://kennethgame2021-hub.github.io/p3-general-studies-game/ |
| P.5 | 中文科 | https://kennethgame2021-hub.github.io/p5-chinese-game/ |
| P.5 | 人文科 | https://kennethgame2021-hub.github.io/p5-humanities-game/ |
| P.5 | 科學科 | https://kennethgame2021-hub.github.io/p5-science-game/ |

## Design

### Theme page (`index.html`)

- Two large rounded "world" cards side by side (stacked on mobile).
- P.3 card: aqua ocean gradient, god rays, rising bubbles, cute fish,
  sand and swaying seaweed.
- P.5 card: deep navy nebula, twinkling star layers, ringed planet and rocket.
- Each card is one big tap target with a level pill, world name, subject list
  and a call-to-action ("潛入海洋" / "啟動飛船").

### P.3 child page — underwater

- Aqua page background with a deep-blue hero banner, sun rays, bubbles,
  two cute fish and a wave that blends into the page.
- Subject cards: white rounded cards with coral (中文) and teal (常識) accents.
- A dashed "更多科目即將加入" card keeps room for future games.

### P.5 child page — space

- Dark starfield page with a nebula hero panel, twinkling stars, ringed planet
  and a hovering rocket.
- Subject cards: dark "mission panel" cards with coral (中文), gold (人文) and
  cyan/violet (科學) accents and a soft glow on hover.

### Icons

- Every subject has a hand-built **inline SVG** icon; no icon fonts, images or
  CDNs, so the hub works offline when opened as a file.
- 中文: open storybook with the character 文 and pencil lines (reused on the
  P.5 page with a coral tint).
- 常識: globe with continents and a magnifying glass.
- 人文: treasure-style map, dotted route, flag and sun.
- 科學: bubbling flask with an electron orbit.
- Each child page has a short inline HTML comment with the steps for adding a
  future subject (see "Adding a future game" below).

## Rules followed

- Large text, big touch targets, high contrast; works on phone, tablet, desktop.
- Keyboard accessible: every card/button is a real link with a visible
  `:focus-visible` ring.
- `prefers-reduced-motion` disables all decorative animation.
- Offline-first: plain HTML/CSS/JS, no external fonts, scripts or images.
- One family password gate on the hub (added 2026-12-09), using the same
  password as the games; unlocking the theme page also unlocks the child pages
  in that tab session. Games keep their own separate gate.
- Privacy: pages show P.3 / P.5 labels only. Do not add student names, classes
  or scores, because the sites are public.

## Adding a future game

1. Decide the grade; add the card to `p3.html` or `p5.html`. If a new grade is
   needed, duplicate a child page and add a world card on `index.html`.
2. Copy an existing `<a class="game-card" ...>` block.
3. Set the new values:
   - `href` — the game's live GitHub Pages URL (open in a new tab).
   - Inline style variables: `--a` (accent), `--b` (accent gradient),
     `--tint` (icon/chip background), `--chip` (chip text), `--goink`
     (button text on hover).
   - Kicker, `<h2>`, description and the three chips.
4. Swap in a new inline SVG icon (96×96 viewBox, unique gradient ids).
5. Test with `node build-sources/tests/test_hub.js` (see below).
6. Rebuild the OneDrive backup ZIP.

There is no build step and no framework; edit the HTML directly.

## Testing

`build-sources/tests/test_hub.js` drives headless Edge against the local files
and checks that:

- all three pages load with no JavaScript errors;
- the theme page starts locked, rejects a wrong password and unlocks with the
  family password;
- a child page opened after the theme page is auto-unlocked, while a direct
  child-page load shows its own themed lock screen;
- the two world links and both back/switch links resolve to local files;
- each child page has the expected subject links (including the five live
  game URLs) plus the "coming soon" card;
- pages do not overflow horizontally at a 390 px mobile viewport;
- screenshots are written to the temp folder for a quick visual check.

Run:

```powershell
node C:\Users\kenya\learning-games\build-sources\tests\test_hub.js
```

## Publishing status

- Live since 2026-12-09.
- Repo: `kennethgame2021-hub/learning-games-hub`, Pages from `main` (`/`):
  - https://kennethgame2021-hub.github.io/learning-games-hub/
  - https://kennethgame2021-hub.github.io/learning-games-hub/p3.html
  - https://kennethgame2021-hub.github.io/learning-games-hub/p5.html
- The local `index.html`, `p3.html` and `p5.html` were verified byte-for-byte
  (SHA-256) against the live pages after the first Pages build.
- Update steps are in `DEPLOYMENT.md`; push to `origin main` from `hub/`.
