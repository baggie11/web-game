# Little Steps: The Wellbeing Adventure

A Next.js (App Router) game for young people about wellbeing, built as a small illustrated island town. Players explore eight districts, branch through 24 short stories, try nine skill mini-games, and restore a lighthouse one supportive choice at a time.

**This is an educational game, not a medical tool.**

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm test         # Vitest unit tests (state, unlock rules, milestones, content safety)
npm run test:e2e # Playwright journeys, routes, responsive widths, lighthouse reveal and offline support
npm run test:a11y # axe scan on all routes in both light and dark themes
```

Playwright needs a browser once: `npx playwright install chromium`.

Requirements: Node 20+ (tested on Node 22). No environment variables, no database, no accounts.

---

## Reward mechanic: lighthouse restoration

The old lighthouse is repaired by **supportive choices in finished stories**. Nothing about the player is scored or measured.

| Stage | Supportive choices needed | What changes |
| --- | --- | --- |
| Scaffolding up | 1 | The base and scaffolding go up. |
| Lamp lit | 6 | A small lamp appears at the top. |
| Lens polished | 14 | The lens sharpens the light. |
| Beam sweeping | 22 | Night Harbor, Helpers' Hall and Reflection Tower appear on the map. |
| Full-night finale | 32 | The whole island glows through the night. |

- Stage thresholds live in `content/lighthouse.ts`.
- `lib/progress.ts` derives repairs, stages and district reveal state from saved choice ids.
- The lighthouse view is `/lighthouse`. `/garden` redirects there for old links.
- Finishing stories still adds **light notes** to the collection; those are a record of exploration, not the reward spine.
- Districts with `revealAtStage: "beam"` in `content/districts.ts` stay dark on the map until the beam stage. Direct links remain available for educators and testing.

---

## What is where

| Path | What lives there |
| --- | --- |
| `app/` | All routes (App Router). `app/globals.css` has the vibrant neo-brutalist light/dark theme, focus rings and reduced-motion rules. |
| `content/types.ts` | Typed contracts for every content module. |
| `content/lighthouse.ts` | The five repair stages and the districts revealed by the beam. |
| `content/districts.ts` | The eight districts, map positions, themes, companion and mini-game links. |
| `content/quests/*.ts` | 24 stories, three per district. Each has 5 beats with branching options. |
| `content/collectibles.ts` | 24 light notes, 12 companions and badges. |
| `content/minigames.ts` | Mini-game metadata (the playable components are in `components/minigames/`). |
| `content/toolkit.ts` | Unlockable, non-clinical tips. |
| `content/regions/*.ts` | Local configuration data (currently unused by the UI). |
| `lib/progress.ts` | Pure unlock, milestone, lighthouse and stamp logic. No React. |
| `store/game-store.ts` | Zustand store with `persist`, versioned key and migrations. |
| `components/` | Map, lighthouse art, portraits, header/footer, reward toast and mini-games. |
| `tests/unit/` | Vitest logic and content-integrity checks. |
| `tests/e2e/` | Playwright journeys. |
| `CONTENT_REVIEW.md` | Open questions and items needing specialist review. |

Routes: `/`, `/map`, `/lighthouse`, `/garden` (redirect), `/district/[slug]`, `/quest/[id]`, `/minigame/[slug]`, `/collection`, `/passport`, `/toolkit`, `/journal`, `/educators`, `/educators/quest/[id]`, `/about`, `/settings`.

---

## Editing content

Writers can add content without touching components.

### Add a story

1. Create or edit a file in `content/quests/` exporting `Quest[]`.
2. Use the `Quest` type from `content/types.ts`. Add the quest to the array in `content/quests/index.ts`.
3. Give it 3–5 beats and 3–4 options per beat. Option `id`s must be unique. Use `nextBeatId` to branch; omit it on the final beat to finish the story.
4. Add a `noteId` from `content/collectibles.ts` and a `learningGoal` plus `educatorNotes`.
5. Run `npm test` — the content-integrity tests check counts, branches, feedback labels, sentence length and banned language.

Feedback `kind` maps to on-screen labels:

- `supportive` → **Supportive** (and one lighthouse repair)
- `could-be-more-supportive` → **Could be more supportive**
- `tricky` → **A tricky one**

Option order is rotated per beat at runtime, so a supportive answer is not always in the same place.

### Add a mini-game

1. Add metadata to `content/minigames.ts`.
2. Add a component in `components/minigames/` using `MiniGameProps` from `components/minigames/types.ts`.
3. Register it in `components/minigames/registry.ts` (lazy-loaded). Always provide a visible Finish button so keyboard users can complete it.

### Add a district, light note or companion

Edit `content/districts.ts` or `content/collectibles.ts`. The map, lighthouse reveal rules, collection and passport derive from these arrays. District stamps count its quests plus its mini-games.

### Change the lighthouse pacing

Edit the `threshold` values in `content/lighthouse.ts`, then update the table in this README and re-run the unit tests. Keep thresholds reachable using only the districts visible before the beam stage.

### Content rules (do not break these)

- Never show a mental-health score, rating, meter, personality type or diagnostic label. Lighthouse repairs count learning choices only.
- Feedback explains why a choice helps or lands differently. Never shame the player, never label a character, never promise an outcome.
- Never include method, means, dose or lethality information about self-harm, suicide, substances or eating.
- Feedback on safety-themed scenarios stays non-clinical and does not promise an outcome.
- Footer disclaimer appears on every page.
- Flag uncertainty in `CONTENT_REVIEW.md` rather than silently deciding.

---

## State, privacy and storage

- Zustand + `persist` stores everything under the versioned localStorage key `little-steps:save`.
- Access is wrapped in try/catch (`lib/storage.ts`). If storage is blocked, the game runs in memory for the session.
- `migrateSave()` in `store/game-store.ts` handles older/corrupt saves; add cases there for future schema versions.
- No accounts, analytics, trackers or third-party calls. Fonts (Google Fonts) are the only external request.
- The optional journal is local-only: text, a word for the day and an optional drawing. Nothing is analysed or sent.
- `/settings` exports the save as JSON and erases everything with confirmation.

---

## Accessibility

- Semantic HTML, skip link, keyboard access to all interactions including mini-games (tap/arrow-key alternatives to dragging).
- Visible focus rings, 44px+ hit targets, `aria-live` feedback, focus management in dialogs.
- Neo-brutalist light/dark themes via high-contrast CSS variables, following `prefers-color-scheme` with a manual toggle.
- Dyslexia-friendly font toggle (Atkinson Hyperlegible), larger-text toggle and reduced-motion toggle; `prefers-reduced-motion` is respected.
- Sound is off by default, purely decorative, and every sound has a text equivalent on screen.

## Before classroom use

See `CONTENT_REVIEW.md`. It lists open questions and recommendations for clinician / school counsellor / youth wellbeing specialist review. Do not treat the game as a substitute for local safeguarding procedures.
