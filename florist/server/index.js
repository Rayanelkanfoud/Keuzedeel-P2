import { fileURLToPath } from "node:url";
import express from "express";
import { createAnimalsApp } from "./animals-app.js";

const app = createAnimalsApp(process.env.API_NINJAS_KEY);
app.use(express.static(fileURLToPath(new URL("../dist/", import.meta.url))));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Florist is running on port ${port}`);
});
