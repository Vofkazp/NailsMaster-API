import {Router} from "express";
import {authMiddleware} from "../middlewares/authMiddleware";
import {
  createService,
  deleteServiceById,
  getServiceItem,
  getServiceList,
  updateService
} from "../controllers/serviceController";

const router = Router();

router.post("/service", authMiddleware, createService);
router.put("/service", authMiddleware, updateService);
router.get("/service/:id", authMiddleware, getServiceItem);
router.post("/service/list", authMiddleware, getServiceList);
router.delete("/service/:id", authMiddleware, deleteServiceById);

export default router;