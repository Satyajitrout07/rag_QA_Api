import express from "express";
import cors from "cors";
import { limiter } from "./middleware/rateLimiter.js";


import authRoutes from "./routes/authRoutes.js";
import docRoutes from "./routes/docRoutes.js";
import askRoutes from "./routes/askRoutes.js";

const app = express();
console.log("✅ app.js loaded");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("WELCOME"));

app.use("/api/ask", limiter);

app.use("/api/auth", authRoutes);
app.use("/api/docs", docRoutes);
app.use("/api/ask", askRoutes);

export default app;
