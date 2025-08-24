import express, { type Application } from "express";
import authRoutes from "./routes/authRoutes.js";
import { globalErrorHandler } from "./middlewares/errorHandler.js";

const app: Application = express();
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use(globalErrorHandler);

app.listen(5000, () => console.log("Server running on port 5000"));

