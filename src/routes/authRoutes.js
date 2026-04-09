import express from "express";
import { register, login } from "../controllers/authController.js";

const router = express.Router();

console.log("✅ authRoutes.js loaded");

router.post("/register", register);
router.post("/login", login);

export default router;
