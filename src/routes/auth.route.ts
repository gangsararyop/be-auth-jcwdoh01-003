import { Router } from "express";
import { signIn, signUp } from "../controllers/auth.controller";

const router: Router = Router();

// Register
router.post("/sign-up", signUp);

// Login
router.post("/sign-in", signIn);

export default router;
