import { verifyToken } from '../middlewares/auth.middleware.js';
import { Router } from "express";
// Como 'routes' y 'controllers' están al mismo nivel en la raíz,
// salimos de 'routes' con '../' y entramos directo a 'controllers'
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/products.controller.js";

const router = Router();

// Devuelve todos los productos [cite: 32]
router.get("/", getAllProducts);

// Devuelve un producto por su ID [cite: 33]
router.get("/:id", getProductById);

//Recibe un JSON para crear un producto [cite: 34]
router.post("/create", verifyToken, createProduct);

//Elimina un producto por su ID [cite: 35]
router.delete("/:id", verifyToken, deleteProduct);

//Actualiza un producto por su ID
router.put("/:id", verifyToken, updateProduct);

export default router;
