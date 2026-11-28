# syntax=docker/dockerfile:1

# Build: the site, then the four PDFs and og.png printed by headless Chromium.
# The Playwright image ships Node and a Chromium that matches the playwright version in package.json.
FROM mcr.microsoft.com/playwright:v1.65.1-noble AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Public URL of the site, for canonical links, Open Graph tags and the PDF footer.
ARG SITE=https://cv.davidemaggi.dev
ENV SITE=$SITE BASE=/
RUN npm test \
 && npm run build \
 && npm run pdf \
 && npm run test:pdf

# Serve: static files only, nginx running as a non-root user on port 8080.
FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
