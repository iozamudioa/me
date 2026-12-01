# OLDAYR — Curriculum as Code

**v1.0.0 · Engineering leadership & software architecture**

> Good software should feel invisible.

A personal website and bilingual professional CV built as software: versioned LaTeX source, reusable components, automated builds and continuous delivery.

[oldayr.com](https://oldayr.com) · [Professional profile](https://oldayr.com/professional)

## Download the CV

| Edition | English | Español |
| --- | --- | --- |
| Summary (2-page target) | [PDF](https://oldayr.com/cv/OldayrZamudio-en.pdf) | [PDF](https://oldayr.com/cv/OldayrZamudio-es.pdf) |
| Full (6-page target) | [PDF](https://oldayr.com/cv/full/OldayrZamudio-en.pdf) | [PDF](https://oldayr.com/cv/full/OldayrZamudio-es.pdf) |

## Architecture

```mermaid
flowchart LR
  GitHub --> Woodpecker
  Woodpecker --> LaTeX
  LaTeX --> PDF[Four PDF editions]
  PDF --> Docker
  Docker --> Nexus
  Nexus --> Nginx
  Nginx --> Website[oldayr.com]
```

| Path | Responsibility |
| --- | --- |
| `cv/locales/` | Bilingual summary content |
| `cv/full/` | Extended experience and portfolio |
| `cv/shared/` | Reusable components and visual identity |
| `Makefile` | Local build |
| `.woodpecker.yml` | Build, validation and deployment |

## Build locally

Requires TeX Live, the LaTeX packages used by the source, and latexmk.

```sh
make pdf
```

Summaries are generated in `dist/`, full editions in `dist/full/`. The default PDF alias is the Spanish summary. Use `make clean` to remove generated artifacts.

## Continuous delivery

Woodpecker compiles the four editions, checks PDF existence and metadata, validates the Spanish alias and checks that full editions exceed two pages. Docker packages the website and PDFs; the pipeline validates Nginx, publishes to Nexus and deploys the container. Exact page counts are reviewed visually.

## v1.0.0

- Four bilingual CV editions with a shared editorial identity.
- Three-column education and languages section.
- Engineering portfolio with clickable GitHub repository URLs.
- Source repository link in the final-page footer.
- Two-page summary and six-page full layout targets.

## Discoverability

[Website sitemap](https://oldayr.com/sitemap.xml). Language-specific summary PDFs are canonical index targets.

---

**Oldayr Zamudio**

Coffee. Pragmatic engineering. Sarcasm, responsibly used.
