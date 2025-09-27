// testUser.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const runTest = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Conectado a MongoDB para test de usuarios");

    // Crear usuario de prueba
    const user = new User({
      email: "ignacio@example.com",
      password: "secreto123", // en producción debe ir hasheada con bcrypt
      nombre: "Ignacio"
    });

    await user.save();
    console.log("👤 Usuario registrado:", user);

    // Buscar usuario por email
    const found = await User.findOne({ email: "ignacio@example.com" });
    console.log("🔍 Usuario encontrado:", found);

    // Simular login (comparar password)
    if (found.password === "secreto123") {
      console.log("✅ Login exitoso");
    } else {
      console.log("❌ Password incorrecta");
    }

    process.exit();
  } catch (error) {
    console.error("❌ Error en test usuarios:", error.message);
    process.exit(1);
  }
};

runTest();
