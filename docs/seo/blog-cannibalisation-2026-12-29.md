# Blog cannibalisation and search intent report

Date: 2026-12-29
Branch / worktree: `seo-phase1-audit-fixes` (`MunichLimoservice-seo-phase1`)
Scope: existing blog articles only. No service landing page, homepage, fleet page, about/contact page, header, footer, legal page, booking function or English page was changed.

Evidence limitation: Google Search Console, backlink and ranking data were not available. All risk ratings are based on content, titles, headings and intent analysis. They are potential overlaps, not confirmed ranking cannibalisation.

## 1. Blog article inventory (23 articles)

Blog count before: 23. Blog count after this task: 23 (no article deleted). After the proposed consolidation is approved: 21.

| # | Title (current) | URL | Primary keyword | Search intent | Cannibalisation risk | Action | Explanation | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Chauffeurservice Wartezeit | `/blog/chauffeurservice-wartezeit/` | Chauffeurservice Wartezeit | Informational: how waiting time is billed | Low | KEEP | Answers one distinct question (waiting time). Does not target hourly booking as a whole. | Link to Stundenbuchung added. |
| 2 | Mehrere Termine an einem Tag: Fahrten in München planen | `/blog/fahrservice-fur-mehrere-termine/` | mehrere Termine an einem Tag planen | Informational: how to organise a day with several appointments | Medium (shares hourly terms with group A) | DIFFERENTIATE | Title, H1, lead and meta now focus on day planning (order, buffers, informing the driver), not on selling hourly booking. | Done: title, H1, excerpt, meta, links. |
| 3 | Chauffeur Stundenbuchung: Einzelfahrt oder Buchung nach Stunden? | `/blog/chauffeur-stundenbuchung/` | Chauffeur Stundenbuchung | Informational comparison: single trip or hourly booking | High (near-duplicate of #4) | MERGE (retained article) | Strongest article in the pair: clear decision question, comparison table, cost, time and flexibility sections. Clear informational role that supports, not copies, the hourly service page. | Differentiated live; merge content and redirect drafted, awaiting approval. |
| 4 | Chauffeur auf Stundenbasis | `/blog/chauffeur-auf-stundenbasis/` | Chauffeur auf Stundenbasis | Informational: when hourly booking pays off | High (same question and intent as #3) | MERGE into #3 | Same "when does it pay off" answer as #3, same length, same category, published minutes apart. Most sections repeat #3 or #2. | Awaiting approval; article still live and unchanged. Merge draft ready. |
| 5 | Chauffeur Kosten pro Stunde: Was den Stundenpreis bestimmt | `/blog/chauffeur-kosten-pro-stunde/` | Chauffeur Kosten pro Stunde | Commercial investigation: hourly price factors | Medium (against #16 and the hourly service page) | DIFFERENTIATE | Narrowed to hourly pricing mechanics (minimum booking, extras, comparisons). Links to the decision article and the general cost article. | Done: title, H1, meta, links. Body still English (Phase 2). |
| 6 | Firmenfahrservice oder Mietwagen | `/blog/firmenfahrservice-oder-mietwagen/` | Firmenfahrservice oder Mietwagen | Comparison: rental car or company chauffeur service | Low | KEEP | Distinct comparison question. | Linked from #21. |
| 7 | Chauffeurservice für Führungskräfte | `/blog/chauffeurservice-fur-fuhrungskrafte/` | Chauffeurservice Führungskräfte | Informational: why executives use a chauffeur | Medium (against #21) | DIFFERENTIATE | Audience is executives and their working day. #21 covers companies, guests and general business travel. Meta description already distinct from Phase 1. | Done: three contextual links added. Body still English (Phase 2). |
| 8 | Messe München Anreise | `/blog/messe-munchen-anreise/` | Messe München Anreise | Informational comparison: ways to reach the trade fair | Low | KEEP | Unique topic (arrival at Messe München). | No change. |
| 9 | Transport für Geschäftsgäste | `/blog/transport-fur-geschaftsgaste/` | Transport für Geschäftsgäste | Informational guide: organising transport for international guests | Medium (business cluster) | DIFFERENTIATE | Guest logistics (data collection, meeting point, delays, culture, language). Distinct from #10 (trip planning) and #21 (company benefits). | Done: contextual link added. Body still English (Phase 2). |
| 10 | Geschäftsreise nach München: Tipps für eine stressfreie Anreise | `/blog/geschaftsreise-nach-munchen-tipps-fur-eine-stressfreie-anreise/` | Geschäftsreise nach München Tipps | Informational: planning the whole business trip | Medium (business cluster) | DIFFERENTIATE | Covers outbound journey, buffers, luggage, return trip. Distinct from the chauffeur-benefit angle of #7 and #21. | Done: contextual link added. Body still English (Phase 2). |
| 11 | Wie kommt man am besten vom Flughafen München in die Innenstadt? | `/blog/wie-kommt-man-am-besten-vom-flughafen-munchen-in-die-innenstadt/` | Flughafen München in die Innenstadt | Informational comparison: S-Bahn, bus, taxi, chauffeur | Medium (against #22) | DIFFERENTIATE | Serves the mode-comparison question. #22 serves the "how to plan the transfer" checklist. | Done: two contextual links added. Body still English (Phase 2). |
| 12 | Wie funktioniert die Buchung eines Limousinenservices? | `/blog/wie-funktioniert-die-buchung-eines-limousinenservices/` | Limousinenservice buchen | Informational how-to: the booking process | Medium (one section overlaps group A) | DIFFERENTIATE | Covers the whole booking process from request to confirmation. The hourly section now links to the decision article. | Done: two contextual links added. Body mostly English (Phase 2). |
| 13 | Für welche Anlässe lohnt sich ein Limousinenservice in München? | `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/` | Limousinenservice Anlässe | Informational: suitable occasions | High (against #23) | MERGE (retained article) | Newer, deeper, clear German, includes vehicle choice, booking advice, hourly booking and FAQ. Best base for one complete occasions article. | Link added; merge content and redirect drafted, awaiting approval. |
| 14 | Woran erkennt man einen professionellen Limousinenservice? | `/blog/woran-erkennt-man-einen-professionellen-limousinenservice/` | professioneller Limousinenservice | Commercial investigation: quality criteria | Low | KEEP | Distinct evaluation question (vehicles, driver, reliability, prices, communication). | No change. |
| 15 | Taxi oder Limousinenservice: Was sind die Unterschiede? | `/blog/taxi-oder-limousinenservice-was-sind-die-unterschiede/` | Taxi oder Limousinenservice | Comparison: taxi or limousine service | Low | KEEP | Broad comparison with its own sections. Only partly touches airport topics. | Linked from #16. |
| 16 | Was kostet ein Limousinenservice in München? | `/blog/was-kostet-ein-limousinenservice-in-munchen/` | Was kostet ein Limousinenservice in München | Commercial investigation: total cost factors and quote | Medium (against #5) | DIFFERENTIATE | General cost overview (vehicle, distance, duration, waiting, extras, quote). #5 covers only hourly pricing. | Done: meta description refined, two links added. |
| 17 | Oktoberfest München 2025 \| Termine, Tipps, Infos | `/blog/oktoberfest-munchen-termine-tipps-infos/` | Oktoberfest München | Informational event guide | Low | KEEP | Unique event topic. No other article targets it. | No change. Note: title still says 2025 (content freshness item, outside this task). |
| 18 | Wie man München wie ein Promi bereist | `/blog/wie-man-munchen-wie-ein-promi-bereist/` | München wie ein Promi | Lifestyle guide | Low | KEEP | Luxury travel guide; chauffeur is one part. No keyword conflict. | No change. |
| 19 | Wie man eine Hochzeit in München plant | `/blog/wie-man-eine-hochzeit-in-munchen-plant/` | Hochzeit München planen | Informational: wedding planning | Low | KEEP | Full wedding planning guide. #13 and #23 only cover the transport part of a wedding. | No change. |
| 20 | Die besten Strandresorts in München für Ihren Kurzurlaub | `/blog/die-besten-strandresorts-in-munchen-fur-ihren-kurzurlaub/` | Strandresorts München | Travel inspiration | Low | KEEP | Unique topic (lakes near Munich). | No change. |
| 21 | Privater Chauffeurservice für Geschäftsreisen in München | `/blog/privater-chauffeurservice-fur-geschaftsreisen-in-munchen/` | Chauffeurservice Geschäftsreisen München | Informational: benefits for companies | Medium (business cluster) | DIFFERENTIATE | Company view: productivity, guests, security, stress-free travel. A commercial H2 ("Limousinenservice München: Die perfekte Wahl…") was replaced with an informational heading. Meta description and four links added. | Done: H2 + TOC ID, meta, four links. |
| 22 | Flughafentransfer München: 12 Tipps für einen ruhigen Ablauf | `/blog/so-sorgen-sie-fur-einen-reibungslosen-flughafentransfer-in-munchen/` | Flughafentransfer München Tipps | Informational checklist | Medium (against #11) | DIFFERENTIATE | Checklist angle (provider choice, flight tracking, meeting point, luggage, communication). Title, H1, lead and meta now say this clearly. | Done: title, H1, excerpt, meta, link. |
| 23 | Top 5 Anlässe für die Buchung einer Limousine in München | `/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` | Anlässe Limousine München | Informational list: occasions | High (same intent as #13) | MERGE into #13 | Same question as #13, older (Oct 2024), shorter outline, generic phrasing. Unique parts (Abibälle, Stadtrundfahrt, occasion tips) are preserved in the merge draft. | Awaiting approval; article still live and unchanged. Merge draft ready. |

## 2. Overlapping blog groups

- **Group A — hourly chauffeur:** `chauffeur-stundenbuchung`, `chauffeur-auf-stundenbasis`, `fahrservice-fur-mehrere-termine`, `chauffeur-kosten-pro-stunde` (plus the hourly section of `wie-funktioniert-die-buchung-eines-limousinenservices`). Real duplicate intent: `chauffeur-auf-stundenbasis` ↔ `chauffeur-stundenbuchung`. The other articles serve different questions.
- **Group B — business travel:** `privater-chauffeurservice-fur-geschaftsreisen-in-munchen`, `chauffeurservice-fur-fuhrungskrafte`, `transport-fur-geschaftsgaste`, `geschaftsreise-nach-munchen-tipps-fur-eine-stressfreie-anreise`, `firmenfahrservice-oder-mietwagen`. Shared words, different questions (company benefits, executives, guest logistics, trip planning, rental comparison).
- **Group C — airport:** `so-sorgen-sie-fur-einen-reibungslosen-flughafentransfer-in-munchen` (checklist) and `wie-kommt-man-am-besten-vom-flughafen-munchen-in-die-innenstadt` (mode comparison).
- **Group D — occasions:** `fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen`, `top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen` (same intent, strong overlap) and `wie-man-eine-hochzeit-in-munchen-plant` (wedding planning, only adjacent).
- **Group E — costs:** `was-kostet-ein-limousinenservice-in-munchen` (general cost) and `chauffeur-kosten-pro-stunde` (hourly rate); `taxi-oder-limousinenservice-was-sind-die-unterschiede` supports both.
- **Group F — advice:** `woran-erkennt-man-einen-professionellen-limousinenservice` and `taxi-oder-limousinenservice-was-sind-die-unterschiede` are separate questions and stay unchanged.

## 3. Before-and-after metadata (changed items)

| Article | Element | Before | After |
| --- | --- | --- | --- |
| `chauffeur-stundenbuchung` | Title / H1 | Chauffeur Stundenbuchung | Chauffeur Stundenbuchung: Einzelfahrt oder Buchung nach Stunden? |
| `chauffeur-stundenbuchung` | Meta description | Excerpt: "Stundenbuchung oder Einzelfahrt: Welche Option passt zu Ihnen? … oder das Auto…" | "Chauffeur Stundenbuchung oder Einzelfahrt? Der Vergleich zeigt, wann sich die Buchung nach Stunden lohnt – mit Kosten, Wartezeit und Flexibilität im Blick." |
| `fahrservice-fur-mehrere-termine` | Title / H1 | Fahrservice für mehrere Termine | Mehrere Termine an einem Tag: Fahrten in München planen |
| `fahrservice-fur-mehrere-termine` | Excerpt / lead | "Mehrere Termine in München: So planen Sie Ihre Fahrten effizient Wer … vorher…" | "Wer mehrere Termine an einem Tag hat, plant die Reihenfolge, Pufferzeiten und die Fahrten mit dem Fahrer vorab. So vermeiden Sie Umwege und Hektik." |
| `fahrservice-fur-mehrere-termine` | Meta description | Old excerpt (with repeated phrase and ellipsis) | "Mehrere Termine an einem Tag in München: So ordnen Sie Besuche, planen Pufferzeiten und stimmen den Ablauf mit dem Chauffeur vorher ab." |
| `chauffeur-kosten-pro-stunde` | Title / H1 | Chauffeur Kosten pro Stunde | Chauffeur Kosten pro Stunde: Was den Stundenpreis bestimmt |
| `chauffeur-kosten-pro-stunde` | Meta description | "…Der Preis hängt von Fahrzeug, Dauer, Tageszeit und Anforderungen ab…" | "Was kostet ein Chauffeur pro Stunde in München? Der Stundenpreis hängt von Fahrzeug, Dauer, Tageszeit und Extras ab. So vergleichen Sie Angebote." |
| `so-sorgen-sie-fur-einen-reibungslosen-flughafentransfer-in-munchen` | Title / H1 | So sorgen Sie für einen reibungslosen Flughafentransfer in München | Flughafentransfer München: 12 Tipps für einen ruhigen Ablauf |
| `so-sorgen-sie-fur-einen-reibungslosen-flughafentransfer-in-munchen` | Excerpt / lead | "So sorgen Sie für einen reibungslosen Flughafentransfer in München All die Reisen … und…" | "Ein guter Flughafentransfer beginnt vor der Landung: Anbieter sorgfältig wählen, Flug im Blick behalten, Treffpunkt und Gepäck klären. Zwölf Tipps für die Ankunft in München." |
| `so-sorgen-sie-fur-einen-reibungslosen-flughafentransfer-in-munchen` | Meta description | Old excerpt | "Flughafentransfer München planen: 12 Tipps zu Anbieterwahl, Flugverfolgung, Treffpunkt, Gepäck und Absprachen mit dem Fahrer." |
| `privater-chauffeurservice-fur-geschaftsreisen-in-munchen` | H2 + TOC ID | Limousinenservice München: Die perfekte Wahl für Geschäftsreisen | Wo ein Chauffeurservice auf Geschäftsreisen den Unterschied macht |
| `privater-chauffeurservice-fur-geschaftsreisen-in-munchen` | Meta description | Excerpt: "In der heutigen, schnelllebigen Geschäftswelt … an einer Konferenz…" | "Chauffeurservice für Geschäftsreisen in München: Warum Firmen auf Pünktlichkeit, Privatsphäre und planbare Abläufe setzen – und worauf es ankommt." |
| `was-kostet-ein-limousinenservice-in-munchen` | Meta description | Excerpt: "Was kostet ein Limousinenservice in München? Wer nach Limousinenservice München Kosten sucht …" | "Was kostet ein Limousinenservice in München? Fahrzeug, Strecke, Dauer und Extras bestimmen den Preis. So vergleichen Sie Angebote und fragen richtig an." |

Title = H1 = meta title source (the meta title adds " | Munich Limo Service") = Open Graph and Twitter title = schema headline. Description = meta description = Open Graph and Twitter description = schema description. All other 17 articles keep the metadata from Phase 1.

## 4. Content improvements implemented

- Refocused four article titles, H1 headings and two lead excerpts on one clear question each.
- Added or refined German meta descriptions for five differentiated articles (the sixth existing override, `chauffeurservice-fur-fuhrungskrafte`, was kept and the `chauffeur-kosten-pro-stunde` wording was refined).
- Replaced one commercial-style H2 (and its TOC entry) in the business article with an informational heading.
- Added 22 contextual links between blog articles across 13 articles (before: 0 blog-to-blog links inside article text). Every link points to a live article with a matching question.
- Updated `modified` timestamps for the 13 edited articles.
- Kept the "Passende Leistungen" service link block on every article (unchanged) and the existing external links.
- No FAQPage schema was added. Blog articles use BlogPosting + BreadcrumbList only. Google currently shows FAQ rich results only for authoritative government and health sites, so FAQPage markup on these articles would not bring rich results. FAQ text inside articles stays as normal content.

## 5. Consolidation and redirect map (awaiting approval)

Full merged sections and runbook: `docs/seo/blog-consolidation-draft-2026-12-29.md`.

| From | To | Status |
| --- | --- | --- |
| `/blog/chauffeur-auf-stundenbasis/` | `/blog/chauffeur-stundenbuchung/` (301) | Proposed, not active |
| `/chauffeur-auf-stundenbasis/` (existing rule) | `/blog/chauffeur-stundenbuchung/` (301, destination change) | Proposed, not active |
| `/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` | `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/` (301) | Proposed, not active |
| `/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` (existing rule) | `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/` (301, destination change) | Proposed, not active |

- Both legacy rules are updated to the final destination, so no redirect chain occurs.
- Redirect count changes from 174 to 176 when applied.
- No blog article body currently links to either retired URL. Retained articles, archive, related posts, sitemap and schema update automatically when the two retired objects are removed from `lib/blog-posts.json`.
- After application: 21 posts, 43 canonical routes. `scripts/qa.mjs` hard-coded counts (23 posts, 45 routes, 174 redirects) must be updated.
- Not applied: articles are not deleted and no redirect is changed.

## 6. Checks run

- `npm run typecheck`: exit 0.
- `SITE_READY=false NEXT_PUBLIC_SITE_URL=https://munichlimoservice.com npm run build` (`next build --webpack`): exit 0, 50/50 static pages.
- `QA_URL=http://127.0.0.1:3011 npm run qa`: exit 0 — "PASS: 45 canonical pages (preview-noindex-gated), 23 blog posts, 174 redirects (301 + final 200), 45 internal links/302 fragments, 9 widths, form safety, FAQ, fleet tabs, language, mobile menu, axe, 404."
- `git diff --check`: exit 0.
- Local crawl of all 23 blog URLs: HTTP 200, one H1 each, self-canonical, `noindex, follow` (preview), 0 duplicate titles, 0 duplicate descriptions, no FAQPage schema.
- Internal blog links: 80 links found in rendered article HTML (22 contextual + related posts), 0 broken, 0 redirects.
- `lib/redirects.mjs`: unchanged (174 rules).
- Service landing pages: no file under `app/` was changed in this task; the Phase 1 changes in the worktree are identical to the start of this task.

## 7. Open items

- Approve or reject the two merges and their redirects before deletion.
- Search Console and backlink data are still needed to confirm which page performs better before any merge.
- Phase 2 content: six English or mixed-language article bodies (`chauffeur-kosten-pro-stunde`, `chauffeurservice-fur-fuhrungskrafte`, `transport-fur-geschaftsgaste`, `geschaftsreise-nach-munchen-tipps-fur-eine-stressfreie-anreise`, `wie-kommt-man-am-besten-vom-flughafen-munchen-in-die-innenstadt`, `wie-funktioniert-die-buchung-eines-limousinenservices`) remain untranslated. Two of those have a German meta title and description only.
- Content quality items found in the airport checklist article (`so-sorgen-…`): the text says the chauffeurs are leading "in London" (clear error) and the German is uneven. Not changed in this task.
- `oktoberfest-munchen-termine-tipps-infos` title names the year 2025. Freshness update needed.
