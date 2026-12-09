# Learning Games Hub — Theme Page

Public theme page for the P.3 and P.5 learning-game sites.

- `index.html` — theme page: choose P.3 (underwater) or P.5 (space).
- `p3.html` — P.3 child page: 中文科, 常識科.
- `p5.html` — P.5 child page: 中文科, 人文科, 科學科.
- `auth.js` — shared password gate (same family password as the games).
- `auth.css` — themed lock-screen styles.
- `THEME-PAGE.md` — background, design notes and how to add future games.

Live: https://kennethgame2021-hub.github.io/learning-games-hub/

No build step and no dependencies. Open `index.html` directly or use the URL.
Unlocking the theme page also unlocks the child pages in the same tab; opening
a child page URL directly asks for the password. All links to the game sites
open in a new tab, and each game keeps its own password gate.
