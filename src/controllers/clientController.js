import { executeQuery } from '../../config/db.js';

// Obtener todos los clientes
export const getClients = async (req, res) => {
  try {
    const clients = await executeQuery('sp_listar_clientes');
    
    res.json({
      success: true,
      data: clients
    });
  } catch (error) {
    console.error('Error obteniendo clientes:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo clientes'
    });
  }
};