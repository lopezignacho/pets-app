// routes/userRoutes.js
import express from "express";
import { createUser, getUserByEmail } from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);       // Crear nuevo usuario
router.get("/:email", getUserByEmail); // Buscar usuario por email

export default router;
