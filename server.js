import express from "express";
import cors from "cors";

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "*",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.get("/", (_req, res) => res.json({
  name: "SUB CHALLENGE WHEEL API",
  status: "online",
  note: "Basis-Server aktiv. Twitch-OAuth und Gift-Sub-Verarbeitung folgen als naechster Schritt."
}));
app.get("/health", (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => console.log(`API listening on ${port}`));
