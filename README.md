# Faculty of Computing & Information Technology — website

A seven-page front-end project for the Web Technology course: **HTML, CSS and JavaScript**, no
frameworks, no build step, no backend. It opens by double-clicking `index.html`.

Built by **Noureldin Negm, Mohamed Reda, Mohamed Esam and Mahmoud Eldamaty**.
Faculty names, dates, fees and figures are fictional examples written for the project.

## Pages

| File | Page | What is on it |
| --- | --- | --- |
| `index.html` | Home | Hero, key numbers that count up, the four departments, the campus-tour video, the semester calendar table, news |
| `about.html` | About | Dean's message, mission and vision, history timeline, the faculty's organisation (headings h3–h6) |
| `programs.html` | Programs | Programme cards, the full study plan table, a sortable comparison table, a sortable exam timetable |
| `admissions.html` | Admissions | Six application steps, the documents checklist, the fees table, a fee estimator, an FAQ accordion, scholarships |
| `campus-life.html` | Campus life | The campus tour video, a photo gallery, the student clubs, a typical day, the facilities |
| `faculty.html` | Faculty | The faculty table with office hours, research groups |
| `contact.html` | Apply & contact | The application form (validated in JavaScript), contact details, an embedded map |

Folders: `css/` (one shared `base.css` plus one stylesheet per page), `js/`, `img/`, `media/`.

## The nine requirements on the evaluation sheet

1. **Website structure** — seven HTML pages, each with `<!DOCTYPE html>`, `lang`, `dir`, `head`,
   `title`, `meta description`, `meta viewport`, a semantic body, and organised folders
   (`css/`, `js/`, `img/`, `media/`).
2. **Navigation** — the same navbar and footer on all seven pages, the current page marked with
   `aria-current`, every internal link resolving, and external links to the Sinai University site,
   MDN, W3C and Wikipedia in the footer.
3. **Text and semantic HTML** — headings `h1`–`h6` (the full set is on `about.html`; every page has
   exactly one `h1`), paragraphs, `strong`, `em`, `mark`, `abbr`, `code`, `cite`, `small`,
   `blockquote`, and the semantic elements `header`, `nav`, `main`, `section`, `article`, `aside`,
   `footer`, `figure`.
4. **Images, multimedia and lists** — every image has real alt text; the campus-tour video with a
   poster (`media/campus-tour.mp4`, 23 seconds, built from the site's own photographs); a Google
   Maps iframe on `contact.html`; a bulleted list with custom markers (`ul.bullets`), an ordered
   list (`ol.steps`, `ol.timeline`), and nested lists on `admissions.html`, `campus-life.html` and
   `programs.html`.
5. **Tables** — header rows with `th` and `scope`, `colspan` and `rowspan` (the study plan and the
   fees table), borders, zebra rows, row hover, and sortable columns on two tables.
6. **HTML form** — text, email, password (with confirm and a strength meter), radio, checkbox,
   select, textarea and submit, every control labelled, required fields marked.
7. **CSS selectors and link states** — element selectors, class selectors and id selectors
   (`#main`, `#site-header`, `#nav-toggle`), and `:link`, `:visited`, `:hover`, `:active` styled
   on `.link` and on the navigation, footer and email links.
8. **CSS styling and layout** — one external stylesheet per page on top of a shared base, a colour
   and type system in custom properties, the box model throughout, and Flexbox for the header,
   buttons, form rows, cards and footer.
9. **JavaScript** — form validation with per-field messages (`js/contact.js`), event handling
   (theme switch, table sorting, accordion, fee estimator, counters, scroll events), and page
   content changed through the DOM (the result panel that replaces the form, the live estimate,
   the sorted tables).

## Extras

- **Light and dark theme** with a switch in the header; the choice is remembered in
  `localStorage` and the page follows the system setting until the visitor chooses.
- **Accessibility**: skip link, focus styles, `aria-*` on the toggle, accordion and sortable
  headers, labels on every field, `role="alert"` on error messages.
- **Responsive** from 360 px up; tables scroll sideways on phones.

## Notes

- The form is front-end only: it validates, then shows a summary. Nothing is sent anywhere.
- The embedded Google map needs an internet connection; everything else works offline.
- Course codes, credit hours, fees and dates are demonstration data.
