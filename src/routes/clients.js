import express from 'express';
import { getClients } from '../controllers/clientController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireOwner } from '../middleware/role.js';

const router = express.Router();

// Todas las rutas requieren autenticación y rol de dueño
router.use(authenticateToken);
router.use(requireOwner);

router.get('/', getClients);

export default router;