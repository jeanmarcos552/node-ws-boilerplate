# WebSocket Boilerplate

Projeto boilerplate para servidor WebSocket usando Node.js, TypeScript, Express e Docker.


## 📋 Pré-requisitos

- Docker e Docker Compose
- Node.js 20+ (para desenvolvimento local)

## 🔧 Instalação

1. Clone o repositório
2. Copie o arquivo de ambiente:
   ```bash
   cp node-ws/.env.example node-ws/.env
   ```

## 🐳 Executar com Docker

```bash
docker-compose up --build
```

O servidor estará disponível em `http://localhost:3001`

## 💻 Desenvolvimento Local

```bash
cd node-ws
npm install
npm run dev
```

## Fluxo com Laravel

- Laravel deve validar e calcular `total_checked_in` e `total_remaining`.
- Laravel faz POST para: `POST http://<ws-host>:3001/events/checkin` com header `X-API-KEY`.
- Body:

```json
{
  "event": "checkin",
  "payload": {
    "event_id": 9,
    "total_checked_in": 490,
    "total_remaining": 1510
  }
}
```

### Cliente React Native (exemplo)

- Conectar com `socket.io-client e emit('join_event', { event_id })`.
- Ouvir `socket.on('checkin', payload => ...)`.

---

## Segurança & recomendações (resumo)

- Use HTTPS / WSS.
- Proteja o endpoint `/events/checkin` com `X-API-KEY` (já no exemplo).
- Autentique sockets com JWT emitido pelo Laravel (opcional — recomendo para produção).
- Ative TLS no Nginx/Load Balancer.
- Logging & monitoring (prometheus, grafana) se necessário.

---

## Próximos passos sugeridos

1. Teste local com `docker compose up --build`.
2. Integre o POST do Laravel e verifique os broadcasts.
3. Se precisar de tolerância a falhas / cluster, adicionamos Redis adapter (`socket.io-redis`) e configuremos o `adapter`.
---

## 📝 Scripts

- `npm run build` - Compila TypeScript
- `npm start` - Inicia servidor em produção
- `npm run dev` - Inicia em modo desenvolvimento

## 📄 Licença

ISC
