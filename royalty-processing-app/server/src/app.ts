import express from "express";
import cors from "cors";
import { songs } from "./songs.data";

export const createApp = () => {
  const app = express();
  app.use(cors());
  app.get("/api/songs", (_req, res) => {
    try {
      res.json(songs);
    } catch (err) {
      res.status(500).json({ error: (err instanceof Error ? err.message : "Unknown error") });
    }
  });
  return app;
};