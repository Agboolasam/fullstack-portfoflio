FROM node:lts AS build

WORKDIR /app/client

COPY client/package*.json ./
RUN npm ci

COPY ./client/ ./

RUN ls -la && ls -la src/

RUN npm run build

FROM node:lts AS production

WORKDIR /app/server

COPY server/package*.json ./
RUN npm ci  --only=production

COPY ./server/ ./

COPY --from=build /app/client/dist ./client/dist

EXPOSE 5000

CMD ["node", "index.js"]
