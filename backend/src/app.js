import dotenv from "dotenv";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRouter from "./routes/users.routes.js";
import {createServer} from "http";
import { connectToSocket } from "./controllers/socketManager.js";

dotenv.config();

const app = express();
const server = createServer(app);

const io = connectToSocket(server);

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
