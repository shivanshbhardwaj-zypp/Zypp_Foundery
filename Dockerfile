# 1) build the static site (next build -> out/)
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# NEXT_PUBLIC_* values are baked into the files at build time, so pass them as build args
ARG NEXT_PUBLIC_SITE_URL=""
ARG NEXT_PUBLIC_BASE_PATH=""
ARG NEXT_PUBLIC_SHEET_ENDPOINT=""
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# 2) serve out/ with nginx: no Node in the running image, runs as a non-root user on port 8080
FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
