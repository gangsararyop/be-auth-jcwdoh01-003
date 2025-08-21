import { Router } from "express";
import { getUsers } from "../controllers/user.controller";
import { authAdmin, authUser } from "../middlewares/auth.middleware";

const router: Router = Router();

// GET Users
router.get("/", authUser, authAdmin, getUsers);

export default router;
