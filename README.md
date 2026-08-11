# Healthy Body Bakery

Website for [Healthy Body Bakery](https://www.healthybodybakery.net/), 913 Conference Drive, Suite 106, Goodlettsville, TN 37072.

A static site. No build step, no dependencies, no framework.

## Running it locally

Any static file server works. With Python:

```bash
python3 -m http.server 4321
```

Then open <http://localhost:4321/index.html>.

## Structure

```
index.html        Home
our-story.html    Owners + founder history
styles.css        All styles
script.js         Menu data, filtering, hours, form, motion
assets/fonts/     Fraunces + Source Serif 4 (self-hosted woff2)
assets/img/       Photography and logo lockups
```

## Deploying

Static, so there is nothing to build:

| Setting | Value |
|---|---|
| Framework preset | Other |
| Build command | *(none)* |
| Output directory | `.` (repository root) |
| Install command | *(none)* |

## Things worth knowing before editing

**Opening hours live in one place.** `HOURS` at the top of `script.js`, indexed Sunday-first, in minutes from midnight. The hours table and the live "open now" indicator both read from it, and it is evaluated in the bakery's own timezone (`America/Chicago`), not the visitor's. The source site publishes a second, conflicting set on its `/location-hours` page; the homepage set is the correct one.

**The menu is data, not markup.** `CATALOGUE` in `script.js`. Ingredient lists are transcribed verbatim from the source site. Items carry only the dietary codes the source assigns them, so an unlabelled item stays unlabelled.

Items under "Also on the daily board" use `noList: true` because their ingredient lists are not published anywhere. They must never be given invented ingredients; the UI tells the reader to call and ask instead.

**No gluten-free facility claim.** The bakery uses dark rye and spelt throughout, and only `(GF)`-marked items use gluten-free flour. The site labels per item and makes no claim about the premises. Do not add one.

**No prices, ratings, or testimonials.** None are published by the business, so none appear here.

**Colour.** Every value in `:root` is sampled from the real logo or photography. `--gold` (`#E0A850`) measures 1.8:1 on cream and is used only as a rule, seal or marker. It must never carry text.

**Motion.** Driven by duration tokens (`--dur`, `--move-*`) rather than a blanket override, so `prefers-reduced-motion` zeroes movement while keeping opacity legible. There is no `!important` in the stylesheet; please keep it that way.
