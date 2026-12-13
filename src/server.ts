import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import { logger } from "./middlewares/logger";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRouter";
import serviceRoutes from "./routes/serviceRouter";
import recordRoutes from "./routes/recordRouter";

dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());
app.use(logger);

// Роуты
app.use("/api/auth", authRoutes);
app.use("/api", userRoutes);
app.use("/api", serviceRoutes);
app.use("/api", recordRoutes);

// DB
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
