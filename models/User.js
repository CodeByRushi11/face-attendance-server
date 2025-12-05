import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  aadhaar: { type: String }, //here we add addhar input feild so note that <=====
  password: { type: String, required: true },
  faceDescriptor: {
    type: [Number],
    required: true,
  },
  role: { type: String, enum: ["student", "admin"], default: "student" },
  // createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", UserSchema);
