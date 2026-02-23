import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";
import axios from "axios";

import connectDB from "./config/db.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/review", reviewRoutes);

app.get("/", (req, res) => {
  res.json({ message: "AI Debugger Backend Running 🚀" });
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

// 🔥 Socket.IO setup
const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("Client connected");

  socket.on("lintCode", async (code) => {
    try {
      const response = await axios.post(
        `${process.env.ML_BACKEND_URL}/analyze`,
        { code, language: "python" }
      );

      socket.emit("lintResult", {
        issues: response.data.issues || [],
      });
    } catch (error) {
      socket.emit("lintResult", { issues: [] });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});