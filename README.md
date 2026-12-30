# Kyle Deverell, Portfolio

Personal portfolio for Kyle Deverell, Business Intelligence Specialist at Interac Corp. in Toronto. Built from his July 2026 resume plus his Notion profile page, with structure inspired by matthewmaceachern.netlify.app. The resume is the source of truth for current role, numbers and dates; the Notion page predates the Interac role and supplies the engineering projects, core values, travel and interests.

Live: https://mattmac02.github.io/kyle-deverell-portfolio/

## Design direction

- Audience: hiring managers and collaborators. Job: prove BI impact fast. Primary action: contact by email or LinkedIn.
- Technical minimal in the Apple and Aesop line, with Linear hairlines and numbered rows. Named system: Vercel Geist tokens and anatomy (Geist Sans, Geist Mono, near neutral surfaces, hairline borders).
- White minimalist brief overrides the moving gradient default in the excellent web UI design skill: white and #f7f7f4 surfaces dominate, ink #1a1a18, and a muted sage and olive palette (about #7a8464 for large type, darkened to #55603f for small text) taken from a Dribbble portfolio reference Matt supplied. Principles borrowed, not copied: oversized name as the hero object with small labels tucked above the letterforms, a sage panel the name overlaps, circular menu button with year opposite, very large section headings with small grey copy, and stats separated by hairline dividers.
- Editorial serif italic for emphasis in body headlines, mono for labels and numbers, generous whitespace, no glass cards, no emoji icons. The hero is portrait led like the reference: the oversized name overlaps a sage panel holding Kyle's portrait, with a small scroll cue in the panel corner. Hero stats appear once, in the stats row below the panel. A placeholder portrait ships for now (see below).
- Transitions: hero load stagger, scroll reveals, sticky nav with backdrop blur on scroll, animated stat counters, underline sweep nav, row shift on hover, smooth experience accordion. All honour prefers-reduced-motion, and content stays visible if JavaScript fails.
- Mobbin MCP was not connected in the build session, so no Mobbin search was run. Governing references: Apple for restraint and type, Linear for hairlines and rows, Aesop for whitespace.

## Stack

Static HTML, CSS and JavaScript. No build step. Deployed to GitHub Pages by the workflow in `.github/workflows/pages.yml` on every push to `main`.

## Files

- `index.html`: content and structure
- `styles.css`: design tokens, layout, transitions, mobile composition
- `script.js`: nav state, mobile menu, reveals, counters, accordion
- `favicon.svg`: KD monogram
- `assets/kyle-placeholder.svg`: placeholder portrait

## Swapping in Kyle's photo

Replace the single `img.hero-portrait` element in `index.html`: save the real photo as `assets/kyle.jpg`, change the `src` to that path, and update the `alt` text to describe Kyle. Recommended: portrait crop, about 1200 x 1500 px (4:5), subject centred with headroom. The CSS already applies `object-fit: cover` with `object-position: center 22%`, so the focal point sits on the face. Delete the placeholder SVG once the real photo is in.

## Content notes

- Sections: About Me (with core values: Collaboration, Authenticity, Growth Mindset), Recent Work at Interac, What I Do, Engineering Projects from Queen's (RowTech Pro, walking and jumping classifier, GlobeTrotter, plus three earlier builds), Experience, Skills and Education, Beyond Work, Contact.
- LinkedIn conflict to resolve: the resume links to linkedin.com/in/kyleevelyngrace and the Notion page links to linkedin.com/in/kyledeverell. The site currently uses the resume link. Confirm the correct profile with Kyle and update both links in `index.html` if needed.

## Privacy note

Kyle's phone number from the resume is intentionally not published. Contact actions are email and LinkedIn only.
