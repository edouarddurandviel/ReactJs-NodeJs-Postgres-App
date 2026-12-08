# syntax=docker/dockerfile:1
ARG NODE_VERSION=24.7.0

# React base install
FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /usr/src/app
COPY package*.json /usr/src/app
RUN npm install
COPY . /usr/src/app/

# React dev
FROM base AS dev
EXPOSE 5173
CMD ["npm ", "run", "dev"]


# React production build
FROM base AS build
WORKDIR /usr/src/app

RUN npm run esbuild:prod

COPY dist/ ./dist/

CMD ["npm", "run", "esbuild:start"]

EXPOSE 5173

# Backend production with ngnix and expose throught ngnix conf port 80
# FROM node:${NODE_VERSION}-alpine as PostgresProduction
# COPY --from=reactbuild /usr/src/dist /usr/share/nginx/html
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]


# docker push my-username/myapp image

# use generated image
# image = my-username/myapp:latest .

# docker build -t <image> --target=base
# docker build -t <image> --target=prod







