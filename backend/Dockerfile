# 1. Basis-Image
FROM node:20

# 2. Arbeitsverzeichnis setzen
WORKDIR /usr/src/app

# 3. package.json & package-lock.json kopieren und npm install
COPY package*.json ./
RUN npm install

# 4. Restliche Dateien kopieren
COPY . .


EXPOSE 10065

# 6. Start-Befehl (anpassen, wenn index.js z.B. in src/ liegt)
CMD ["node", "index.js"]
