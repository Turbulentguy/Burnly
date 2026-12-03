import express from "express";
import router from "./routes/index.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import env from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";

const app = express();

app.use(cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
    exposedHeaders: ["Retry-After"]
}));

app.use(express.json());
app.use(cookieParser());
app.use("/api", router);
app.use(notFound);
app.use(errorHandler);

export default app;