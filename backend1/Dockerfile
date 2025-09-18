# backend1/Dockerfile
FROM node:20

WORKDIR /app

# Nur package*.json zuerst kopieren und installieren
COPY package*.json ./
RUN npm install

# Jetzt den restlichen Code
COPY . .

EXPOSE 10062
CMD ["node", "index.js"]
