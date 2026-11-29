FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends make latexmk texlive-latex-extra lmodern && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY Makefile .
COPY cv/ cv/
CMD ["make", "pdf"]
