import express from "express";
import dotenv, { config } from "dotenv"
import autRouts from "./routes/auth.rout.js"
import messegeRouts from "./routes/messege.rout.js"

dotenv.config();
// You can also run following line also.
// const express = require ("express");
const app = express();

const PORT = process.env.PORT || 5173

app.use("/api/auth", autRouts);
app.use("/api/messeges", messegeRouts);

app.listen(PORT, () => console.log(`Server running on the port ${PORT}`));