import express from "express";
import { createAnimalsHandler } from "./animals.js";

export function createAnimalsApp(apiKey) {
  const app = express();
  const handleAnimals = createAnimalsHandler();

  app.get("/api/animals", async (_request, response) => {
    const result = await handleAnimals(apiKey);
    response.status(result.status).json(await result.json());
  });

  return app;
}
