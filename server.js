import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname } from "path";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();
const port = process.env.PORT ?? 3000;

connectDB();

app.use(cors({ origin: process.env.FRONT_URL ?? "*", credentials: false }));
app.use(express.json());

app.use("/auth", authRoutes);

app.listen(port, () => {
  console.log("Servidor rodando na porta", port);
});
