import express from "express";
import multer from "multer";
import cors from "cors";
import path from "path";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Carpeta de uploads
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR);

app.use("/uploads", express.static(UPLOADS_DIR));

// Configuración Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// DB en memoria (puedes reemplazar con MongoDB después)
let pets = {};

// ✅ Registrar mascota
app.post("/api/pets-app", upload.single("imagen"), (req, res) => {
  const { tag, nombre, raza, edad, tutor, telefono, notas } = req.body;

  if (!tag) return res.status(400).json({ error: "El campo TAG es obligatorio" });

  pets[tag] = {
    tag,
    nombre,
    raza,
    edad,
    tutor,
    telefono,
    notas,
    imagenUrl: req.file ? `/uploads/${req.file.filename}` : null,
  };

  res.json({ message: "Mascota registrada", pet: pets[tag] });
});

// ✅ Obtener mascota
app.get("/api/pet/:tag", (req, res) => {
  const tag = req.params.tag.toUpperCase();
  if (!pets[tag]) return res.status(404).json({ error: "Mascota no encontrada" });
  res.json(pets[tag]);
});

// ✅ Actualizar mascota
app.put("/api/pet/:tag", upload.single("imagen"), (req, res) => {
  const tag = req.params.tag.toUpperCase();
  if (!pets[tag]) return res.status(404).json({ error: "Mascota no encontrada" });

  const { nombre, raza, edad, tutor, telefono, notas } = req.body;

  pets[tag] = {
    ...pets[tag],
    nombre: nombre || pets[tag].nombre,
    raza: raza || pets[tag].raza,
    edad: edad || pets[tag].edad,
    tutor: tutor || pets[tag].tutor,
    telefono: telefono || pets[tag].telefono,
    notas: notas || pets[tag].notas,
    imagenUrl: req.file ? `/uploads/${req.file.filename}` : pets[tag].imagenUrl,
  };

  res.json({ message: "Mascota actualizada", pet: pets[tag] });
});

// ✅ Eliminar mascota
app.delete("/api/pet/:tag", (req, res) => {
  const tag = req.params.tag.toUpperCase();
  if (!pets[tag]) return res.status(404).json({ error: "Mascota no encontrada" });
  delete pets[tag];
  res.json({ message: "Mascota eliminada" });
});

// Health check (Render lo usa para verificar que esté corriendo)
app.get("/", (req, res) => res.send("✅ API de mascotas funcionando"));

app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
