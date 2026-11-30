# Mickelson Feed Company

Static website for Mickelson Feed Company, the family feed mill and farm store at 107 S Main St, Fall River, WI 53932, on the Crawfish River. Plain HTML and CSS, with a small script for the phone menu and another for the filters on What we carry. No build step.

The look is Variant A from the barn-red mill-sign mockup: cream on `#8b1518`, ink `#1a120c`, and the typefaces Cinzel, Alfa Slab One, and Libre Baskerville.

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

Pages:

- `index.html` — home
- `products.html` — what we carry, with animal and feed-type filters (`js/products.js`)
- `about.html` — our story
- `contact.html` — visit, phone, email, Facebook, map
- `404.html` — not-found page

`404.html` is what you open to preview that screen. A local static server does not serve it automatically. GitHub Pages will use it for missing URLs once Pages is turned on.

## Classic option

A second design lives in [`classic/`](classic/index.html). Variant A at the repository root is unchanged. With the server above still running:

- [http://127.0.0.1:8080/](http://127.0.0.1:8080/) — Variant A
- [http://127.0.0.1:8080/classic/](http://127.0.0.1:8080/classic/) — classic option

Classic pages, with a tab row across the top (Home, What we carry, About, Contact):

- `classic/index.html` — a short background band, then a brief What we carry
- `classic/products.html` — item cards with brand, feed type, picture, and price, plus animal-type and feed-type filters
- `classic/about.html` — a short story
- `classic/contact.html` — placeholders only

The classic contact page does not list a street address, a phone number, or store hours. Do not add a personal address, an invented phone number, or a weekly schedule there.

Cards are filled from [`classic/data/products.js`](classic/data/products.js). Replace a placeholder object, or add one, when a real item is ready. Keep `price` as `"Price TBD"` until the mill sets it. Do not invent a realistic price. Pictures stay local files under `classic/images/`. There is no organic field and no organic filter.

## What we carry filters

`products.html` lists every item in the HTML. `js/products.js` narrows that list in the browser. Animal type and feed type combine with AND. Each select starts on **All**. **Clear filters** sets both back to All. With JavaScript off, the controls stay hidden and every item stays on the page.

There is no organic filter. Do not add one, and do not set `data-organic`, until the mill confirms which products are organic. The script does not read that attribute.

Animal type:

| Option | `value` |
| --- | --- |
| All | *(empty)* |
| Dairy cattle | `dairy` |
| Beef cattle | `beef` |
| Calves | `calves` |
| Horses | `horse` |
| Chickens | `chicken` |
| Goats | `goat` |
| Sheep | `sheep` |
| Pigs | `pig` |
| Llamas | `llama` |
| Wild birds | `wild-bird` |
| Dogs | `dog` |
| Cats | `cat` |
| Deer | `deer` |

Dairy cattle, beef cattle, and calves are separate because the page already lists those lines separately. Chickens is the poultry named on the page (the product is chicken feed).

Feed type:

| Option | `value` |
| --- | --- |
| All | *(empty)* |
| Complete / custom feed | `feed` |
| Supplements and minerals | `supplements` |
| Starters | `starters` |
| Pet food | `pet-food` |
| Seed | `seed` |
| Salts | `salts` |
| Fertilizer and farm supplies | `farm-supplies` |

### Add a product later

Add an item in the matching section. Keep the words already confirmed for the mill. Do not add a brand, a price, or a product that is still only in a `TODO(owner)` comment.

```html
<li data-product data-animals="dairy" data-types="supplements">Custom dairy supplements</li>
```

- `data-animals` — one or more animal `value`s, separated by spaces. Omit it when the item is not for one animal. Salts, fertilizer, and other farm supplies have no animal.
- `data-types` — one or more feed-type `value`s, separated by spaces.
- A shared line stays one item. "Goat, sheep, pig, and llama feed" is tagged `goat sheep pig llama`, not split into four products.
- A new animal or feed type needs a new `<option value="...">` in that select, using the same token on the items. Do not invent an option the page does not already carry.
- `data-organic="true"` is reserved for later. Leave it off until the mill confirms it, and add a filter for it only then.

If nothing matches, the page tells the visitor to call the mill at (920) 484-3414. There is still no online order form.

## Hosting

Hosting is planned as **GitHub Pages from the `main` branch**. Pages is **not** enabled. This repository does not add a CNAME, change the domain, or turn Pages on.

`.nojekyll` is included so a future Pages site serves these files as they are, instead of running them through Jekyll.

`mickelsonfeed.com` already exists and was still a parked GoDaddy page when this copy was written (November 2026). Do not point that domain here until someone changes DNS on purpose.

When a public URL exists, add absolute `og:image` and canonical URLs. The Open Graph tags are relative for now, which is enough for local preview and not enough for Facebook or Slack.

## Fonts

The four files in `fonts/` are the families the mockup used, under the SIL Open Font License 1.1. License texts:

- `fonts/OFL-Cinzel.txt` — Cinzel, copyright 2020 The Cinzel Project Authors
- `fonts/OFL-AlfaSlabOne.txt` — Alfa Slab One, copyright 2016 The Alfa Slab One Project Authors. Reserved font name “Alfa Slab”.
- `fonts/OFL-LibreBaskerville.txt` — Libre Baskerville, copyright 2012 The Libre Baskerville Project Authors

The font files are unmodified. Cinzel and Libre Baskerville are variable fonts (weight only). Alfa Slab One is a single weight.

## What the public pages say

Copy stays inside the November 14, 2026 research and the approved mockup.

- Established in Fall River on September 15, 1968 (Facebook about text). One directory says 1964. The site uses 1968.
- Original mill built in the mid-1800s. In the Mickelson family since 1968. On the Crawfish River in Fall River (Fromm Family retailer page, written in the store’s voice).
- Tagline “Far Better Quality Feeds” from the mill’s earlier website (archived 2010).
- Custom dairy supplements, custom dairy and beef feeds, horse feed, chicken feed, goats, sheep, pigs, llamas, wild bird feed, dog and cat food, Fromm Family (confirmed on Fromm’s retailer locator), deer minerals, deer feed, food-plot seed, salts, and fertilizer.
- Address, phone `(920) 484-3414`, email `mickelsonfeed@gmail.com`, and Facebook `https://www.facebook.com/mickelsonfeed`.

## Open TODOs for the owner

Anything that still needs a yes or no is an HTML comment starting with `TODO(owner):`.

1. **Hours.** Do not publish a schedule. MapQuest, exa.ai, Voofla, and Vet Lookup show weekdays 9 AM–5 PM and Saturday 8 AM–12 PM. YellowBot and CMac show 7:30 AM–5:00 PM weekdays. Nextdoor shows 9:00 AM–3:00 PM. The Fromm page shows a garbled 7:30 PM–6:00 PM. The Facebook page listed no hours. The site says “Call for current hours.”
2. **Storefront photograph.** The home banner is a painted placeholder labeled “Photo coming / Mill storefront.” Replace it with a real photo of the mill. Do not use a generated picture of the building.
3. **Owner’s name.** Do not publish one. LinkedIn and farmranch.org name Mark Mickelson; that name is not on the Facebook page and is not confirmed for this site. It is not in the HTML.
4. **Other pet brands.** Do not add Diamond, American Natural Premium, Nutri Source, or Canidae unless they are confirmed. Those names are only in 2014 directory copy. Fromm is the confirmed line.
5. **Calf pellets and milk replacers.** Named in 2014 copy, not listed here. Calf starters are on the page, following the mockup. Confirm they are still current.
6. **Horse feeds “from foals to seniors.”** 2014 wording. Not used until confirmed.
7. **Full livestock list.** The page names horses, chickens, goats, sheep, pigs, llamas, and wild birds. Directory listings also include dairy cattle, calves, steers, lambs, and pigeons. Confirm before adding those by name. Dairy and beef are already covered under custom feed.
8. **Herbicides, water softener salt, ice melt, and delivery.** Directory mentions only. Not advertised.
9. **Founding year.** The site uses September 15, 1968. Confirm before switching to the 1964 date from one directory.
10. **Footer credit.** Left blank on purpose. An optional name is fine. Do not add a price for the website.
11. **Email inbox.** `mickelsonfeed@gmail.com` is the address on the Facebook page and Nextdoor, and it is the address this site should use. Confirm the inbox is the one the mill wants on a public page.
12. **Do not add** the YellowBot fax number (a Michigan area code, and not this mill), an Instagram account (not verified), star ratings, or testimonials.

## Before a public launch

These are not copy questions. They are steps this pull request deliberately does not take.

- Turn on GitHub Pages from `main` only when Griffin says to.
- Do not change repository visibility, Pages settings, or DNS in this branch.
- Set an absolute Open Graph image URL and canonical links once the host is known.
- If the site is served from a project subpath, check `404.html`. Its links are relative, so they resolve for a missing URL like `/missing` and not for a deeper path like `/a/b`.
