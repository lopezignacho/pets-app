// test.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Pet from "./models/Pet.js"; // importamos el modelo

dotenv.config();

const runTest = async () => {
  try {
    // Conectar a Mongo
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Conectado a MongoDB para test");

    // Crear mascota de prueba
    const pet = new Pet({
      tag: "PET123",
      nombre: "Canela",
      raza: "Shar Pei",
      edad: "3 Años",
      tutor: "Ignacio López",
      telefono: "+56986664713",
      notas: "Le gusta mucho correr"
    });

    await pet.save();
    console.log("🐶 Mascota guardada:", pet);

    // Consultar mascota
    const found = await Pet.findOne({ tag: "PET123" });
    console.log("🔍 Mascota encontrada:", found);

    process.exit(); // cerrar script
  } catch (error) {
    console.error("❌ Error en test:", error.message);
    process.exit(1);
  }
};

runTest();
