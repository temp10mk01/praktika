import express from "express";
import { registerUser, loginUser, googleLogin } from "./authController.js";
import authMiddleware from "./authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/google", googleLogin);

router.get("/me", authMiddleware, async (req, res) => {
  res.json(req.user);
});

export default router;
