# Abhigya AI Lab

Website for Abhigya AI Lab — Enterprise AI Engineering | Consulting | Professional Training.
Built with React, Vite and Tailwind CSS, deployed to GitHub Pages at https://abhigyaailab.github.io/.

## Tech stack

- **React 19**, **Vite 6**, **Tailwind CSS 4**
- **gh-pages** for deployment (publishes `dist/` to the `gh-pages` branch)
- No router dependency: a ~90-line History API router lives in `src/lib/router.jsx`

## Pages

| URL | Page |
| --- | --- |
| `/` | Home |
| `/ai-solutions/` | AI Solutions |
| `/consulting/` | Consulting services and engagement models |
| `/training/` | Professional training programmes |
| `/case-studies/` and `/case-studies/<slug>/` | Case studies and detail pages |
| `/blog/` | Blog |
| `/about/` | About the founder |
| `/contact/` | Contact (`?topic=consulting`, `corporate-training` or `professional-training` preselects the enquiry type) |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # vite build + scripts/postbuild.mjs
npm run preview
npm run deploy    # build and publish to the gh-pages branch
```

Windows SSL note: if `npm install` fails with a certificate error, run
`$env:NODE_OPTIONS='--use-system-ca'` first.

## How routing works on GitHub Pages

`scripts/postbuild.mjs` runs after `vite build` and:

1. writes `dist/<route>/index.html` for every route, each with its own title,
   description, canonical URL, Open Graph tags and (where relevant) JSON-LD —
   so deep links return HTTP 200 and link previews are correct;
2. writes `dist/404.html`, which renders the in-app Not Found page;
3. generates `dist/sitemap.xml`.

Routes are defined once in `src/data/routes.js`. Case study routes are generated
from `caseStudies` in `src/data/siteData.js`.

## Project structure

```
public/                 static files (logo, favicons, og-image.jpg, robots.txt, .nojekyll)
scripts/postbuild.mjs   per-route HTML, 404.html, sitemap.xml
src/
  data/siteData.js      ALL site content (edit this to change copy)
  data/routes.js        page titles / descriptions
  lib/router.jsx        Link, navigate, useLocation
  lib/usePageMeta.js    runtime title / meta updates
  components/           Navbar, Footer, Hero, Button, Icon, Logo, PageHero,
                        SectionHeader, CTASection, StatusBadge, Contact,
                        ArchitectureDiagram
  components/cards/     ServiceCard, ProgrammeCard, CaseStudyCard, BlogCard, SolutionCard
  components/sections/  shared sections (expertise, consulting, engagement,
                        why-us, testimonials, founder profile)
  pages/                one component per page
```

## Editing content

Everything is in `src/data/siteData.js`. Search for **`OWNER ACTION`** to find
values that still need to be supplied or confirmed.

- **Syllabus links:** set `syllabusHref` on a programme. When it is `null` the card
  shows "Syllabus on request" (linking to the training enquiry) instead of a broken link.
- **Blog:** add an entry to `blogPosts`. Use `status: 'upcoming'` for planned
  articles, `status: 'published'` with an `href` for live ones. Add a `date` only
  if it is the real publication date.
- **Case studies:** add an entry to `caseStudies` (a detail page and sitemap entry
  are generated automatically). Keep `status` honest: `prototype`, `research`,
  `personal`, `consulting` or `available`.
- **Testimonials:** add genuine testimonials to `testimonials`; the section stays
  hidden while the array is empty.
- **Founder photo:** put an approved image in `public/` and set `founder.photo`.
- **Social links:** `contactInfo.linkedin`, `github` and `youtube` drive the footer icons.

## License

Copyright © 2026 Abhigya AI Lab. All rights reserved.
