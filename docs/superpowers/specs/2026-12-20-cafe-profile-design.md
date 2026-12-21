# Allen Del Valle’s café profile

## Intent
Help a recruiter or collaborator quickly understand Allen’s work and contact him from GitHub. Keep the Japanese lo-fi waterfront café, the full-stack and AI introduction, real project captures, team awards and bilingual day/night visual palette. Keep this revision local for Allen’s review.

## Approaches
Use existing generated SVGs inside linked pictures, with a separate mobile composition. This keeps five independent contacts and allows automated stats rebuilds. A single video flattens those links and the text. A plain Markdown grid cannot reproduce the custom animated scenes. Use the SVG approach. A local browser preview should load the generated files themselves.

## Reading order and art
1. Preserve the banner, About and two framed awards. Remove the top contact row. Between About and awards, illustrate mobile, web, AI and backend work with a phone and matcha, rainy laptop, paper crane and server rack. Drop the project names here.
2. Keep Sukli POS, BU GWA, MerkadoGo, Pieces of Home and SARO in that order. Show a concise verified feature summary, technology highlights and working destination for each. Put fuller features and team roles in accessible descriptions. Do not restore the transcript. Use the actual captures. Keep BU GWA light desktop, matching mobile themes, and SARO guest on phones.
3. Animate the Sukli receipt emerging through a slot and steam curling over coffee. Give the green MerkadoGo welcome screen space between two dimly lit stalls with gently swaying lanterns, no route. Replace Saturn with a cratered moon, twinkle stars independently and stagger four meteors at 2, 5.5, 9 and 14 seconds per 18 seconds. Place a passing ambulance behind SARO on a rainy Legazpi street with Mayon, wheel movement and slow reflected lights every 14 seconds. Avoid strobing.
4. Use seven labelled wooden shelves with recognizable local icons. Languages, frameworks, backend, development tools including Android and npm, AI including ChatGPT and Claude, design, and systems support. Keep names in alt text. Add warm lamps, glass glints and restrained atmospheric detail.
5. Add five individually linked icon and identity cards after the shelves. Portfolio, LinkedIn, GitHub then Facebook and email. Center three plus two where they fit. Let links wrap on phones.
6. Replace the pond with espresso brewing alongside five activity totals, then six proportionally filled bean jars labelled with language logos and exact percentages. Use three columns on phones. Support unknown languages and fewer than six. Both sections share the same validated daily snapshot. Retain the last successful snapshot if a fetch fails. No calendar, hours or invented metrics.
7. End with “Let’s build something together.” Include availability for collaborations, jobs and internships, invitation and a working email link. The IDE types beside coffee, a lamp and a plant inside a café facing Mayon, clouds and village lights. No railway in this closing scene.

## Direction and acceptance
Keep Georgia and Arial, midnight #101c2c, warm paper #fff5e3, amber #ffc382 and teal #68ada6. Use the existing theme tokens. Keep copy and screens still. Use transform and opacity for motion, staggered so the artwork supports the reading order. Include static alternatives. Builder chooses exact illustration geometry, icon sourcing with attribution, breakpoints and line wraps.
Check the build, stats refresh paths, generated files, accessible names, links, contrast, clipping, motion and stillness on light and dark previews at 320, 390, tablet and desktop widths. Verify real rendered output. No deployment, commit or push.

## Design review

| Focus | Evidence and decision | Check |
| --- | --- | --- |
| Identity | Repeated rail imagery and the pond distract from the café. Give each scene a purpose. Use the same wood, ceramic and pendant lights across sections. | A visitor can identify each product before noticing motion. |
| Layout | The existing generator has 760 and 360 unit canvases. Preserve those proportions and let contacts wrap. | Five destinations remain separately clickable at narrow widths. |
| Readability | The eight current text colors measure 5.54 to 14.77 against their respective solid backgrounds. Keep text on solid surfaces. | Check all new combinations, names and percentages after rendering. |
| Timing | Receipt feed, shooting stars and ambulance each tell a short story. Use an idle interval between passes. Coffee pours before steam appears. | Check opening, midpoint and reset frames. Reduced motion still shows every product and figure. |
| Engineering | The existing workflow stages only station.svg for each variant. Add the language output to the same update. | A changed fixture alters all relevant variants. A repeat build produces no diff. |

Selected commands are `$impeccable clarify`, `$impeccable adapt`, `choreograph`, `/understand-diff` and `$verification-before-completion`. These are review procedures. No new runtime dependencies are needed.

## File responsibilities and order

1. `docs/research/selected-work.md` records primary sources. `scripts/content.mjs` holds verified descriptions, skill names, categories, handles and invitation.
2. `assets/icons/*` contains self-contained logo sources with attribution. `scripts/shelves.mjs` draws category shelves and contact cards. `scripts/capabilities.mjs` draws the four capabilities.
3. `scripts/scenes.mjs` composes the project artwork around existing captures. `scripts/station.mjs` keeps the About window and composes the new closing scene. `scripts/coffee.mjs` draws the two data panels from the existing snapshot. Keep the archived pond source unreferenced.
4. `scripts/build.mjs` assembles the new order, accessible descriptions and responsive variants. `README.md`, `README-still.md` and `assets/profile/{,still/}{night,morning,night-mobile,morning-mobile}/*.svg` are generated output. Keep unchanged hero, About and award assets.
5. `scripts/profile.test.mjs` covers links, layouts, snapshots, unknown languages and motion choices. `.github/workflows/station.yml` includes both refresh outputs. Store the local review page and screenshots outside the published repository.

## Platform references

GitHub documents [theme-specific picture sources](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github). The portfolio already uses [Devicon](https://github.com/devicons/devicon) alongside its own assets. Verify icon provenance and preserve applicable notices. The generator must keep working without network access once icons are local.
