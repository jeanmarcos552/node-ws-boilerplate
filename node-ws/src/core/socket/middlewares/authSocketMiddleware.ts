// import jwt from "jsonwebtoken";
// import { env } from "../../config/env";

// Se não estiver usando autenticação JWT ainda, simplifique o middleware
export function authSocketMiddleware(socket: any, next: any) {
  // Por enquanto, aceita todas as conexões
  next();
}
