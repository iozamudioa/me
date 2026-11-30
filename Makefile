.PHONY: pdf clean
pdf:
	mkdir -p dist
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=cv cv/main.tex
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=cv-en cv/en.tex
clean:
	rm -rf dist
