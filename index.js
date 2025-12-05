// ----- IMPORTS -----
import dotenv from "dotenv";
import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

// DB + Middleware + Routes
import connectDB from "./config/db.js";
import logger from "./middleware/logger.js";
import userRoutes from "./routes/userRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";

// ----- CONFIG ---weew--
dotenv.config();
connectDB();

const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://face-attendace-client.netlify.app/",
    ],
    credentials: true,
  })
);
app.use(express.json());
app.use(logger);

// ----- ROUTES -----
app.use("/api/users", userRoutes);
app.use("/api/attendance", attendanceRoutes);

app.get("/", (req, res) => {
  res.send("API Running with Socket.io");
});

// ----- SERVER + SOCKET.IO -----
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // change to Netlify URL in production
  },
});

// Socket listener
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// ----- START SERVER -----
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);

// EXPORT SOCKET + SERVER
export { io, server };
