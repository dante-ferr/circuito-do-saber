# syntax=docker/dockerfile:1
FROM node:20-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Sanity settings are read at build time too: the home page is prerendered
# and the Studio (/admin) is a client bundle. Empty values fall back to the
# public project defined in src/sanity/env.ts.
ARG SANITY_STUDIO_PROJECT_ID=""
ARG SANITY_STUDIO_DATASET=""
ARG SANITY_STUDIO_API_VERSION=""
ENV SANITY_STUDIO_PROJECT_ID=$SANITY_STUDIO_PROJECT_ID \
    SANITY_STUDIO_DATASET=$SANITY_STUDIO_DATASET \
    SANITY_STUDIO_API_VERSION=$SANITY_STUDIO_API_VERSION \
    NEXT_PUBLIC_PROJECT_ID=$SANITY_STUDIO_PROJECT_ID \
    NEXT_PUBLIC_DATASET=$SANITY_STUDIO_DATASET

COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:20-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/.next ./.next
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/next.config.mjs ./
USER node
EXPOSE 3000
CMD ["npx", "next", "start", "-p", "3000"]
