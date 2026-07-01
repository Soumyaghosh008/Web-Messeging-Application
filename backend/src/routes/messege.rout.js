import express, { Router } from "express";

const router = express.Router();

router.get("/send", (req,res) => {
    res.send("Send Messege Endpoint");
});

export default router;