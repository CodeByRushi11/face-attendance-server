import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
// register user
export const registerUser = async (req, res) => {
  // res.send("Registeerr controller working !");
  try {
    const { name, email, password, faceDescriptor, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All feilds are required" });
    }
    // check if user exits
    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "User is already exists" });
    }
    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // save new error
    const user = User.create({
      name,
      email,
      password: hashedPassword,
      faceDescriptor,
      role,
    });
    res.status(201).json({
      message: "User registered successfuly",
      token: generateToken(user._id, user.role),
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
// login user
export const loginUser = async (req, res) => {
  // res.send("Login controller working !");
  try {
    const { email, password } = req.body;
    // find user
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
    // check password
    const correct = await bcrypt.compare(password, user.password);
    if (!correct) return res.status(400).json({ message: "Invalid password" });
    // return token
    res.json({
      message: "Login successful",
      token: generateToken(user._id, user.role),
      role: user.role,
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
