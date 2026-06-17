# Copilot Instructions - WebSocket Boilerplate

## Arquitetura

Este é um **serviço WebSocket Node.js + TypeScript** que segue **Clean Architecture** para broadcast de eventos em tempo real. Projetado para receber eventos via HTTP REST de um backend Laravel e transmitir via WebSocket para clientes React Native.

### Estrutura de Camadas

```
src/
├── index.ts → entry point
├── server.ts → cria HTTP server + Socket.IO
├── core/ → infraestrutura (Express, Socket.IO, config, erros)
│   ├── http/ → Express app, router
│   ├── socket/ → Socket.IO server, handlers, middlewares
│   ├── config/ → env, logger (pino)
│   └── errors/ → error handling (não implementado ainda)
└── app/ → lógica de negócio
    ├── controllers/ → recebem requisições HTTP/Socket
    ├── services/ → lógica de negócio (eventCheckinService, socketRoomService)
    ├── repositories/ → acesso a dados (placeholder)
    └── validators/ → validação de payloads
```

**Regras da arquitetura:**
- `core/` não deve importar de `app/`
- `app/` pode importar de `core/`
- Controllers são finos, delegam para Services
- Services contêm a lógica de negócio

## Fluxo de Dados Principal

1. **Laravel → HTTP POST** `/events/checkin` com `X-API-KEY`
2. **eventCheckinController** valida payload e delega para **eventCheckinService**
3. **eventCheckinService** chama **socketRoomService.broadcast()** para sala `event:{event_id}`
4. **Socket.IO emite** o evento `checkin` para todos os clientes na sala
5. **React Native** recebe via `socket.on('checkin', payload => ...)`

Ver [router.ts](node-ws/src/core/http/router.ts#L19-L26) para autenticação HTTP e [eventSocketHandler.ts](node-ws/src/core/socket/socketHandlers/eventSocketHandler.ts) para handlers Socket.IO.

## Desenvolvimento

**Comandos essenciais:**
- `yarn dev` - Desenvolvimento com hot reload (ts-node-dev)
- `yarn build` - Compila TypeScript para `dist/`
- `yarn start` - Produção (requer build primeiro)
- `docker-compose up --build` - Executa em container

**Deploy em produção (Amazon Lightsail):**
```bash
cd ~/ws-node/node-ws && \
git pull origin main && \
sudo docker stop node-ws && \
sudo docker rm node-ws && \
sudo docker build -t node-ws . && \
sudo docker run -d --name node-ws -p 3001:3001 --env-file .env node-ws && \
sudo docker logs -f node-ws
```

**Variáveis de ambiente obrigatórias** (`.env`):
```
PORT=3001
WS_HTTP_API_KEY=your-secret-key
JWT_SECRET=change-me  # não usado ainda, placeholder para auth futura
```

## Padrões do Projeto

### Autenticação
- **HTTP endpoints**: Protegidos via header `X-API-KEY` comparado com `env.WS_HTTP_API_KEY` (ver [router.ts](node-ws/src/core/http/router.ts#L22-L25))
- **WebSocket**: `authSocketMiddleware` existe mas **atualmente aceita todas as conexões**. JWT não implementado ainda.

### Socket.IO Rooms
Clientes juntam-se a salas com padrão `event:{event_id}`:
- `socket.emit('join_event', { event_id: 9 })` → cliente entra na sala `event:9`
- Broadcasts vão apenas para clientes na sala específica via `ioInstance.to(room).emit(event, data)`
- Ver [socketRoomService.ts](node-ws/src/app/services/socket/socketRoomService.ts) para implementação

### Singleton Pattern
`socketRoomService` usa **singleton pattern** com `init()`:
```typescript
let ioInstance: Server | null = null;
socketRoomService.init(io); // chamado em createSocketServer
```
Necessário porque o Socket.IO server é criado em `core/` mas usado em `app/services/`.

### Logging
- **pino** para logs estruturados (ver [logger.ts](node-ws/src/core/config/logger.ts))
- `console.log` usado em debug temporário - substituir por `logger.info()` em produção
- Logs ativos: conexões/desconexões socket, rotas HTTP, erros

## Pontos de Extensão

### Adicionar novo evento Socket.IO
1. Registrar handler em [eventSocketHandler.ts](node-ws/src/core/socket/socketHandlers/eventSocketHandler.ts):
   ```typescript
   socket.on('novo_evento', (data) => {
     // processar
   });
   ```
2. Criar service em `app/services/` se houver lógica complexa
3. Broadcast via `socketRoomService.broadcast(room, event, data)`

### Adicionar nova rota HTTP
1. Adicionar rota em [router.ts](node-ws/src/core/http/router.ts)
2. Criar controller em `app/controllers/`
3. **Sempre proteger com `X-API-KEY`** (ver padrão existente)

### Implementar JWT Socket Auth
1. Descomentar código em [authSocketMiddleware.ts](node-ws/src/core/socket/middlewares/authSocketMiddleware.ts)
2. Validar token JWT no handshake (query param ou auth header)
3. Rejeitar conexões inválidas com `next(new Error('unauthorized'))`

## Dependências Externas

- **Laravel backend**: Envia eventos via POST `/events/checkin`
- **React Native clients**: Conectam via `socket.io-client`, emitem `join_event`, ouvem `checkin`
- **Futuro Redis adapter**: Para clustering (mencionado no README mas não implementado)

## Problemas Comuns

- **CORS**: Configurado com `origin: "*"` em [socketServer.ts](node-ws/src/core/socket/socketServer.ts#L9-L12) - restringir em produção
- **errorHandler.ts vazio**: Error handling não implementado, controllers usam try/catch direto
- **Yarn vs NPM**: Projeto usa **yarn 1.22.22** (ver `packageManager` em [package.json](node-ws/package.json#L27))
