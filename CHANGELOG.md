# FindBack change log

## Cinematic item-card transformation

### Files changed

- `index.html` loads `3D/item-cards-3d.css` and `3D/item-cards-3d.js` after the existing global styles and app scripts.
- `app.js` calls `FindBackItemCards3D.refresh()` after rendering the existing item cards. The app remains the source of truth for card content and behavior.
- `3D/item-cards-3d.js` adds the card choreography, SVG connector drawing, responsive choices, reduced-motion fallback, and teardown/rebuild behavior.
- `3D/item-cards-3d.css` adds glass depth, connector styling, and compact layout/reduced-motion rules.

### Animation phases

1. **Reveal:** cards start at varied offsets, depths, rotations, and opacity, then reveal in sequence.
2. **Rounded 3D formation:** the cards gain a restrained Z-depth and scale, with no bounce.
3. **Connected formation:** an SVG path is built through the centers of the actual visible cards and its dash offset is scrubbed to draw the connection progressively.
4. **Final layout:** cards settle back into the existing responsive CSS grid and the connector recedes.

The cards retain their existing order and markup. Search, category/location/status filters, sorting, item details, AI-match links, and claim actions remain owned by `app.js` and use the real item records.

### GSAP and ScrollTrigger

The new module uses the existing GSAP 3.12.5 and ScrollTrigger script tags. It does not load or register another GSAP copy. A scoped GSAP context is reverted before each refresh, which removes the previous trigger, restores card styles, and removes the old SVG. Refreshes occur after feed renders and on viewport changes. Scrolling is scrubbed naturally; the page is not pinned or hijacked.

### Accessibility, responsiveness, and performance

- With `prefers-reduced-motion: reduce`, the module leaves cards static, visible, and without connectors.
- Connector SVG is decorative and hidden from assistive technology; cards retain their existing semantic content and controls.
- Mobile reduces glass blur and animation overhead; card positions always settle to the original one-column/two-column CSS grid.
- Only transform/opacity are animated. Rendering/filtering behavior does not depend on animation support.
- Call `window.FindBackItemCards3D.refresh()` after changing card markup. Call `.destroy()` when removing the feed view permanently.

### Customization

Adjust `directions` in `3D/item-cards-3d.js` to change initial scatter offsets and rotations. Change the `timeline` stage positions/durations to tune pacing. Change `.item-cards-3d-path` color, width, and glow in `3D/item-cards-3d.css`. The scroll start is `top 82%`; the scrub distance is based on viewport height and number of rendered cards.

### Limitations

- ScrollTrigger requires the existing CDN-loaded GSAP scripts and network access; without them, cards remain in the normal grid.
- Connector paths follow card centers in DOM order and may cross on dense or multi-row layouts. They are recalculated on refresh/resize but intentionally remain a visual accent rather than a separate navigation system.
- This archive has no package manifest or automated build pipeline.
