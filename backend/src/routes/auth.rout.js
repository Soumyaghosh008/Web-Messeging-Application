import express from "express";

const router = express.Router();

router.get("/signup", (req,res) => {
    res.send("Signup Endpoint"); // Fetching the api for signup system.
})

router.get("/login", (req,res) => {
    res.send("Login Endpoint"); // Fetching the api for login system.
})

router.get("/logout", (req,res) => {
    res.send("Logout Endpoint"); // Fetching the api for logout system.
})

export default router;