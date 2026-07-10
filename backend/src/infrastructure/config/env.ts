import dotenv from "dotenv";
dotenv.config();

export const env={
    NODE_ENV:process.env.NOD_ENV ?? "development",
    PORT:Number(process.env.PORT) ?? 5000,
    MONGO_URI: process.env.MONGO_URI ?? "",
    JWT_SECRET: process.env.JWT_SECRET ?? "",
    JWT_EXPIRES: process.env.JWT_EXPIRES ?? "1d",
    BCRYPT_SALT: Number(process.env.BCRYPT_SALT ?? 10),
};

if (!env.MONGO_URI) {
  throw new Error("MONGO_URI is missing in .env");
}

if (!env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in .env");
}