FROM nginx:stable-alpine
COPY web/ /usr/share/nginx/html/
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY dist/OldayrZamudio-es.pdf /usr/share/nginx/html/cv/OldayrZamudio-es.pdf
COPY dist/OldayrZamudio-en.pdf /usr/share/nginx/html/cv/OldayrZamudio-en.pdf
COPY dist/OldayrZamudio.pdf /usr/share/nginx/html/cv/OldayrZamudio.pdf
COPY dist/full/OldayrZamudio-es.pdf /usr/share/nginx/html/cv/full/OldayrZamudio-es.pdf
COPY dist/full/OldayrZamudio-en.pdf /usr/share/nginx/html/cv/full/OldayrZamudio-en.pdf
EXPOSE 80
