// 1. Import Express and create an app instance.
import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors";
import { petRouter } from "./routes/pets.routes";

const PORT = 8000;

const app: Express = express();
app.use(cors());

app.use("/pets", petRouter);

app.use((req: Request, res: Response<{ message: string }>): void => {
  res.status(404).json({ message: "No endpoint found" });
});

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
