import {Router} from "express";
import {register, login, refresh, getCurrentUser} from "../controllers/authController";
import {authMiddleware} from "../middlewares/authMiddleware";

const router = Router();

router.post("/login", login);
router.post("/register", register);
router.post("/refresh", refresh);
router.get("/get_current_user", authMiddleware, getCurrentUser);

export default router;
