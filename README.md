# Mickelson Feed Company

Static website for Mickelson Feed Company, the family feed mill and farm store in Fall River, Wisconsin. Plain HTML and CSS, with a script that draws and filters the product list. No build step. The root contact page lists the street address, phone, and email from the mill's Facebook page. It does not list store hours.

The site at the repository root is the classic letterhead: a tab row (Home, What we carry, About, Contact), paper ground, and barn red `#8b1518`. Libre Baskerville is the heading face. The earlier barn-sign design (Variant A) is archived in [`variant-a/`](variant-a/index.html) and is not the public home page.

## View locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

Pages:

- `index.html` — home
- `products.html` — what we carry, with search plus animal and feed-type filters (`js/products.js`)
- `about.html` — our story, with an exterior photo of the mill
- `contact.html` — street address, phone, email, and a directions link (no store hours)
- `404.html` — not-found page

`404.html` is the not-found screen. A local static server does not serve it automatically. GitHub Pages will use it for missing URLs once Pages is turned on.

## Pages

Root site, with a tab row across the top (Home, What we carry, About, Contact):

- `index.html` — a short background band, then a brief What we carry
- `products.html` — item cards with brand, feed type, bag size, picture, and price, plus search, animal type, and feed type
- `about.html` — a short story and an exterior photo of the mill
- `contact.html` — 107 S Main St, Fall River, WI 53932, phone, email, and directions
- `404.html` — not-found page

The contact page lists that street address, `(920) 484-3414`, and `mickelsonfeed@gmail.com`. It does not list store hours. Do not add a weekly schedule there.

Cards are filled from [`data/products.js`](data/products.js). Pictures are local files under `assets/products/`. Prices on the page were copied from retailer or manufacturer pages. Each source URL is in [`SOURCES.md`](SOURCES.md). Do not invent a product, a price, or a picture. There is no organic field and no organic filter. The About photo is noted in `SOURCES.md` and will be replaced with an owner-supplied photo.

## Archived Variant A

The earlier root design is in [`variant-a/`](variant-a/index.html). With the server above still running:

- [http://127.0.0.1:8080/](http://127.0.0.1:8080/) — the site
- [http://127.0.0.1:8080/variant-a/](http://127.0.0.1:8080/variant-a/) — archived Variant A

Variant A still has its own pages, styles, and the earlier contact block. It is not linked from the root site.

## What we carry filters

`products.html` builds one list of cards from `data/products.js`. `js/products.js` narrows that list in the browser. Search, animal type, and feed type combine with AND. Search matches the product name, brand, feed type, and animal. Each select starts on **All**. **Clear** resets the search box and both selects. An item with no animals stays visible only when Animal type is All. With JavaScript off, the cards do not render. The archived Variant A list is separate: its items are in the HTML, and `variant-a/js/products.js` filters those.

Home category cards link here with a query string, and the animal select shows that choice. Livestock, poultry, and pet food use the product group (`?animal=livestock`, `?animal=poultry`, `?animal=pet`). The supplies card links to the full list, because no supply items are in the catalog yet. A feed-type link uses `?type=`, and a search link uses `?q=`. The count line reads “Showing 3 of 7,” and it updates as the list changes.

There is no organic filter. Do not add one, and do not set `data-organic`, until the mill confirms which products are organic. The script does not read that attribute.

Animal type:

| Option | `value` |
| --- | --- |
| All | *(empty)* |
| Livestock | `livestock` |
| Poultry | `poultry` |
| Pet food | `pet` |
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

Livestock, Poultry, and Pet food match the product group. The other animal options match the animal tags on each item. Dairy cattle, beef cattle, and calves are separate because the page already lists those lines separately. Chickens is the poultry line named on the page (the products are chicken feed). A specific animal such as Chickens can also match a livestock item that lists that animal.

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

On the root site, add an object in `data/products.js`. Keep `image` as a local file, and add the price and picture sources to `SOURCES.md`. Do not invent a product, a price, or a picture.

The archived Variant A list is still HTML. Add an item there in the matching section only if that archive is being edited. Keep the words already confirmed for the mill. Do not add a brand, a price, or a product that is still only in a `TODO(owner)` comment.

```html
<li data-product data-animals="dairy" data-types="supplements">Custom dairy supplements</li>
```

- `data-animals` — one or more animal `value`s, separated by spaces. Omit it when the item is not for one animal. Salts, fertilizer, and other farm supplies have no animal.
- `data-types` — one or more feed-type `value`s, separated by spaces.
- A shared line stays one item. "Goat, sheep, pig, and llama feed" is tagged `goat sheep pig llama`, not split into four products.
- A new animal or feed type needs a new `<option value="...">` in that select, using the same token on the items. Do not invent an option the page does not already carry.
- `data-organic="true"` is reserved for later. Leave it off until the mill confirms it, and add a filter for it only then.

If nothing matches, the root page says “No items match.” The archived Variant A page still points an empty filter result at the mill phone.

## Hosting

A GitHub Actions workflow (`.github/workflows/pages.yml`) deploys the repository root on every push to `main`, using `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`. The workflow does not run until that push lands on `main`. This branch does not change repository visibility.

`.nojekyll` is at the repository root so Pages serves these files as they are, instead of running them through Jekyll.

`robots.txt` disallows all crawlers. Every HTML page, including the archived Variant A pages, has `<meta name="robots" content="noindex, nofollow">`. The site is not offered for indexing yet.

`mickelsonfeed.com` already exists and was still a parked GoDaddy page when this copy was written (November 2026). Do not point that domain here until someone changes DNS on purpose.

When a public URL exists, add absolute `og:image` and canonical URLs. The Open Graph tags are relative for now, which is enough while checking the site locally and not enough for Facebook or Slack.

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

1. **Hours.** Do not publish a schedule. MapQuest, exa.ai, Voofla, and Vet Lookup show weekdays 9 AM–5 PM and Saturday 8 AM–12 PM. YellowBot and CMac show 7:30 AM–5:00 PM weekdays. Nextdoor shows 9:00 AM–3:00 PM. The Fromm page shows a garbled 7:30 PM–6:00 PM. The Facebook page listed no hours. The root contact page leaves an HTML comment where a schedule can be added later, and it does not publish hours.
2. **Storefront photograph.** The home banner is a drawing of a mill skyline, not a photograph of the storefront. The About page uses a temporary exterior photo from the mill's Facebook page. Replace both with owner-supplied photos. Do not use a generated picture of the building.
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

- The Pages workflow deploys only after a push to `main`. Do not change repository visibility or DNS from this branch.
- Set an absolute Open Graph image URL and canonical links once the host is known.
- If the site is served from a project subpath, check `404.html`. Its links are relative, so they resolve for a missing URL like `/missing` and not for a deeper path like `/a/b`.
