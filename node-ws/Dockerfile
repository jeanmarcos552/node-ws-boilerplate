# ---- Etapa 1: build ----
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

RUN corepack enable

COPY package.json yarn.lock* ./
RUN yarn install --frozen-lockfile

COPY . .
RUN yarn build

# ---- Etapa 2: produção ----
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

RUN corepack enable

COPY package.json yarn.lock* ./
RUN yarn install --frozen-lockfile --production=true

COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3001

CMD ["node", "dist/index.js"]
