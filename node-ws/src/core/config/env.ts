import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: Number(process.env.PORT || 3001),
  WS_HTTP_API_KEY: process.env.WS_HTTP_API_KEY || "",
  JWT_SECRET: process.env.JWT_SECRET || "change-me",
};
