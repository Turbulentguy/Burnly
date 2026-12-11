import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number().default(8080),
    CLIENT_ORIGIN: z.string().url(),
    DATABASE_URL: z.string().url(),
    SECRET_KEY: z.string().min(1),
    ALGORITHM: z.string().default("HS256"),
    ACCESS_TOKEN_EXPIRES_IN: z.string().default("30m"),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development")
});

const env = envSchema.parse(process.env);

export default env;