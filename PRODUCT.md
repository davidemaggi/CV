# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static), plain CSS, minimal JS. Deployed to GitHub Pages; PDFs generated with Playwright from print routes. Confirmed by the user in the approved design spec.

## Users

Hiring managers, recruiters and tech leaders evaluating Davide Maggi for engineering management roles (Engineering Manager, Head of Engineering, Director). They skim fast, often on a laptop between meetings or on a phone from a LinkedIn link, and may print or forward the PDF. Secondary audience: developers who see it shared and pass it along.

## Product Purpose

Davide's CV, bilingual (IT/EN), as a web page and an A4 PDF. Success: the reader understands in seconds that he's a people/delivery manager with deep architecture roots, remembers the format, and contacts him.

## Positioning

The CV is presented as a pull request ("feat: hire Davide Maggi"): career as commits, certifications as passing CI checks, skills as changed files, contact as the merge button. The metaphor is native to the tech hiring world and carries Davide's own humor.

## Capabilities and Constraints

- Tabs: Conversation (summary, reviews, merge), Commits (career), Checks (certs), Files changed (skills + open source projects). Page must work without JS.
- PDF: A4, max 2 pages per language, selectable text.
- No GitHub logos or assets; original palette, type and icons.
- Data lives in `src/data/` (shared facts + per-locale text).

## Brand Commitments

Voice from davidemaggi.dev: informal, self-ironic, Star Wars jokes (Empire supporter), human. All copy goes through the humanizer. Personal site davidemaggi.dev is an OS-style desktop ("DaveOS") with a red "Dark Side" wallpaper; the CV should not copy that concept.

## Evidence on Hand

Real data only: roles 2006 to now, 25 certifications, 5 open source projects, avatar `public/davide-maggi.jpg`, company logos `public/logos/`, project icons `public/projects/`. No testimonials from real people exist; review comments are authored by Davide or labeled bots, never fabricated colleagues.

## Product Principles

- Recruiter first: role, years and contact readable in the first viewport, joke second.
- The metaphor serves the content; every PR element maps to a real fact.
- One source of truth for web and PDF.
