import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/user.routes.js";
import connectDb from "./db/db.js";


const app = express();

dotenv.config();

app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));

connectDb();

app.use("/api/user", router);

export default app;