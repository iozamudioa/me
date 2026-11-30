# Stage 1: Compile CV
FROM debian:bookworm-slim AS builder

RUN apt-get update && apt-get install -y \
    --no-install-recommends \
    make \
    latexmk \
    texlive-latex-extra \
    lmodern \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY Makefile .
COPY cv/ cv/

RUN make pdf

# Stage 2: Web server
FROM nginx:stable-alpine

COPY web/ /usr/share/nginx/html/

COPY nginx/default.conf \
    /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist/cv.pdf \
    /usr/share/nginx/html/cv/cv.pdf

EXPOSE 80