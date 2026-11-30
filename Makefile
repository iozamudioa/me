.PHONY: pdf clean
pdf:
	mkdir -p dist
	rm -f dist/cv-thumb.png dist/cv-en-thumb.png
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=cv cv/main.tex
	latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=cv-en cv/en.tex
	pdftoppm -f 1 -l 1 -scale-to 256 -png -singlefile dist/cv.pdf dist/cv-thumb
	pdftoppm -f 1 -l 1 -scale-to 256 -png -singlefile dist/cv-en.pdf dist/cv-en-thumb
	latexmk -g -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=cv cv/main.tex
	latexmk -g -pdf -interaction=nonstopmode -halt-on-error -outdir=dist -jobname=cv-en cv/en.tex
clean:
	rm -rf dist
