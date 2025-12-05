import express from "express";
import {
  getAllAttendance,
  markAttendance,
} from "../controllers/attendanceController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
const router = express.Router();
// student mark attendnace
router.post("/mark", protect, markAttendance);
// only admin can see all attendance
router.get("/all", protect, adminOnly, getAllAttendance);
export default router;
