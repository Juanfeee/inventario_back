import express from 'express';
import { 
  getProducts, 
  getCatalog, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct,
  searchProducts 
} from '../controllers/productController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireOwner } from '../middleware/role.js';

const router = express.Router();

// Rutas públicas
router.get('/catalog', getCatalog);
router.get('/search', searchProducts);
router.get('/:id', getProductById);

// Rutas protegidas (solo dueño)
router.use(authenticateToken);
router.use(requireOwner);

router.get('/', getProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;