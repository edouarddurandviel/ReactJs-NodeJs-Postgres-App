
ARG NODE_VERSION=24.7.0

# Backend base install and run dev
FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci

FROM base AS dev
ENV NODE_ENV=docker
COPY . .
EXPOSE 3000

CMD ["npm", "run", "dev"]


# Backend production build and expose throught ngnix conf port 80
FROM base AS build
ENV NODE_ENV=production
COPY . .
RUN npm run esbuild:prod

FROM node:${NODE_VERSION}-alpine AS prod
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --omit=dev


# -----------------------------------------------
# 5. Production runtime
# -----------------------------------------------
FROM node:${NODE_VERSION}-alpine AS prod
WORKDIR /usr/src/app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=prod --chown=node:node /usr/src/app/node_modules ./node_modules
COPY --from=build --chown=node:node /usr/src/app/dist ./dist
COPY --chown=node:node package*.json ./

USER node

EXPOSE 3000

CMD ["npm", "run", "esbuild:start"]


# docker compose up -d

# docker compose up -d --build postgres-backend
# --build => it targets build clause, of postgres-backend service
# using dockerfile for PostgresBuild stage herited from Base specificly.
# but default is build: configuration from docker-compose.yaml .

# docker push my-username/myapp image

# use generated image
# image = my-username/myapp:latest .

# docker build -t <image> --target=PostgresBase
# docker build -t <image> --target=PostgresProduction




