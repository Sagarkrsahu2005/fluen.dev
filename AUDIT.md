# Fluen audit (Step 1)

Branch: `cleanup-slop`. No code was changed in this step. Line numbers refer to the baseline commit `5f35d36`. The CSS files are minified, so many rules sit on a few very long lines. CSS references give the line and the selector.

No browser automation is installed, so the break-ui and motion findings come from reading the code and CSS. No pages were rendered. Each row says whether it was checked visually or inferred.

## Step 0: skills

| Skill | Status |
| --- | --- |
| emil-design-eng | Available, used below |
| remove-animations | Available, used below |
| break-ui | Available, used below |
| animate | Available (Step 4) |
| animation-vocabulary | Available (Step 4) |
| choreograph | Installed (Step 4) |
| stageshow | Available (Step 5). License checked, see the end of this file |
| **review-animations** | **Not invocable by me.** The project has it in `.claude/skills/review-animations/`, but its frontmatter sets `disable-model-invocation: true`, so the Skill tool won't load it for me. I read its `SKILL.md` and `STANDARDS.md` as files and applied the standards by hand. You can run it yourself with `/review-animations`. |

Per your safety rules, I did not open the URLs in the skill files (aiforui.dev, emilkowal.ski, easing.dev, easings.co). All curve and duration values below come from `.claude/skills/review-animations/STANDARDS.md`.

---

## 1. review-animations: every animation in the repo

*Skill: review-animations (standards applied by hand from its local SKILL.md and STANDARDS.md, see Step 0).*

### Findings table

| # | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| 1 | `components/marketplace.tsx:56` (card + hero iframe CSS) | `.orbit-scene i { animation: spin 17s linear infinite }`, `.orbit-scene b { animation: morph 4s ease-in-out infinite }` | Delete. Static preview, or the real component once it exists | Decorative infinite loop. It runs in every card on the gallery, so 8+ loops play at once. No purpose (Standard 1). |
| 2 | `components/marketplace.tsx:56` | `.bar-scene span { animation: bars 1.5s ease-in-out infinite alternate }` | Delete | Decorative loop that looks like live data but isn't (Standard 1, functional-data rule). |
| 3 | `components/item-detail.tsx:24` | Same `spin` / `float` / `bars` loops in the detail preview | Delete. The preview should render the real component | Same as 1 and 2. |
| 4 | `components/item-detail.tsx:24` | `.button:hover,.button:focus-visible { transform: translate3d(0,-4px,0) rotateX(7deg) rotateY(-8deg) scale(1.03) }`, `transition: transform .22s cubic-bezier(.2,.8,.2,1)` | Replace with the real magnetic button (Step 4). If kept: gate behind `@media (hover: hover) and (pointer: fine)` and use `var(--ease-out)` | Ungated hover motion (Standard 8). It also shows a different effect from the code it advertises. |
| 5 | `app/marketplace.css:5` `.item-preview-frame` | `transition: width .25s` | Remove the transition. Switch width instantly | Animates a layout property (Standard 7). The Mobile/Desktop toggle is a tool control, and an instant switch is clearer. |
| 6 | `app/marketplace.css:2` `.market-primary-button` | `transition: transform .2s, background .2s` (default `ease`), `:hover { transform: translateY(-1px) }`, no `:active` | `transition: transform 160ms var(--ease-out), background-color 150ms ease`, hover lift removed, `:active { transform: scale(0.97) }` | Ungated hover lift (Standard 8), weak built-in easing (Standard 3), no press feedback. |
| 7 | `app/marketplace.css:2` `.copy-install` | `opacity:0; transform: translateY(-3px); transition: opacity .18s, transform .18s` revealed on card hover | Opacity only, 150ms. Or always visible (see emil-design-eng #6) | Tens-per-day hover. The slide adds nothing (remove-animations: reduce). |
| 8 | `app/marketplace.css:22-23` `.bento-tile` | `opacity:0; transform: translateY(16px); transition: opacity 600ms, transform 600ms` on scroll | One reveal per container, 250–300ms `var(--ease-out)`, 8px, 30–80ms stagger (choreograph) | Over 300ms. Seven separate reveals, one per tile. The hidden start state leaves tiles invisible if JS fails. |
| 9 | `components/fluen-bento.tsx:43` | `{visible ? children : null}`: tile content isn't rendered until scrolled into view | Always render. Animate only opacity and transform | The demo content is missing from server HTML and for no-JS visitors. |
| 10 | `app/marketplace.css:31-32` `.bento-demo` | `:hover { transform: scale(1.005) }` over 550ms | Delete | Can't be seen at 1.005. Also over budget and ungated. |
| 11 | `app/marketplace.css:36-50` gallery cards and badge | `bento-card-back/mid/front`, `bento-badge-in`: 12s `ease-in-out infinite` | Delete | Decorative loop (Standard 1). |
| 12 | `app/marketplace.css:34,56-60,69,76,80` | Hover and focus change `animation-duration` (12s→7s, 4.8s→2.4s, 6s→3s, 3.4s→1.3s, 12s→5s) | Delete with the loops | Changing the duration mid-run makes the animation jump to a new progress point on hover. That breaks the feel (Standard 6). |
| 13 | `app/marketplace.css:56,61` `.bento-command-line>span` | `@keyframes bento-type { width: 0 → … }`, `steps(30)`, 4.8s infinite | Static, or a one-time `clip-path: inset(0 100% 0 0)` → `inset(0)` reveal | Animates `width`, a layout property (Standard 7). Infinite loop. |
| 14 | `app/marketplace.css:57-63` | `bento-check`, `bento-result`: 4.8s `ease infinite` | Delete (one-time if kept) | Loop. |
| 15 | `app/marketplace.css:66-70` `.bento-theme-card` | `bento-theme-cycle` 6s infinite crossfade | Delete | Loop, and the content is invented (see 2b). |
| 16 | `components/fluen-bento.tsx:88` | SVG `<animateMotion dur="3.4s" repeatCount="indefinite">` | Delete | Loop. **The reduced-motion rules don't stop it**: SMIL ignores CSS `animation-*` overrides, so it keeps moving for users who asked for less motion (Standard 8). |
| 17 | `app/marketplace.css:75` `.motion-curve` | `transition: opacity 450ms` curve swap on hover | Delete with the tile | Over 300ms and ungated. |
| 18 | `app/marketplace.css:80-81` | `bento-skill-scroll` 12s linear infinite | Delete | Loop. |
| 19 | `app/marketplace.css:83-85` `.bento-template-sheet` | Hover rotate ±15°, translate, 600ms | Delete with the tile | Ungated hover (Standard 8), over 300ms. |
| 20 | `app/globals.css:15-16` | `.hero-orbit` (`orbit-spin` 19–32s infinite), `.hero-core` (`core-drift`), `.button-primary:hover translateY(-2px)` | Delete (dead CSS, see 4) | Not used by any component. Keyframes still ship. |
| 21 | `app/globals.css:2` | `@import 'tw-animate-css'` | Remove the import (dependency removal needs your OK) | No `animate-*` class is used anywhere. |
| 22 | `components/ui/button.tsx:6` | `transition-all`, `active:translate-y-px` | Delete the file (unused, third-party, see 2d) | `transition: all` (escalation trigger). |
| 23 | `app/globals.css:28`, `app/marketplace.css:12` | Reduced motion: `*{animation-duration:.01ms; transition-duration:.01ms}` | Per-element: keep opacity and colour, drop movement | Turns everything off, including opacity fades that help (Standard 8: "gentler, not zero"). Minor. |
| 24 | `app/globals.css:11` | `html { scroll-behavior: smooth }` | Keep | Docs anchor jumps. Reduced motion is handled. |

### Verdict

1. **Feel-breaking regressions.** Hover changes `animation-duration` mid-loop (12), which makes it jump. Ungated hover transforms on the primary button, preview button and template sheets (4, 6, 19).
2. **Missed simplifications.** Eleven decorative infinite loops across cards, detail previews and bento (1–3, 11, 13–16, 18, 20). An imperceptible scale (10).
3. **Performance.** `width` animated in two places (5, 13). Up to 8 looping iframes on the home page and one per item on the gallery.
4. **Interruptibility and timing.** 450–700ms UI transitions (8, 17, 19). Bento reveal over 300ms with no stagger.
5. **Accessibility.** SMIL loop ignores reduced motion (16). Hover isn't gated anywhere.

What already passes: the command palette and mobile menu have no open or close animation, which is correct for keyboard-triggered surfaces. Nav link colour transitions use 200ms `ease`, which is fine for colour.

**Decision: Block.**

---

## 2. remove-animations: what to delete

*Skill: remove-animations. Audit only; nothing deleted yet.*

### Part 1: to delete or reduce in Step 2

| # | Location | Was | Verdict | Deciding branch |
| --- | --- | --- | --- | --- |
| 1 | `app/marketplace.css:2` `.copy-install` | Slide + fade on every card hover | Reduce → opacity 150ms | Tens/day hover |
| 2 | `app/marketplace.css:2` `.market-primary-button:hover` | translateY(-1px) | Reduce → background colour only | Tens/day hover |
| 3 | `components/marketplace.tsx:56` card iframes | orbit spin, morph, bars loops | Delete | No purpose, not rare |
| 4 | `components/item-detail.tsx:24` | spin, float, bars loops, 3D hover tilt | Delete | No purpose |
| 5 | `app/marketplace.css:5` | `width` transition on preview frame | Delete | Tool control, no purpose |
| 6 | `app/marketplace.css:34-85` | All seven bento loops, hover speed-ups, hover scale, template fan-out, curve swap | Delete | No purpose (marketing latitude covers one reveal, not loops) |
| 7 | `components/fluen-bento.tsx:88` | SMIL `animateMotion` | Delete | No purpose, ignores reduced motion |
| 8 | `app/marketplace.css:22` bento reveal | 7 separate 600ms reveals | Reduce → one container reveal, ≤300ms, staggered | Over budget |
| 9 | `app/globals.css:13-24` | Dead `orbit-spin`, `core-drift`, hover transforms | Delete (orphaned) | Cleanup |

Hazards to handle when deleting:
- `.bento-tile` starts at `opacity:0`. Its start state has to go with its transition.
- `{visible ? children : null}` gates rendering on the observer.
- `.bento-command-line>span` starts at `width:0`, so the text would stay hidden without its keyframe.
- `.bento-command-check` and `.bento-command-result` start at `opacity:0`.
- `.theme-card-light` starts at `opacity:0`.

No `setTimeout` is tied to an animation duration. The copy-button timers reset a "Copied" label and aren't motion.

### Part 2: kept

- `.market-header nav a` colour 200ms: feedback, cheap, colour only.
- Command palette with no animation: already correct.
- `html{scroll-behavior:smooth}`: spatial context for in-page anchors. Reduced motion handled.

### Part 3: cleanup to follow
- Drop the `@keyframes` spin, morph, float, bars, orbit-spin, core-drift and all `bento-*` keyframes.
- Remove the `tw-animate-css` import and propose removing the dependency.
- Delete `components/ui/button.tsx`.

The interface is heavily over-animated for a component catalogue: almost everything on the home page loops. Hover feel on real devices still needs a human check after Step 2.

---

## 3. break-ui: worst-case data

*Skill: break-ui. Audit only: no fixture or toggle was added (you asked me not to change code). Values come from the schema in `v0-cms.config.ts`, which sets **no max length** on `title`, `description`, `category` or `tags`. That gap is a finding in itself.*

Worst-case values used:
- Title: `Internationalised Date-Range Picker With Keyboard Shortcuts` (58 chars).
- Category: `Data visualisation & dashboards`.
- Description: 280 chars.
- Lists: 0 items, 1 item, 140 items.
- Viewport: 360px.

| # | Severity | Surface / field | Worst case | What happens | Fix | Checked |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Broken** | Home hero, `marketplace.tsx:109` | 0 entries | `Preview entry={featured[0] \|\| entries[0]}` passes `undefined`, then `entry.preview` throws and the home page crashes | Render the hero without a preview when the list is empty | Inferred (code path certain) |
| 2 | **Broken** | Gallery, `marketplace.tsx:142` | 140 items | Renders 140 sandboxed iframes, each with looping CSS animations. Heavy memory and CPU, likely jank on phones | Static previews or `loading="lazy"` on iframes, plus pagination at 24 | Inferred |
| 3 | **Broken** | Item title, `marketplace.css:5` `.item-title-row h1` (42px at ≤420px, `letter-spacing:-.07em`) | 58-char title with a long word | No `overflow-wrap`. Long words at 42px serif overflow the 336px content box at 360px and cause horizontal scroll | `overflow-wrap: anywhere; text-wrap: balance` on h1 | Inferred |
| 4 | **Broken** | Breadcrumb, `item-detail.tsx:38`, `.item-breadcrumb` (flex, no wrap) | Long category + title in uppercase | Runs off the right edge at 360px | `flex-wrap: wrap; min-width:0`, truncate the last crumb in the middle | Inferred |
| 5 | **Broken** | Command palette, `marketplace.tsx:68,81` | 140 items, query "a" | `.slice(0, 8)` hides the rest with no "8 of 96" note. Footer says "Navigate with your keyboard", but the listbox has no arrow-key handling or `aria-activedescendant`: only Tab works | Real arrow-key navigation with an active option, a result count, and honest footer text | Inferred (code) |
| 6 | Ugly | Product card, `marketplace.css:2` `.product-card-meta>div` | 58-char title | Text column has no `min-width:0`, so a long word pushes the badge. Titles and descriptions aren't clamped, so card heights in a row differ | `min-width:0` on the text column, `line-clamp: 2` on the description, full text in `title` | Inferred |
| 7 | Ugly | Product card at 360px (`.product-grid` stays 2 columns down to 360) | Any | Cards are ~163px wide, the description is 9px and the footer 7px: below legible size. `.copy-install` is always visible on mobile and covers the top of a 140px preview | 1 column under 480px, minimum 11px text | Inferred |
| 8 | Ugly | Gallery count, `marketplace.tsx:142` | 1 result | "1 items" | `Intl.PluralRules` | Certain |
| 9 | Ugly | Empty gallery, `marketplace.tsx:99` | 0 matches | "No items found. Try adjusting your filters." with no reset button | Add a "Clear filters" button | Certain |
| 10 | Ugly | Command results grid, `marketplace.css:3` | Long title | `grid-template-columns: 1fr auto 16px`: `1fr` without `minmax(0,…)` lets a long title overflow at 360px | `minmax(0,1fr)` and `overflow-wrap:anywhere` | Inferred |
| 11 | Fragile | Category filter, `marketplace.tsx:30,119-129` | Category "Data visualisation" | `categoryFor()` guesses categories from substrings in title and tags, and falls back to "Backgrounds". Unrelated items get filed under Backgrounds. The schema already has `category` | Filter on `entry.category` | Certain |
| 12 | Fragile | "New this week", `marketplace.tsx:108,112` | No `date` on any entry | Sorts by empty strings, so it shows arbitrary items under a false label | Remove the section, or require `date` | Certain |
| 13 | Fragile | Schema, `v0-cms.config.ts` | Any | No `.max()` on title, description, category or tags | Add limits (e.g. title 60, description 160) | Certain |
| 14 | Fragile | Account dashboard avatar, `account-dashboard.tsx:18` | Any user | Hard-coded "F" | Derive initials, or remove until auth exists | Certain |

**Decisions for you:**
- Long item titles: wrap (recommended, because titles identify the item) or truncate?
- Gallery at 100+ items: pagination at 24 (recommended, it's simpler and static-friendly) or infinite scroll?

**What held up:**
- Pricing at 360px: plans stack, and the comparison table scrolls inside `.comparison-table-wrap`.
- The install command scrolls horizontally (`overflow:auto; white-space:nowrap`).
- `.item-meta-grid` drops to 1 column at ≤420px.
- The account dashboard nav scrolls horizontally.
- The auth form uses full-width inputs.
- The mobile header hides "Search" text and the Account link.
- The command input has `min-width:0`.

---

## 4. emil-design-eng: generic or inconsistent details

*Skill: emil-design-eng.*

| # | Before | After | Why |
| --- | --- | --- | --- |
| 1 | Every page uses one template: `market-overline` dot + numbered eyebrow + huge serif headline with an italic lime `<em>` last word ("Fluent in *motion.*", "Pick your *pace.*", "Build with *intention.*", "Good work starts *here.*") | Use the serif display style once (home). Inner pages get a plain h1 that names the page | One repeated formula is what makes the site look generated. |
| 2 | Lime appears as `#c5ee67` (previews, bento, magnetic button), `#BEF264` (token), and `#d3f28d` / `#d6f792` (hovers) | Only `var(--accent)` = `#BEF264`, plus one hover token | Brand says #BEF264. The off-brand lime is visible side by side. |
| 3 | About 15 near-identical greys hard-coded (`#95968e #a5a69e #999a92 #91928a #9b9c94 #a0a199 #8d8e86 #777870 #82837b …`) | 3 text tokens: `--fg`, `--fg-muted`, `--fg-subtle` | Unintended variance. |
| 4 | Text sizes 7, 8, 9, 10, 11px across labels and body (`.product-card-bottom` 7px mobile, `.account-panel` 10px) | Minimum 11px mono labels, 13–14px body. A 5-step scale | Too small to read. It looks dense rather than designed. |
| 5 | Corner radii: bento 22px, gallery mock cards 15px, theme card 13px, magnetic button 6px, template sheet 4px, product cards and buttons 0 | Pick one (0 matches the editorial style), with an explicit exception for the bento frame | Inconsistent shape language. |
| 6 | Copy-install button hidden until hover (`.copy-install{opacity:0}`) | Always visible, quiet secondary style | The primary action can't be found by touch or by mouse users who don't hover. |
| 7 | No `:active` state on any button | `transform: scale(0.97)`, 160ms `var(--ease-out)` | Press feedback. |
| 8 | Focus: `.command-results>a:focus-visible{outline:0}` (background only), `.bento-skill-top button:focus-visible{outline:none}`, inputs `outline:0` | 2px `var(--accent)` ring with offset on every interactive element | The focus ring disappears on a dark background. |
| 9 | Two copies of the preview markup that don't match (`marketplace.tsx:40-50` vs `item-detail.tsx:10-18`): card shows "Move forward ↗", detail shows "Magnetic Button ↗" | Previews render the real component | The gallery shows something different from the detail page. |
| 10 | `preview: "button"` used for Blur Navigation and Focus Input | Each item previews itself | A navigation bar shown as a button is misleading. |
| 11 | Locked code panel shows blurred fake code (`AnimatedLayer`) (`item-detail.tsx:42`) | Plain text: "Source is in the Pro plan. Pro delivery is not enabled yet." | The blurred code doesn't exist. |
| 12 | Empty account panels: four cards each saying "not connected" | One line stating that accounts are not built yet. Drop the dashboard preview | Four empty states for one fact. |
| 13 | "Get Pro" in the header on every page, but no payment exists | Remove from the header until billing works | The main call to action leads nowhere. |
| 14 | Dead code: `globals.css:13-24` (old landing page: `.hero-orbit`, `.entry-row`, `.modal-backdrop`, `.desktop-nav`, …), `AccountHeader` (`account-dashboard.tsx:22`), `components/item-actions.tsx`, `public/placeholder*` (5 files) | Delete | Unused weight and confusion. |

---

## 5a. Vague or filler copy (states no fact)

| File | Text |
| --- | --- |
| `app/layout.tsx:13,18,22,26` and `public/manifest.webmanifest` | "Fluen — Fluent in motion", "A living library of considered UI. Made to move your work forward." |
| `app/page.tsx:5` | "Fluen — Fluent in motion" |
| `app/components/page.tsx:5` | "considered React UI components" |
| `app/skills/page.tsx:5` | "for more thoughtful interface work" |
| `app/templates/page.tsx:5` | "Thoughtful full-page templates, ready to make your own." |
| `components/marketplace.tsx:109` | "THE FLUEN UI MARKETPLACE", "Fluent in motion.", "Production-ready components, built to move with your product." (false: see 5c) |
| `components/marketplace.tsx:140` | "Browse, preview, and install the building blocks." / "Complete starting points for your next launch." / "Reusable guidance for your coding agents." |
| `components/marketplace.tsx:146` | "MORE ROOM TO BUILD", "Start free. Go further.", "Keep the core open. Upgrade when the work calls for more." |
| `components/marketplace.tsx:150`, `item-detail.tsx:49`, `account-dashboard.tsx:26`, `docs/page.tsx:15`, `pricing/page.tsx:31` | Footer: "Tools for thoughtful interfaces." (5 copies) |
| `components/fluen-bento.tsx:131-141` | "A SMALLER, MORE CONSIDERED TOOLKIT", "Good interfaces have a feeling.", "Feel every detail before it reaches your product.", "Thoughtful building blocks, right where you work.", "Motion that respects you", "A little movement, tuned to feel just right.", "Give your coding agent a more considered eye.", "A complete canvas, ready for your next idea.", "A public, inspectable catalog for your tools." |
| `components/fluen-bento.tsx:74-75,117` | "Made to move.", "THOUGHTFUL STARTING POINTS" |
| `app/docs/page.tsx:15` | "Build with intention." |
| `app/pricing/page.tsx:12-14,31` | "A useful starting toolkit.", "More room for active projects.", "Buy once. Keep building.", "Pick your pace.", "MOST ROOM", "Good to know" |
| `components/item-detail.tsx:46` | "Make it yours.", "KEEP BUILDING" |
| `components/account-dashboard.tsx:18-19` | "YOUR FLUEN WORKSPACE", "Good work starts here.", "Make it yours.", "Keep your work together.", "Your workspace." |
| `.v0-cms/registry/*.md` (all 16) | e.g. "A considered floating navigation with a soft edge.", "A finely tuned field with calm, deliberate focus feedback.", "An expressive display lockup for ideas that deserve space.", "A tiny animated mark with a little gravitational pull.", "A measured pulse for activity, progress, and momentum." |
| Em dashes in copy | `layout.tsx:13,17,18,22,25,26`, title template `'%s — Fluen'`, `components/[slug]/page.tsx:12-13`, "FIELD NOTE — 04", CSS `content:'—'` bullets (`marketplace.css:8`) |

**Phrases from your delete list:**
- Found: "Build with intention." (`docs/page.tsx:15`, close to "Built with intention.").
- Found a close variant: "Good interfaces have a feeling." (`fluen-bento.tsx:132`, close to "Good interfaces have good timing").
- Not found anywhere in the repo: "Make something matter", "One good place to start", "Not just components. Composition.", "Things that feel right", "Start with a little more feeling".
- False positives skipped: "frontmatter" and "intentionally" in README.

## 5b. Invented content

| File | What | Why it's invented |
| --- | --- | --- |
| `.v0-cms/registry/*.md` `installCount` | 1840, 1260, 980, 870, 735, 690, 610, 525, 420, 390, 355, 288 | Nothing counts installs. The CLI and `/api/registry` record nothing. Shown at `marketplace.tsx:91` ("1,840 installs") and `item-detail.tsx:47`. |
| `marketplace.tsx:111-114` | Eyebrows "01 / THE LIBRARY" … "05 / FOR YOUR AGENTS" | Decorative numbering |
| `fluen-bento.tsx:135-141` | "01 / THE LIBRARY" … "07 / OPEN SOURCE" | Decorative numbering |
| `marketplace.tsx:41-49`, `item-detail.tsx:11-17` | "ORBIT / 01", "FIELD NOTE — 04", "LIVE SIGNAL / 06", "01 / INTRODUCING", "01 / FIELD NOTES", "02 / OPEN STUDIO" | Decorative numbering |
| `fluen-bento.tsx:56-58,114-116` | "01 / ORBIT", "02 / BUTTON", "03 / TYPE", "STORY / 01", "STUDIO / 02", "FOLIO / 03" | Decorative numbering |
| `fluen-bento.tsx:90` | "EASE OUT / 420ms" | The dot loops over 3.4s. 420ms describes nothing on the page. |
| `fluen-bento.tsx:122-126` | Registry JSON `"name":"fluen-registry","version":"1.0.0"`, items `magnetic-button, orbit-badge, soft-geometry-card`, status `200` | The real endpoint returns `"name":"fluen"`, no version, and a different item list. Two of the three are title cards. |
| `fluen-bento.tsx:67-68`, `item-detail.tsx:33` | `npx fluen add magnetic-button` → "Added to your project" | The `fluen` CLI is not published to npm (README: "once published"), so this command fails today. |
| `fluen-bento.tsx:73-77` | "Dark and light" theme tile | The site and the components are dark-only. Nothing ships a light theme. |
| `fluen-bento.tsx:99-110` | `interface-craft` SKILL.md | No such skill exists in the registry. |
| `marketplace.tsx:109` | "LIVE / {title}" under the hero preview | It's a hand-made iframe mock-up, not the component. |
| `marketplace.tsx:112` | "New this week" | No entry has a date. |
| `item-detail.tsx:42` | Blurred fake source code | Code that doesn't exist |
| `pricing/page.tsx:10-27`, `marketplace.tsx:146` | ₹499/month, ₹9,999 lifetime, "7-day trial", "Private installs", "Future library additions", "Early feature access" | Billing, trials, private installs and Pro delivery don't exist. **Decision needed:** are these real planned prices? |
| — | "60 FPS", "Issue 001 / 2026", "FIG. 01" | **Not present** in this repo. |

## 5c. Placeholder components (title card only, no behaviour)

13 of 16 registry entries ship the same code: a `<section>` holding the title and description text.

| Slug | Type | Free | In `/api/registry` today? |
| --- | --- | --- | --- |
| draggable-cursor | component | yes | **yes** |
| editorial-heading | component | yes | **yes** |
| focus-input | component | yes | **yes** |
| kinetic-hero | component | yes | **yes** |
| orbit-badge | component | yes | **yes** |
| signal-bars | component | yes | **yes** |
| soft-geometry-card | component | yes | **yes** |
| story-stack | component | yes | **yes** |
| blur-navigation | component | no | no (Pro) |
| reveal-list | component | no | no (Pro) |
| ticker-row | component | no | no (Pro) |
| atlas-notes | template | no | no |
| folio-studio | template | no | no |

`npx shadcn add` currently installs 8 placeholder files as if they were components. They import `cn` from `@/lib/utils` but declare no dependency on it, so they also fail in a project without that file.

Real content:
- `magnetic-button`: working code, but see 5d.
- `component-systems`, `interface-critic`, `motion-director`: real SKILL.md text. Fine to keep, but their descriptions need rewriting.

Removing both templates empties the Templates page. **Decision needed:** mark Templates "Coming soon" in the nav, or hide the page?

## 5d. Third-party code and licences

| Item | Origin | Licence | Licence text in repo? | Action |
| --- | --- | --- | --- | --- |
| `components/ui/button.tsx` | shadcn/ui ("base-nova" style), generated by the shadcn CLI | MIT | **No** | Unused. Delete (your rule: no licence text means remove). |
| `magnetic-button` code (`.v0-cms/registry/magnetic-button.md`) | Marked "Fluen original". It's the widely published magnetic button with CSS variables and 3D tilt. I can't verify who wrote it. | Unknown | — | Replace with the version written from scratch in Step 4. Don't keep it under an "original" label. |
| `.agents/`, `.claude/`, `.devin/`, `.windsurf/`, `skills/` (5 identical copies) | `emilkowalski/skills` (per `skills-lock.json`) | Not stated | **No** | Dev tooling, not shipped by the site, but committed. **Decision needed:** gitignore it, or add the upstream licence. I won't delete it, because it's your tooling and Step 4 uses it. |
| `lib/registry-license.ts:6` | Fluen's own MIT text | MIT | **Truncated** | Missing the "IN NO EVENT SHALL THE AUTHORS…" liability clause. Every installed file gets an incomplete licence. Fix in Step 4. |
| `tw-animate-css`, `shadcn/tailwind.css` (CSS imports) | npm dependencies | MIT | Yes, in node_modules | Not copied code. `tw-animate-css` is unused. Propose dropping it (needs your OK). |
| `@vercel/analytics` | npm dependency | MPL-2.0 | Yes, in node_modules | Not copied code, but it sends page views to Vercel in production. Flagging only. |
| Geist fonts (`next/font/google`) | Vercel | OFL-1.1 | Fetched at build time | Fine. |
| `public/brand/*` | Yours | — | — | Keep (per your instructions). |

## stageshow licence (for Step 5)

I read `~/.claude/skills/stageshow/LICENSE` and `NOTICE.md`.

- **The source is MIT, © 2026 Benji Taylor.** The full MIT text is present.
- NOTICE.md lists material the MIT licence does **not** cover: app icons in `assets/app-icons.ts` (artwork from other apps' bundles), brand SVGs in `kit/brands/` (SVGL MIT, payment-icons Apache-2.0, CC0, and official Linear/Amex/Circle assets), and two CC0 photos. Product names and marks stay with their owners.
- For Step 5 I'd use only its layout approach and write our own markup and CSS. No kit files, icons or brand assets get copied into the repo, so its output needs no attribution. If any stageshow code is copied in as-is, its MIT notice has to come with it.

---

## Decisions needed before Step 2

1. **Pricing**: are ₹499 / ₹9,999 / 7-day trial real plans? If not, I'll replace the pricing page with "Free. Pro is not available yet."
2. **Templates**: both are placeholders. Mark the nav item "Coming soon", or hide the page?
3. **Skills tooling** (`.agents` etc., no licence file): gitignore it, or keep it with a licence?
4. **Dependencies**: OK to remove the unused `tw-animate-css`? Keep `@vercel/analytics`?
5. **Step 4 and Motion**: your example says "React + Motion". The `motion` package isn't installed. I can build all five components with CSS transitions and a few lines of React (0 new dependencies, smaller installs), or add `motion`. Which do you want? I won't install anything without your OK.
6. **`npx shadcn add` test (Step 4.6)** needs `create-next-app` and npm downloads, plus the registry served locally. Confirm that's fine.

Reply **go** (with answers to the above) to start Step 2.
