import express from "express";
import { config } from "./config";
import { playersRouter } from "./routes/players";

const app = express();

app.use(express.json());
app.use("/api/players", playersRouter);

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.listen(config.port, () => {
  console.log(`Roblox tracker backend listening on port ${config.port}`);
});
