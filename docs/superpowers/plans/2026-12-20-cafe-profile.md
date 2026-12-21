# Café profile implementation plan

Use subagent-driven-development for independent artwork. Follow [approved design](../specs/2026-12-20-cafe-profile-design.md). Goal is a complete, locally reviewable GitHub profile.

Keep Node 24, standalone SVG, generated HTML picture sources, existing colors, both themes, static alternatives and the 760 / 360 widths. No commits or push. No new runtime dependencies. Check source modules individually before regeneration.

- [x] Project art in scripts/scenes.mjs. Keep illustration({ name, theme, still, screen, mobile }) and each original capture. Animate printer feed, coffee steam, market lights, meteors and an ambulance per specification. Verify all five images decode in both layouts.
- [x] Café activity in scripts/coffee.mjs. Expose activity(ctx) and jars(ctx) returning [svgBody, height]. Use ctx.stats for all values. Check alternate snapshots, arbitrary language order, 100%, few entries and static rendering in scripts/profile.test.mjs. Include station.svg and languages.svg in .github/workflows/station.yml.
- [x] Mountain window in scripts/station.mjs and four miniature illustrations in scripts/capabilities.mjs. Preserve bayview and crossing interfaces. Remove pond import from active generation. Check skyline, copy and IDE animation on desktop and phone.
- [x] Source local icons under assets/icons/ with attribution. Use scripts/shelves.mjs for technology shelves and contact cards. Use scripts/content.mjs for metadata and [sourced copy](../../research/selected-work.md). Check every icon, label and destination.
- [x] Integrate in scripts/build.mjs. Run node scripts/build.mjs to produce README.md, README-still.md and assets/profile/ variants. Verify via node --test scripts/profile.test.mjs, node scripts/build.mjs --check and git diff --check. Inspect a standalone local HTML rendering with theme, screen size and motion options. Check 320, 390, tablet and desktop widths. Keep preview files outside Git.

## Local verification

Both generated documents passed 48 Chromium combinations across six viewport widths, two themes and two motion preferences. All 19 images decoded per view. The public feed refresh changed both documents and the 16 activity and jar variants. Seven Node tests passed and the generator reported no drift. Hosted GitHub rendering and Actions remain untested for this local revision.
