//Rutas para mascota
import express from "express";
import { createPet, getPetByTag } from "../controllers/petController.js";

const router = express.Router();

router.post("/", createPet);      // Registrar mascota vinculada a tutor
router.get("/:tag", getPetByTag); // Buscar mascota por tag

export default router;