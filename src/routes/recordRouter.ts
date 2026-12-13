import {Router} from "express";
import {authMiddleware} from "../middlewares/authMiddleware";
import {
  createRecord,
  deleteRecordById,
  getRecordItem,
  getRecordList,
  updateRecord
} from "../controllers/recordController";

const router = Router();

router.post("/record", authMiddleware, createRecord);
router.put("/record", authMiddleware, updateRecord);
router.get("/record/:id", authMiddleware, getRecordItem);
router.post("/record/list", authMiddleware, getRecordList);
router.delete("/record/:id", authMiddleware, deleteRecordById);

export default router;