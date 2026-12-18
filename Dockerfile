# Site 100 % prérendu (nuxt generate) : build Node, puis service statique par nginx.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Identifiant GA4 public, figé dans le site au build (une variable d'exécution serait sans effet sous nginx).
ARG NUXT_PUBLIC_GA_ID=G-09FGSRB3PT
ENV NUXT_PUBLIC_GA_ID=$NUXT_PUBLIC_GA_ID
RUN npm run generate && node scripts/generate-nginx-redirects.mjs

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/.output/affiliates.nginx.conf /etc/nginx/snippets/affiliates.conf
COPY --from=build /app/.output/public /usr/share/nginx/html
EXPOSE 80
