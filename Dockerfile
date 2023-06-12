# syntax=docker/dockerfile:1.2
FROM node:14 AS builder

# Build the frontend application
WORKDIR /.
COPY package.json .
COPY package-lock.json .
COPY src ./src
COPY tsconfig.json .
COPY public ./public
RUN npm install

RUN npm run build

# EXTERNAL STAGE
FROM nginx:stable-alpine

COPY --from=builder /build /usr/share/nginx/html

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
