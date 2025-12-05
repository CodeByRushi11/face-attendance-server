import Attendance from "../models/Attendance.js";
import { io } from "../server.js"; // correct single import

// 🟢 Student marks attendance
export const markAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.create({
      userId: req.user._id,
      status: "present",
      time: new Date().toLocaleTimeString(),
      date: new Date().toLocaleDateString(),
    });

    // 🔥 Notify admin dashboard live
    io.emit("attendance-marked", {
      studentId: attendance.userId,
      status: attendance.status,
      time: attendance.time,
      date: attendance.date,
    });

    return res.status(201).json({ message: "Attendance Marked", attendance });
  } catch (error) {
    return res.status(500).json({ error: "Failed to mark attendance" });
  }
};

// 🟣 Only Admin - Get All Attendance Records
export const getAllAttendance = async (req, res) => {
  try {
    const data = await Attendance.find().populate("userId", "name email role");
    return res.json(data);
  } catch (error) {
    return res.status(500).json({ message: "Cannot fetch attendance" });
  }
};
