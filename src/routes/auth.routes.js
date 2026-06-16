import { Router } from 'express';
import { login } from '../controllers/auth.controller.js';

const router = Router();

// POST /auth/login -> Recibe credenciales y devuelve el token [cite: 37]
router.post('/login', login);

export default router;