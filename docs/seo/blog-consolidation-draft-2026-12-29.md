# Blog consolidation draft (awaiting approval)

Date: 2026-12-29
Status: APPROVED AND APPLIED on 2026-12-29. Both retired articles are removed from `lib/blog-posts.json` and all four 301 rules are active. See `blog-consolidation-applied-2026-12-29.md` for the executed result and verification.

Evidence limitation: Google Search Console, backlink and ranking data were not available. The
retained article in each pair was selected on content quality, topical fit, structure and URL
role, not on ranking data.

---

## Merge 1: hourly booking

**Retained:** `/blog/chauffeur-stundenbuchung/` (719 words, "Planung & Buchung")
**Retired:** `/blog/chauffeur-auf-stundenbasis/` (712 words, "Planung & Buchung")

Why the retained article is stronger: it answers one clear decision question (single trip or
hourly booking) with a comparison table, cost, time and flexibility sections and a rule of thumb.
Its URL slug names the booking type that the commercial hourly page also serves, so the blog
supports the service page instead of targeting the same "Stundenbasis" wording.

### Metadata (already live on the retained article)

- Title / H1: `Chauffeur Stundenbuchung: Einzelfahrt oder Buchung nach Stunden?`
- Meta description: `Chauffeur Stundenbuchung oder Einzelfahrt? Der Vergleich zeigt, wann sich die Buchung nach Stunden lohnt – mit Kosten, Wartezeit und Flexibilität im Blick.`

### New sections to add to the retained article (from `chauffeur-auf-stundenbasis`)

Insert these sections after "Was ist mit Gepäck und Gästen?" and before "Häufige Fehler".
Update the `toc` array with the new IDs. Expected word count after merge: about 1,000 words.

```html
<h2 id="wann-sich-die-stundenbuchung-besonders-lohnt">Wann sich die Stundenbuchung besonders lohnt</h2>
<p>Ob sich die Buchung nach Stunden lohnt, hängt davon ab, wie Ihr Tag aussieht. In diesen Situationen ist sie meist die ruhigere Wahl:</p>

<h3 id="viele-termine-an-einem-tag">Viele Termine an einem Tag</h3>
<p>Bei drei, vier oder fünf Terminen müssen Sie zwischen den Besuchen nicht warten und kein neues Taxi rufen. Der Fahrer wartet draußen oder dreht eine Runde und holt Sie ab, wenn Sie fertig sind.</p>

<h3 id="gaeste-begleiten">Gäste begleiten</h3>
<p>Besucher aus dem Ausland kennen die Stadt nicht. Ein Fahrer bringt sie vom Hotel zum Termin, zum Essen und zurück. So müssen Ihre Gäste nicht nach dem Weg fragen.</p>

<h3 id="gepaeck-und-unterlagen-im-auto-lassen">Gepäck und Unterlagen im Auto lassen</h3>
<p>Taschen, Geschenke oder Messematerial können sicher im Fahrzeug bleiben, während Sie unterwegs sind. Niemand muss etwas schleppen.</p>

<h3 id="zeit-sparen-und-spontan-bleiben">Zeit sparen und spontan bleiben</h3>
<p>Die Parkplatzsuche entfällt. Ändert sich ein Plan, etwa weil ein Meeting länger dauert oder das Essen verschoben wird, können Sie darauf reagieren, solange Sie innerhalb der gebuchten Zeit bleiben. Sprechen Sie vorher ab, was passiert, wenn Sie länger brauchen.</p>

<h3 id="feiern-und-veranstaltungen">Feiern und Veranstaltungen</h3>
<p>Bei Hochzeiten, Geburtstagen oder Firmenfeiern fahren oft mehrere Personen zu verschiedenen Orten. Ein Fahrer pro Stunde kann Gäste abholen, zum Fest bringen und später wieder nach Hause fahren. Niemand muss selbst fahren, wenn er etwas trinken möchte.</p>

<h2 id="wann-sie-sich-eher-nicht-lohnt">Wann sich die Stundenbuchung eher nicht lohnt</h2>
<p>Für eine einzige Fahrt, etwa vom Hotel zum Flughafen, ist ein Festpreis meist einfacher. Auch wenn Sie lange in einem Gebäude bleiben und das Auto kaum brauchen, zahlen Sie für Leerlauf. Dann sind zwei getrennte Fahrten oft die bessere Wahl.</p>

<h2 id="was-sie-vor-der-buchung-klaeren-sollten">Was Sie vor der Buchung klären sollten</h2>
<p>Fragen Sie nach der Mindestdauer, nach dem Preis für jede zusätzliche Stunde und nach dem Gebiet, in dem der Fahrer fährt. Klären Sie auch, ob Fahrten ins Umland möglich sind. Sagen Sie früh, wie viele Personen mitfahren, damit das passende Fahrzeug bereitsteht. Schicken Sie Ihre Termine mit Adressen und Uhrzeiten vorab an den Fahrer. So kann er die Wege prüfen und Verkehr einplanen. Auch Veranstaltungen in der Stadt können die Fahrzeit ändern; aktuelle Hinweise finden Sie bei <a href="https://www.muenchen.de/" rel="noopener noreferrer">muenchen.de</a>.</p>

<h2 id="fragen-die-bei-der-entscheidung-helfen">Fragen, die bei der Entscheidung helfen</h2>
<ul>
<li>Wie viele Stopps habe ich?</li>
<li>Weiß ich genau, wann ich fertig bin?</li>
<li>Möchte ich Gepäck im Auto lassen?</li>
<li>Reise ich mit Gästen, die Hilfe brauchen?</li>
</ul>
<p>Je öfter Sie „ja“ antworten, desto eher passt die Stundenbuchung.</p>
```

### Redirects for merge 1

| Source | Current rule | Proposed rule |
| --- | --- | --- |
| `/blog/chauffeur-auf-stundenbasis/` | none | 301 → `/blog/chauffeur-stundenbuchung/` (new) |
| `/chauffeur-auf-stundenbasis/` | 301 → `/blog/chauffeur-auf-stundenbasis/` | 301 → `/blog/chauffeur-stundenbuchung/` (new destination, no redirect chain) |

---

## Merge 2: occasions for a limousine

**Retained:** `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/` (1,459 words, "Anlässe")
**Retired:** `/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` (1,074 words, "Anlässe")

Why the retained article is stronger: it is newer, written in clear German, covers each occasion in
more depth, and already includes vehicle choice, booking advice, hourly booking and FAQ sections.
The retired article has a list format with thin generic passages. Its unique value is kept in the
sections below.

### Metadata (already live on the retained article, unchanged by this task)

- Title / H1: `Für welche Anlässe lohnt sich ein Limousinenservice in München?`
- Meta description: derived from the excerpt.

### New sections to add to the retained article (from `top-5-anlasse`)

Insert after "Private Ausflüge und besondere Erlebnisse" and before "Welches Fahrzeug passt zum
Anlass?". Update the `toc` array with the new IDs. Expected word count after merge: about 1,750 words.

```html
<h2 id="abibaelle-und-schulabschlussfeiern">Abibälle und Schulabschlussfeiern</h2>
<p>Der Abiball ist für viele ein besonderer Meilenstein. Ein Fahrer mit Fahrzeug sorgt dafür, dass die Feiernden sicher und ohne eigenes Auto unterwegs sind. Größere Fahrzeuge wie die Mercedes V-Klasse bieten Platz für mehrere Personen, sodass Freunde den Abend gemeinsam verbringen können, ohne mehrere Fahrzeuge zu koordinieren. Die Ankunft in einer Limousine gehört für viele zum festlichen Teil des Abends.</p>
<p>Tipps: Sprechen Sie vorab mit Eltern und Fahrer über die Abholzeiten und den Ablauf des Abends. Fragen Sie den Anbieter, ob und wie das Fahrzeug für das Motto des Abiballs dekoriert werden darf, und buchen Sie frühzeitig, da die Abiballsaison zeitlich begrenzt ist.</p>

<h2 id="stadtrundfahrten-in-muenchen">Stadtrundfahrten in München</h2>
<p>München lässt sich auch im Fahrzeug erkunden. Ein Chauffeur bringt Sie zu bekannten Orten wie dem Marienplatz, dem Englischen Garten oder Schloss Nymphenburg und kann die Route nach Ihren Wünschen ausrichten. Sie müssen sich nicht um Navigation oder Parkplätze kümmern und können an Fotostopps aussteigen, wann immer Sie möchten.</p>
<p>Tipps: Notieren Sie vorher die Sehenswürdigkeiten, die Sie sehen möchten, und besprechen Sie die Reihenfolge mit dem Fahrer. Eine Stadtrundfahrt lässt sich gut mit einem Halt in einem Café oder Restaurant verbinden.</p>

<h2 id="tipps-fuer-die-planung-besonderer-anlaesse">Tipps für die Planung besonderer Anlässe</h2>
<ul>
<li><strong>Hochzeit:</strong> In der Hochsaison früh buchen und Route sowie mögliche Fotostopps vorab mit dem Fahrer besprechen.</li>
<li><strong>Unternehmensveranstaltung:</strong> Auch den Rücktransport organisieren und bei mehreren Stopps den Ablauf mit dem Chauffeur abstimmen.</li>
<li><strong>Jubiläum:</strong> Wenn es eine Überraschung werden soll, Besonderheiten wie Blumen oder eine Playlist vorher ankündigen.</li>
<li><strong>Abiball:</strong> Abholzeiten und Grenzen für den Abend mit Eltern und Fahrer absprechen.</li>
<li><strong>Stadtrundfahrt:</strong> Die wichtigsten Sehenswürdigkeiten auswählen und die Route gemeinsam mit dem Fahrer festlegen.</li>
</ul>
```

### Redirects for merge 2

| Source | Current rule | Proposed rule |
| --- | --- | --- |
| `/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` | none | 301 → `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/` (new) |
| `/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` | 301 → `/blog/top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen/` | 301 → `/blog/fur-welche-anlasse-lohnt-sich-ein-limousinenservice-in-munchen/` (new destination, no redirect chain) |

---

## Runbook after approval

1. `lib/blog-posts.json`
   - Add the new HTML sections to the two retained articles, update their `toc`, `words` and `modified` (date of approval).
   - Remove the two retired article objects.
   - Blog count: 23 → 21.
2. `lib/blog.ts`
   - Remove `chauffeur-auf-stundenbasis` and `top-5-anlasse-fur-die-buchung-einer-limousine-in-munchen` from `postServiceLinks`.
   - Add a `postMetaDescriptions` entry for the retained occasions article if needed.
3. `lib/redirects.mjs`
   - Add the two new blog-level 301 rules.
   - Change the destination of the two existing legacy rules (`/chauffeur-auf-stundenbasis/`, `/top-5-anlasse-.../`).
   - Redirect count: 174 → 176.
4. Internal links
   - No article body links currently point to the two retired slugs (verified with a full HTML link scan). No body links need to change.
   - `app/business-chauffeur-munchen/page.tsx` (anchor label "Fahrservice für mehrere Termine") and `app/chauffeurservice-stundenweise-munchen/page.tsx` (anchor label "Chauffeur Stundenbuchung") point to retained articles. No change needed.
5. Automatic updates (no manual edit)
   - Blog archive, related posts, sitemap, Blog schema (`blogPost` list), `generateStaticParams` and 404 handling all read from `posts`. Retired URLs leave the sitemap and the archive when their objects are removed.
6. QA script (`scripts/qa.mjs`)
   - Update the hard-coded assertions: 23 → 21 blog posts, 45 → 43 canonical routes, 174 → 176 redirects.
   - Verify both retired URLs return 301 to the retained article and that each retained URL returns 200.
   - `docs/migration/*` reports are historical migration records; do not edit them.
