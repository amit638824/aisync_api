import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: process.env.PORT,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpire: process.env.JWT_EXPIRE,
  OPENAI_API_KEY:process.env.OPENAI_API_KEY,
};
