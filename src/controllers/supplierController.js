import { executeQuery } from '../../config/db.js';

// Obtener todos los proveedores
export const getSuppliers = async (req, res) => {
  try {
    const suppliers = await executeQuery('sp_listar_proveedores');
    
    res.json({
      success: true,
      data: suppliers
    });
  } catch (error) {
    console.error('Error obteniendo proveedores:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo proveedores'
    });
  }
};

// Obtener proveedor por ID
export const getSupplierById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const supplier = await executeQuery('sp_obtener_proveedor', [parseInt(id)]);
    
    if (supplier && supplier.length > 0) {
      res.json({
        success: true,
        data: supplier[0]
      });
    } else {
      res.status(404).json({
        success: false,
        error: 'Proveedor no encontrado'
      });
    }
  } catch (error) {
    console.error('Error obteniendo proveedor:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo proveedor'
    });
  }
};

// Crear proveedor
export const createSupplier = async (req, res) => {
  try {
    const {
      nombre_empresa,
      contacto_nombre,
      telefono,
      email,
      direccion,
      ruc
    } = req.body;

    if (!nombre_empresa || !contacto_nombre) {
      return res.status(400).json({
        success: false,
        error: 'Nombre de empresa y contacto son requeridos'
      });
    }

    const result = await executeQuery('sp_crear_proveedor', [
      nombre_empresa,
      contacto_nombre,
      telefono || null,
      email || null,
      direccion || null,
      ruc || null
    ]);

    if (result.status === 'success') {
      res.status(201).json({
        success: true,
        message: result.message
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.message
      });
    }
  } catch (error) {
    console.error('Error creando proveedor:', error);
    res.status(500).json({
      success: false,
      error: 'Error creando proveedor'
    });
  }
};

// Actualizar proveedor
export const updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre_empresa,
      contacto_nombre,
      telefono,
      email,
      direccion,
      ruc,
      estado
    } = req.body;

    const result = await executeQuery('sp_actualizar_proveedor', [
      parseInt(id),
      nombre_empresa,
      contacto_nombre,
      telefono || null,
      email || null,
      direccion || null,
      ruc || null,
      estado || 'activo'
    ]);

    if (result.status === 'success') {
      res.json({
        success: true,
        message: result.message
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.message
      });
    }
  } catch (error) {
    console.error('Error actualizando proveedor:', error);
    res.status(500).json({
      success: false,
      error: 'Error actualizando proveedor'
    });
  }
};

// Eliminar proveedor
export const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await executeQuery('sp_eliminar_proveedor', [parseInt(id)]);

    if (result.status === 'success') {
      res.json({
        success: true,
        message: result.message
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.message
      });
    }
  } catch (error) {
    console.error('Error eliminando proveedor:', error);
    res.status(500).json({
      success: false,
      error: 'Error eliminando proveedor'
    });
  }
};