import express from "express";
import validate from "../middleware/validateZod";
import VerifyAccessToken, { VerifyTrackingToken } from "../middleware/verifyAccessToken";
import Limiter from "../middleware/rateLimit";
import { loginSchema, registerSchema, verifyEmailOtpSchema } from "../validations/authValidation";
import { registerHandler, loginHandler } from "../controllers/auth.controller"; // 👈 import loginHandler

const router = express.Router();

// existing route
router.post("/register", Limiter, registerHandler);

// ✅ add this route
router.post("/login", Limiter, validate(loginSchema), loginHandler);

export default router;
