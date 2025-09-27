import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "pets.json");

function readPets() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(raw || "{}");
  } catch (err) {
    return {};
  }
}

function writePets(pets) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(pets, null, 2), "utf8");
}

export const createPet = (req, res) => {
  let { tag, nombre, raza, edad, tutor, telefono, notas } = req.body;
  const imagen = req.file;

  if (!tag || !nombre) {
    return res.status(400).json({ error: "El TAG y el nombre son obligatorios" });
  }

  tag = tag.toUpperCase();

  const pets = readPets();

  if (pets[tag]) {
    return res.status(409).json({ error: "Ya existe una mascota con este TAG" });
  }

  pets[tag] = {
    tag,
    nombre,
    raza,
    edad,
    tutor,
    telefono,
    notas,
    imagenUrl: imagen ? `/uploads/${imagen.filename}` : undefined,
  };

  writePets(pets);

  return res.status(201).json({ message: "Mascota registrada con éxito", pet: pets[tag] });
};

export const getPetByTag = (req, res) => {
  const tag = req.params.tag.toUpperCase();
  const pets = readPets();
  const pet = pets[tag];

  if (!pet) {
    return res.status(404).json({ error: "Mascota no encontrada" });
  }

  return res.json(pet);
};

export const updatePetByTag = (req, res) => {
  const tag = req.params.tag.toUpperCase();
  const pets = readPets();

  if (!pets[tag]) {
    return res.status(404).json({ error: "Mascota no encontrada" });
  }

  const { nombre, raza, edad, tutor, telefono, notas } = req.body;
  const imagen = req.file;

  if (!nombre) {
    return res.status(400).json({ error: "El nombre es obligatorio" });
  }

  pets[tag] = {
    ...pets[tag], // mantener lo anterior
    nombre,
    raza,
    edad,
    tutor,
    telefono,
    notas,
    imagenUrl: imagen ? `/uploads/${imagen.filename}` : pets[tag].imagenUrl,
  };

  writePets(pets);

  return res.json({ message: "Mascota actualizada con éxito", pet: pets[tag] });
};

export const deletePetByTag = (req, res) => {
  const tag = req.params.tag.toUpperCase();
  const pets = readPets();

  if (!pets[tag]) {
    return res.status(404).json({ error: "Mascota no encontrada" });
  }

  if (pets[tag].imagenUrl) {
    const imagePath = path.join(process.cwd(), "uploads", path.basename(pets[tag].imagenUrl));
    fs.unlink(imagePath, (err) => {
      if (err) {
        console.warn("No se pudo borrar la imagen:", err.message);
      }
    });
  }

  delete pets[tag];
  writePets(pets);

  return res.json({ message: "Mascota eliminada con éxito" });
};

export default {
  createPet,
  getPetByTag,
  updatePetByTag,
  deletePetByTag,
};
