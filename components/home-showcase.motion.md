# Home showcase bento: motion spec

This is the section between the hero and the Components grid.
Every value comes from `app/globals.css` (`--ease-out`, `--dur-reveal-*`, `--reveal-rise`) or the scripts in `home-showcase.tsx`.
Nothing loops. Each piece of motion plays once, holds its last frame, and turns off under reduced motion.

## 1. Tile entrance

- **Terms:** scroll reveal, then a stagger of fade in plus translate.
- **Trigger:** the tile is 20% in view. It plays once.
- **Which tiles:** only tiles below the fold when the page loads. Tiles already painted are never hidden.
- **Motion:** opacity 0 to 1, and translate Y from 8px to 0. Ease-out `--ease-out`.
- **Duration:** 300ms for tile A (the lead), 280ms for B and C, 260ms for D and E.
- **Stagger:** tiles that enter together start at 0, 70, 120, 160 and 190ms. The gaps shrink.
- **Rule:** one entrance per container. Nothing inside a tile has its own entrance.

## 2. Terminal (tile B)

- **Terms:** typewriter, then a stagger of fade in.
- **Typing:** starts about 360ms after the tile lands. One character every 16ms, varied ±30%.
- **Caret:** solid, never blinking.
- **Output:** each line fades in over 160ms ease-out. They appear at +240ms, +420ms and +90ms, like the real CLI writing its steps.
- **Final frame:** the command, all four output lines, and a new prompt.

## 3. Registry lines (tile C)

- **Terms:** a stagger of colour tweens. This is not an entrance; the lines are already visible.
- **Motion:** the colour goes from muted to accent over 260ms with plain `ease`, since it is a colour change and not an entrance.
- **Timing:** starts 400ms after the tile starts. Gaps between lines are 40, 35, 30 and 25ms.
- **Fill mode:** `both`, so the lines hold the accent.
- **Tiles visible at load:** the lines show the accent from the start.

## 4. Skill card (tile D)

- **Terms:** an arrow cursor move in a shallow arc, timed by distance, then press feedback.
- **Press:** the button scales to 0.97 on press (kit Act `click`).
- **Label:** changes to "Copied", held for 1.5s, the same as the real button, then back to "Copy".
- **Cursor:** fades out 1.2s after it acts.
- **Clipboard:** the scripted click never writes to the clipboard. Only a real click copies.

## 5. Playback

- **Terms:** play once, then hold. Fill mode is forwards.
- **Start:** each scene starts when 35% of its stage is visible.
- **Scrolled away mid-play:** the scene stops and shows its final frame.
- **Replay:** the button restarts the scene by remounting it.

## Reduced motion

- **Term:** reduced motion.
- **Tiles:** no reveal and no colour tween.
- **Scenes:** they show the poster, which is their final frame. The Replay button is hidden.

## Without JavaScript

The server renders every tile in its final frame.
