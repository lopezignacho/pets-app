import mongoose from "mongoose";

const petSchema = new mongoose.Schema({
  tag: { type: String, unique: true, required: true },
  nombre: { type: String, required: true },
  raza: String,
  edad: String,
  tutor: String,
  telefono: String,
  notas: String,
}, {
  timestamps: true
});

const Pet = mongoose.model("Pet", petSchema);

export default Pet;
