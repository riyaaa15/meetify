import dotenv from "dotenv";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import status from "http-status";
import { Server } from "socket.io";
import userRouter from "./routes/users.routes.js";
import {createServer} from "http";

dotenv.config();

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

app.use("/api/v1/users", userRouter);

app.get("/home", (req, res) => {
  return res.json({ hello: "world" });
});

const start = async () => {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("MongoDB connected");

  server.listen(process.env.PORT || 8080, () => {
    console.log("App is listening on port 8080!");
  });
};

start();
