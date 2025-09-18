# Stage 1: Build React app
FROM node:lts-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# 🔥 Replace default nginx config with your own
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 🔥 Copy the built React files to nginx’s public folder
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 10060
CMD ["nginx", "-g", "daemon off;"]
