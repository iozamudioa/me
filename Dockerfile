FROM nginx:stable-alpine
COPY web/ /usr/share/nginx/html/
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY dist/cv.pdf /usr/share/nginx/html/cv/cv.pdf
COPY dist/cv-en.pdf /usr/share/nginx/html/cv/cv-en.pdf
EXPOSE 80
