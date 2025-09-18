# backend1/Dockerfile (same for backend2/ and backend3/)
FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 10063 
CMD ["node", "index.js"]
