# Selected work — project research

Reviewed 20 December 2026. The paragraphs below are proposed profile copy. The notes identify supporting features and limits. The review covered source code, project documentation and Allen’s portfolio. It did not test live services or physical devices.

## Sukli POS

Small shops can take orders, record payments and print Bluetooth receipts offline. Sales sync when the connection returns. Owners can manage menus and staff, review refunds and export reports.

- The [project README](https://github.com/tsugumii21/Sukli_POS#readme) describes local sale storage, Supabase sync, cashier and admin access, custom receipt layouts, voids and refunds. The local Flutter checkout and adjustment screens support these workflows. The report export sheet offers summary and detailed PDF and Excel files (`sukli_pos/lib/features/reports/presentation/widgets/export_sheet.dart`, lines 49, 242–309).
- Allen’s [portfolio](https://allendelvalle.vercel.app/) shows store selection and staff administration (`src/data/projects.js`, lines 7–72). Avoid promising automatic inventory deductions. The local checkout review did not establish that behavior.

## BU GWA Calculator & Evaluator

Bicol University students can import grades, calculate weighted averages and simulate future semesters. They can compare scholarship requirements, estimate Latin honors and look up academic policies.

- The [calculator](https://tsugumii21.github.io/bu-gwa-calculator-evaluator/) project’s local `README.md`, lines 31 and 51–76, documents grade entry, browser-local records, target grades, scholarship comparisons and unofficial estimates. The matching views live under `src/components/{simulator,scholarship,handbook}`.
- The same README and [portfolio](https://allendelvalle.vercel.app/) (`src/data/projects.js`, lines 218–237) describe the handbook-based academic guide and tools for scanning, OCR, PDF organization, compression and annotation. The university and scholarship providers make official decisions.

## MerkadoGo

Shoppers at Ligao City Public Market can find open stalls by product, compare walking distances and follow directions from a gate or another stall. Aling Suki answers questions in English and Tagalog.

- The [portfolio](https://allendelvalle.vercel.app/) (`src/data/projects.js`, lines 92–141) documents this team capstone, including favorites, color-coded stall availability, reporting and an admin dashboard for vendor information, photos, schedules and map assignments.
- In the local [app source](https://github.com/tsugumii21/MERKADO-GO---Ligao-City-Public-Market-Directory-AI-Assistant), `lib/features/map/services/map_search_ranking_service.dart`, lines 41–52, sorts by route distance. `lib/features/chat/presentation/aling_suki_chat_screen.dart`, lines 311–414, confirms the assistant name and language controls. Use the current screen name over the older README’s “Kado.” Removing the profile route animation leaves in-app routing intact.

## Pieces of Home

In this 3D browser game, up to four players explore models of NASA landing sites. They deliver a father’s letters to machines on the Moon and Mars and discover how to finish his robot, Milo.

- The [game repository](https://github.com/Vurios/piecesofhome#readme) describes solo play, private co-op rooms, shared progress during play, local saves, interactive engineering lessons and NASA-sourced facts. Accessibility options include subtitles, read-aloud, high contrast, reduced motion and gamepad controls.
- The team credits Allen with front-end development and sound design. His [portfolio](https://allendelvalle.vercel.app/) (`src/data/projects.js`, lines 260–281) also describes story development and full-stack work. Use team language for the game and keep personal contributions distinct.

## SARO

Legazpi City residents can report hazards with photos and a location, track the response and confirm or dispute a fix. SARO routes each report to the responsible city office.

- The [team repository](https://github.com/Vurios/saro#readme) and [product brief](https://github.com/Vurios/saro/blob/main/PRODUCT.md) describe resident and dispatcher applications, category-based routing and tracking. Local `apps/resident-app/src/components/citizen/ReportFormScreen.jsx` handles photos. `desktop/TrackDesktop.jsx`, line 461, covers confirmation and reopening.
- Allen’s [portfolio](https://allendelvalle.vercel.app/) (`src/data/projects.js`, lines 306–354) describes dispatcher summaries, a reporting assistant and flood and Mayon hazard overlays. The local `supabase/functions/gemini-proxy/assistant.ts` implements a fallback when Gemini is unavailable. Avoid claims about municipal adoption or response times.
