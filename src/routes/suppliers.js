import express from 'express';
import { 
  getSuppliers, 
  getSupplierById, 
  createSupplier, 
  updateSupplier, 
  deleteSupplier 
} from '../controllers/supplierController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireOwner } from '../middleware/role.js';

const router = express.Router();

// Todas las rutas requieren autenticación y rol de dueño
router.use(authenticateToken);
router.use(requireOwner);

router.get('/', getSuppliers);
router.get('/:id', getSupplierById);
router.post('/', createSupplier);
router.put('/:id', updateSupplier);
router.delete('/:id', deleteSupplier);

export default router;