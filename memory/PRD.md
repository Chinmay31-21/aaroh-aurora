# Aaroh · Aurora Glass frontend

## Original request
Presentation-only "Aurora Glass" redesign of the existing Aaroh voice-first STEM tutor (Hindi/Marathi + English terms), using the reference image as visual direction. Keep every feature, ID, handler, WebSocket and audio/VAD path unchanged; never fake data or states. Build the frontend for the endpoints in the supplied kits (repo branch feature/frontend-design).

## Architecture
- /app/backend/aaroh = unchanged Aaroh FastAPI app (/voice WebSocket, /health, /ready, static UI) copied from GitHub branch feature/frontend-design.
- /app/backend/server.py mounts it under /api (ingress), so the UI is at /api/ and the socket at /api/voice.
- /app/frontend (React) only redirects to /api/.
- Env: AAROH_ALLOWED_ORIGINS (preview origins), SARVAM_API_KEY (NOT SET yet -> live voice unavailable).

## Implemented (Dec 2026)
- static/index.html: plum sidebar, header, voice stage with orb, lesson card, transcript, viva/modes card, dock with controls + HUD; all 62 IDs kept.
- static/design-tokens.css + styles.css: Aurora Glass theme, responsive at 1366/1024/390, reduced motion, print rules kept.
- static/aurora.js: reads the existing status/activity/VAD text to set the orb state; real RMS from HUD.level drives the orb scale; sidebar proxies to the existing Notes/Settings buttons.
- static/main.js: one change. The WebSocket URL is now relative (new URL('voice', location.href)), which still resolves to /voice at root.
- Tests: design_smoke static 6/6, pytest tests/frontend+core 93 passed, test_audio.js pass, testing agent iteration_1 all passed.

## Iteration 2 (Dec 2026)
- Pink/white theme (#FFFAFD/#FFF2F8/#F7EAF3, aubergine #35143A, rose #D94F97, mauve #9860B5, pale pink #F5DDEA).
- 3D rose-magenta-violet glass orb. Listening: the halo follows the real mic level. Thinking: a rotating ring. Speaking: follows the real output level. Muted/error/reconnecting: static. Reduced motion is respected.
- Reply-language badge on the orb (#orbLang), viva steps and result tallies taken from the real #score counts (#vivaProgress), lesson Full view (#lessonExpand), and a mobile Stats toggle with a fixed dock and bottom padding (--dock-h).
- Transcript scrolling fixed (::details-content flex). SARVAM_API_KEY added. A live session was tested end to end: transcript, scenes, mute, barge-in interruption and viva.

## Backlog
- P1: Add the production domain to AAROH_ALLOWED_ORIGINS before deploying.
- P2: Optional orb-state mapping hooks (data attributes) from main.js, so the mapping does not depend on English text matching.
