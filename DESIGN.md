# Demiurge Portfolio — Design Specification

## Aesthetic Direction
**Obsidian × Celestial Blue × Editorial Poster** — inspired by dark sumi-ink illustration, contemporary nocturnal graphic prints (`MUSASHI`, `ENTICING`, `WHITE FLOWERS`), and restrained celestial-blue highlights sampled from reference artwork.

## Color System (`86% / 11% / 3%`)
| Role | Token | Hex / Value | Usage |
|---|---|---|---|
| Primary Canvas | `--c-bg` | `#0b0a0e` | Page ground, obsidian figure integration |
| Elevated Canvas | `--c-bg-alt` | `#13141c` | Posters band, project cards, modal base |
| Hover Surface | `--c-surface` | `#181a25` | Interactive elevated card states |
| Primary Text Ink | `--c-fg` | `#ede5dc` | Masthead, serif headings, body copy |
| Muted Ink | `--c-muted` | `#9699a8` | Summaries, captions, table labels |
| Brand Accent | `--c-accent` | `#4c86c6` | Vertical `1:1.618` chop seal, active borders, CTA fill |
| Interactive Accent | `--c-accent-bright` | `#7cb3e6` | Focus rings, underlined links, numeric indices |

## Typography
1. **Poster Display:** `Big Shoulders Display` (`800`), tracking `-0.025em`, line-height `0.84`
2. **Editorial Serif:** `Newsreader` (`400` / Italic), line-height `0.98–1.18`
3. **UI & Body:** `Switzer` (`400`, `600`), line-height `1.55`, tabular numerals

## Structure & Architecture
- **Framework:** Static Astro (`ClientRouter`) + Lenis smooth scroll + GSAP reveals + clean hash scrolling (`#work`, `#posters`, `#contact`).
- **Pages:** `/` (Poster Hero with cutout Musashi, Selected Works index, Posters & Print grid + Lightbox, About & Contact), `/work/[slug]/` (Case Studies with real UI captures and clean highlight/overview/approach/result flow), and `/404`.
- **University Dossier:** Kept standalone in [university-design-report.html](file:///D:/Projects/Personal/Portfolio/university-design-report.html) (excluded from site build).
