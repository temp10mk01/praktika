import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import itemRouter from "./routes/itemRoutes.js";

dotenv.config();

const app = express();
app.use(cors())
app.use(express.json());
app.use("/api/items", itemRouter);

const PORT = process.env.PORT;

app.listen(PORT, console.log(`Server is running on port: ${PORT}`))
