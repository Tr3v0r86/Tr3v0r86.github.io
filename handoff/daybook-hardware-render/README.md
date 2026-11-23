# Daybook hardware render

A brief for Codex. Paste the prompt below into Codex, opened in this repository (`trevorcardozo-site`) on `main`. Push and deployment are not authorised by this brief.

## What Daybook is, physically

Daybook is the Waveshare ESP32-S3-RLCD-4.2 desk board running TrevOS: a 4.2-inch, 400 x 300, one-bit reflective LCD module bolted to a black stand. It is a board, not a knob or a puck. The page is `/work/daybook/` (entry `daybook` in `content/projects.json`); today it has only simulator screens.

Reference geometry (vendor drawing, millimetres; the drawing itself is copyrighted and lives privately at `personal/repos/esp32-s3-rlcd-4-2/docs/references/dimensions.webp` in Trevor's vault: use it for proportions only, never copy, trace or ship it):

- Front module outline 92.50 x 69.10. Active screen area 84.80 x 63.60, inset 1.50 from the left edge and 2.00 from the bottom; the extra width sits on the right as a dark border strip with a small orange flex-cable tab visible at the right edge.
- The screen is a reflective LCD: a matte, slightly warm grey-green "paper" surface with near-black pixels. No backlight, no glow, no glossy phone glass. It looks lit only by the room.
- Module stack depth 3.75 (glass and panel), then the PCB, then a black rear plate 92.50 x 70.10 with four M2.5 screw heads at the corners (hole spacing 85.50 x 62.10). Total side depth 13.50.
- The black stand clips to the rear plate: two upright side brackets and a foot that holds the screen back at 60 degrees from the desk.
- Rear: speaker grille slots near the top centre, a 2 x 8 female header below them, and a single 18650 cell in a holder across the lower back.
- Bottom edge: three small tactile buttons (PWR, BOOT, KEY) spaced 10 mm apart, about 36 mm from the left. Left side edge: one USB-C port.

## Prompt for Codex

Make one original hardware render of Daybook for its portfolio page and add it as the page's cover.

1. **Build the render, do not paint it.** Model the device from the reference geometry above in a scripted 3D tool you can run here (Blender's Python API with Cycles or EEVEE, or three.js rendered headless). Keep the scene source in `handoff/daybook-hardware-render/scene/` so the render can be regenerated. Simple, correct geometry beats detail: the slab, the screen inset with its right-hand border, the rear plate and screws, the 60 degree stand, the USB-C slot and the three bottom buttons. No Waveshare logo, wordmark or other branding anywhere.
2. **Put the real screen on it.** Map `public/media/daybook-home-1037-1200-14abe3abd1.webp` onto the active area with nearest-neighbour sampling, so the pixels stay crisp, and tint it to read as reflective: paper about `#C4C8BD`, ink about `#1F231E`, matte, no emissive glow.
3. **Shot.** Three-quarter front view from slightly above and to the left, on a plain desk surface in the site's paper tone (`--paper` `#F3F1EC`), soft daylight from upper left and a gentle contact shadow. The screen content must be legible at 960 px wide. Optional second shot: a straight side view showing the 60 degree stand (only if the first is done and clean).
4. **Export.** Render at least 2400 x 1800, then produce hashed webp variants in `public/media/` the way `scripts/media.mjs` does for other entries (for example `daybook-device-{480,960,1600}-<hash>.webp`, 4:3).
5. **Catalog.** In `content/projects.json` make the render the `daybook` cover and move the current Home at 10:37 simulator capture into the gallery as its first item, keeping its caption. Caption the render `Daybook on its stand · 3D render from the board's published dimensions` (12 words or fewer). Alt text describes the device and what its screen shows. Add a `textEquivalent` like the other gallery items. Check `collectionFrame`: use `photo` if the render fills the 8:9 holding frame well, and keep `screen` with its tint if it reads better whole.
6. **Checks.** `npm run check` and `npm run test:e2e` until both are green. Look at `/work/daybook/` at 390 and 1440 wide in the local preview.
7. **Commit locally** as `content: Daybook hardware render`. Do not push or deploy; Trevor releases the site himself after the 24-hour cooling period.

## Honesty rules

- The caption says render, never photo.
- Geometry comes from the published dimensions; do not invent features the board lacks (no bezel logo, no LED, no extra ports, no touch glass).
- Screen content stays the invented simulator capture; never Trevor's real tasks or calendar.
