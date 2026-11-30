# me

Curriculum as Code — oldayr.com

Run `make pdf` with TeX Live and latexmk. Outputs in `dist/`: `OldayrZamudio-es.pdf`, `OldayrZamudio-en.pdf`, and `OldayrZamudio.pdf` (Spanish default). Docker packages the compiled PDFs and website. Woodpecker builds, validates two pages per language, publishes and deploys.

SEO: submit https://oldayr.com/sitemap.xml in Google Search Console. The two language-specific PDFs are canonical index targets; the default alias points canonically to Spanish.
