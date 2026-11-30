.PHONY: pdf clean
pdf:
	mkdir -p dist
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=OldayrZamudio-es cv/main.tex
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=OldayrZamudio-en cv/en.tex
	cp dist/OldayrZamudio-es.pdf dist/OldayrZamudio.pdf
clean:
	rm -rf dist
