import mongoose from "mongoose";

const AttendanceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, default: Date.now },
  time: { type: String, default: "present" },
});

export default mongoose.model("Attendance", AttendanceSchema);
