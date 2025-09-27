// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

// Evita error de "OverwriteModelError"
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
