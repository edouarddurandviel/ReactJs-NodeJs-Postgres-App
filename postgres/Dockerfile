
ARG NODE_VERSION=24.7.0

# Backend base install and run dev
FROM node:${NODE_VERSION}-alpine AS backend-deps
WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci



FROM backend-deps AS backend-dev
ENV NODE_ENV=development

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]


# Backend production build and expose throught ngnix conf port 80
FROM backend-deps AS backend-build
ENV NODE_ENV=production

COPY . .

RUN npm run build:esbuild



FROM node:${NODE_VERSION}-alpine AS backend-prod-deps

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci --omit=dev


# -----------------------------------------------
# 5. Production runtime
# -----------------------------------------------
FROM node:${NODE_VERSION}-alpine AS backend-production

WORKDIR /usr/src/app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=backend-prod-deps --chown=node:node /usr/src/app/node_modules ./node_modules
COPY --from=backend-build --chown=node:node /usr/src/app/dist ./dist
COPY --chown=node:node package*.json ./

USER node

EXPOSE 3000

CMD ["npm", "run", "start:esbuild"]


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




