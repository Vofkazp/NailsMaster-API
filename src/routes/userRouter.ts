import {Router} from "express";
import {createUser, deleteUserById, getUserItem, getUsersList, updateUser} from "../controllers/userController";
import {authMiddleware} from "../middlewares/authMiddleware";

const router = Router();

router.post("/user", authMiddleware, createUser);
router.put("/user", authMiddleware, updateUser);
router.get("/user/:id", authMiddleware, getUserItem);
router.post("/user/list", authMiddleware, getUsersList);
router.delete("/user/:id", authMiddleware, deleteUserById);

export default router;