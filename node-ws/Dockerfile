FROM node:20-alpine

WORKDIR /usr/src/app

# Habilitar corepack para usar yarn
RUN corepack enable

COPY package.json yarn.lock* ./

RUN yarn install --frozen-lockfile --production=false

COPY . .

RUN yarn build

EXPOSE 3001

CMD ["node", "dist/index.js"]