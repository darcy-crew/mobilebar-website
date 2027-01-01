# mobilebar.ca

mobilebar.ca is a static site of startup resources for people starting a mobile bar in Canada. It publishes free guides, a live alcohol-quantity calculator, and pages for downloads, giveaways, premium files, a podcast and webinars, Booking Desk, and a later coaching offer. Darcy and Cindy, who run Bubbles and Brews Canada in Calgary, are the people behind it.

The site is built with [Eleventy](https://www.11ty.dev/) 3. Pages live in `src/` as Nunjucks. Guides live in `src/guides/articles/` as Markdown. The generated site is written to `_site/`, which is not committed.

## Scripts

```bash
npm install
npm run dev
npm run build
```

`npm run dev` serves the site locally and rebuilds when files change. `npm run build` writes the production site to `_site/`.

## Netlify

The repo includes `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `_site`
- Node: 22

The live Netlify project is `mobilebar-ca`, with `https://mobilebar.ca` as the primary URL. Production has been published by manual drop deploys, so connecting this repo for Git continuous deployment is still required before a push to `main` updates the public site.

Enable Netlify Forms detection so the contact form, the email-list forms, the calculator email form, the coaching waitlist and the topic suggestion are created. Set the form notification email to `hello@mobilebar.ca` so submissions reach a person, and confirm that address in Netlify if it is not already a team member. Forms post to `/thank-you/` or `/thank-you/message/` and include a honeypot field named `bot-field`. The public contact email on the site is `hello@mobilebar.ca`.

## Add a guide

Create `src/guides/articles/your-slug.md`. `src/guides/articles/articles.11tydata.js` sets the layout, the `guide` tag, and the permalink `/guides/your-slug/`.

Front matter:

| Field | Purpose |
| --- | --- |
| `title` | Page heading and the title used in cards |
| `description` | Meta description and the deck under the title. Aim for 140–160 characters |
| `category` | One of `starting-out`, `licences-insurance`, `pricing`, `booking-clients`, `menus-event-day` |
| `order` | Sort order in the guides collection |
| `date` | Published date (`YYYY-MM-DD`) |
| `featured` | `true` if it should appear on the home page |
| `download` | Optional key from `src/_data/downloads.js`: `checklist`, `calculator`, `inquiry`, or `starter` |
| `regulatory` | `true` to show the “not advice” note |

Write in Canadian English. Do not invent testimonials, guest names, legal entity names, or prices presented as facts. Teaching numbers in a pricing article must be labelled as made-up.

## Logo

Use the logo only through `src/_includes/partials/logo.njk`. Do not stretch it, recolour it, or add a shadow. The file on the page is a uniform scale of the supplied PNG (with a WebP source). The home hero wraps that partial in `hero-logo` so the scale stays even. Do not draw a replacement mark.

Brand colours already in the CSS: navy `#1E2E3D`, cream `#F6F3EC`, amber `#B86B28`, steel `#4A6075`.

## Placeholders the owner must fill

These are printed on the site as blanks or stated as unfinished. Do not invent them in a content pass.

- `[Legal name]` on the privacy policy, terms of use, refund policy, and giveaway rules
- `[Mailing address]` on those same pages
- Contact email is now `hello@mobilebar.ca` on the contact page, footer, privacy policy, terms, refund policy and giveaway rules
- Giveaway rules still need a lawyer. Blanks include contest dates and time zone, prize description and approximate retail value, provinces and territories, whether Quebec is included, the skill-testing question and time limit, no-purchase entry method, entry limit, draw date, draw location, selection method, contact method, response window, household and employee exclusion, substitution rule, odds wording, winner publication, and which rule version governs
- CASL consent wording, the record of consent, and the removal process (privacy policy and terms)
- Download licence, once files exist (privacy policy, terms, refund policy)
- Refund window, exceptions, and how a request is reviewed, once a digital product is actually on sale
- Payment provider, not yet chosen (refund policy)
- List of processors besides Netlify, or a confirmation there are none (privacy policy)
- Site content licence and limitation of liability, and the governing province (terms)
- Netlify form notification email in the Netlify dashboard (not a page blank, but required before launch mail works). Use `hello@mobilebar.ca`
- Connect this GitHub repo to the Netlify project so deploys are not manual drops
- Starter Kit price, file formats, and preview images, when the kit is ready to sell
- Pricing calculator, when it exists
- Podcast episode and webinar details, only when a real episode or date exists
- A giveaway, only after finished rules are posted
- Coaching format and price, only when coaching is actually offered
- Photos of Darcy, when a real one is ready. Photos of Cindy and the bar are already on the site
- Keep the Bubbles and Brews Canada Instagram and Facebook links labelled as the bar. The mobilebar.ca accounts are Instagram `https://www.instagram.com/mobilebar.ca/` and Facebook `https://www.facebook.com/profile.php?id=61598094910694`

Booking Desk’s price on this site is the approved offer: **$39 CAD per month for the first 6 months, then $49 CAD per month**, with a 14-day trial and no card. Do not replace it with a different price from bookingdesk.ca unless the owner changes this offer.
