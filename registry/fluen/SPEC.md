# Motion specs

Terms come from the animation-vocabulary glossary, trimmed to plain statements. Shared curve: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`. Only `transform` and `opacity` animate.

## magnetic-button

- **Hover effect**: visual change when the cursor moves over an element.
- **Translate**: move an element along the X or Y axis.
- **Spring**: motion driven by physics (tension, mass, damping) rather than a set duration.
- **Interruptible animation**: an animation that can be smoothly redirected mid-flight instead of finishing first.
- **Press / Tap feedback**: a subtle scale-down when an element is clicked.

Spec:
- Active within 80px of the button edge, fine pointers only.
- Follow and return: translate toward the cursor, at most 0.3 of the offset and capped at 10px. Both run on one spring (duration 500ms, bounce 0.2), so it keeps its velocity when the cursor changes direction.
- Press: scale 0.97. Press takes 160ms, release takes 120ms.
- Reduced motion: no translate. Press dims opacity to 0.8 instead of scaling.

## blur-navigation

- **Slide in**: element enters by sliding in from off-screen (left, right, top, or bottom).
- **Direction-aware transition**: content slides one way going forward and the opposite way going back.
- **Blur**: a blur filter used to soften an element or mask tiny imperfections. Here it is applied as a static backdrop, not animated.

Spec:
- Sticky bar with `backdrop-filter: blur(12px)`.
- Scrolling down past 64px slides it up by `translateY(-100%)` in 200ms ease-out. Scrolling up brings it back in 240ms.
- The bottom border fades in (opacity, 150ms) once the page has scrolled.
- It stays shown while it holds focus.
- Reduced motion: never hides. The border still fades.

## text-reveal

- **Scroll reveal**: elements fade or slide into place as they enter the viewport.
- **Stagger**: animate several items one after another with a small delay between each, creating a cascade.

Spec:
- Each word fades and moves up 0.4em in 300ms ease-out.
- Stagger is 40ms per word, capped at 400ms total. Plays once, when 20% of the element is visible.
- Screen readers get the full sentence once. The animated words are `aria-hidden`.
- Without JS or a supporting browser, the text shows plainly.
- Reduced motion: no animation. The text shows plainly. The hidden start state is only added by the script after it loads, so without JS the text also shows plainly.

## ticker-row

- **Marquee**: text or content that scrolls continuously in a loop.
- **Linear**: constant speed. Avoid for UI; reserve for spinners or marquees.

Spec:
- Translates by -50% over a duplicated, `aria-hidden` track, at a constant 40px/s.
- Pauses on hover, on focus-within, when offscreen and via a visible pause button.
- Reduced motion: no animation. The row scrolls horizontally by hand. While more is hidden to the right, the right edge fades and a "Scroll →" hint shows.

## focus-input

- **Origin-aware animation**: an element animates out of its trigger, instead of from its own center.
- **Transform origin**: the anchor point a scale or rotation grows or spins from.
- **Scale**: make an element bigger or smaller (here `scaleX` on the underline).

Spec:
- The underline scales from 0.2 to 1 and fades in, 220ms ease-out.
- It grows from where the field was clicked. Keyboard focus grows it from the start edge.
- Blur: it shrinks back faster, in 150ms.
- Reduced motion: the underline fades in at full width (opacity, 150ms).
