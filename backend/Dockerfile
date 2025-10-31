FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
COPY prisma.config.ts ./
COPY .env ./
COPY tsconfig.json ./

COPY src ./src

RUN npm i 


RUN npm run prisma:generate
RUN npm run build

FROM node:24-alpine AS runner

WORKDIR /app

COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/dist ./dist

RUN npm ci --only=production 


EXPOSE 8000

CMD ["npm","run", "start"]
