# syntax=docker/dockerfile:1
ARG NODE_VERSION=24.7.0

# Backend base install and run dev
FROM node:${NODE_VERSION}-alpine AS ReactBase
WORKDIR /usr/src/app

COPY package*.json /usr/src/app
RUN npm install
COPY . /usr/src/app/


FROM reactbase AS ReactDev
EXPOSE 5173
CMD ["npm ", "run", "dev"]


# React production build
FROM reactbase AS ReactBuild
WORKDIR /usr/src/app
RUN npm run build:n
COPY dist/ ./dist/
CMD ["npm", "run", "start:n"]
EXPOSE 5173

# Backend production with ngnix and expose throught ngnix conf port 80
# FROM node:${NODE_VERSION}-alpine as PostgresProduction
# COPY --from=ReactBuild /usr/src/dist /usr/share/nginx/html
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]


# docker push my-username/myapp image

# use generated image
# image = my-username/myapp:latest .

# docker build -t <image> --target=PostgresBase
# docker build -t <image> --target=PostgresProduction







