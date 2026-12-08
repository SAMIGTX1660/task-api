FROM node:22-bookworm AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

FROM node:22-slim
WORKDIR /app
COPY --from=build /app ./
CMD ["node", "Hello_server.js"]