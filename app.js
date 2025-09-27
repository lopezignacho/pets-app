import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import multer from "multer";
import path from "path";
import petController from "./controllers/petController.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración multer para guardar imágenes en carpeta uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "uploads"));
  },
  filename: (req, file, cb) => {
    // Le damos un nombre único a la imagen: timestamp + nombre original
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});
const upload = multer({ storage });

// Middleware
app.use(bodyParser.json());
app.use(cors({
  origin: ["https://lazospeludos.cl", "http://localhost:3000"], 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Servir imágenes estáticas desde uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Rutas API con multer para subir imagen en POST y PUT
app.post("/api/pet", upload.single("imagen"), petController.createPet);
app.get("/api/pet/:tag", petController.getPetByTag);
app.put("/api/pet/:tag", upload.single("imagen"), petController.updatePetByTag);
app.delete("/api/pet/:tag", petController.deletePetByTag);

// Arranque del servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
