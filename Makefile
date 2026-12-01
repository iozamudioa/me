.PHONY: pdf clean
pdf:
	mkdir -p dist
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=OldayrZamudio-es cv/main.tex
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=OldayrZamudio-en cv/en.tex
	cp dist/OldayrZamudio-es.pdf dist/OldayrZamudio.pdf
	mkdir -p dist/full
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist/full -jobname=OldayrZamudio-es cv/full/main.tex
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist/full -jobname=OldayrZamudio-en cv/full/en.tex
clean:
	rm -rf dist
