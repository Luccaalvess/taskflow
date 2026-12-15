import express from "express";
import cors from "cors";
import { router as projectRoutes } from "./routes/projectRoutes.js";
import { router as taskRoutes } from "./routes/taskRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use(projectRoutes);
app.use(taskRoutes);


export { app };