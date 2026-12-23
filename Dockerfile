FROM node:22-alpine
WORKDIR /app
COPY package.json index.mjs README.md ./
ENTRYPOINT ["node", "index.mjs"]
