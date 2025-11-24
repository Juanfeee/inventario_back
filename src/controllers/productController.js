import { executeQuery } from '../../config/db.js';

// Obtener todos los productos (para admin)
export const getProducts = async (req, res) => {
  try {
    const products = await executeQuery('sp_listar_productos');
    
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo productos'
    });
  }
};

// Obtener catálogo público
export const getCatalog = async (req, res) => {
  try {
    const catalog = await executeQuery('sp_listar_catalogo');
    
    res.json({
      success: true,
      data: catalog
    });
  } catch (error) {
    console.error('Error obteniendo catálogo:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo catálogo'
    });
  }
};

// Buscar productos
export const searchProducts = async (req, res) => {
  try {
    const { search } = req.query;
    
    if (!search) {
      return res.status(400).json({
        success: false,
        error: 'Término de búsqueda requerido'
      });
    }

    const products = await executeQuery('sp_buscar_productos', [search]);
    
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Error buscando productos:', error);
    res.status(500).json({
      success: false,
      error: 'Error buscando productos'
    });
  }
};

// Obtener producto por ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const product = await executeQuery('sp_obtener_producto', [parseInt(id)]);
    
    if (product && product.length > 0) {
      res.json({
        success: true,
        data: product[0]
      });
    } else {
      res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }
  } catch (error) {
    console.error('Error obteniendo producto:', error);
    res.status(500).json({
      success: false,
      error: 'Error obteniendo producto'
    });
  }
};

export const createProduct = async (req, res) => {
  console.log('=== CREAR PRODUCTO ===');
  
  try {
    const {
      codigo_barras,
      nombre_producto,
      categoria,
      subcategoria,
      talla,
      color,
      material,
      cantidad_stock,
      precio_compra,
      precio_venta,
      proveedor_id,
      descripcion
    } = req.body;

    console.log('📥 Datos recibidos:', req.body);

    // Validar campos requeridos
    if (!nombre_producto || !categoria || !precio_compra || !precio_venta) {
      return res.status(400).json({
        success: false,
        error: 'Nombre, categoría y precios son requeridos'
      });
    }

    console.log('🚀 Ejecutando stored procedure...');
    
    const result = await executeQuery('sp_crear_producto', [
      codigo_barras || null,
      nombre_producto,
      categoria,
      subcategoria || null,
      talla || null,
      color || null,
      material || null,
      parseInt(cantidad_stock) || 0,
      parseFloat(precio_compra),
      parseFloat(precio_venta),
      proveedor_id ? parseInt(proveedor_id) : null,
      descripcion || null
    ]);

    console.log('📦 Resultado del SP:', result);
    console.log('🔍 Tipo de resultado:', typeof result);
    console.log('🔍 Es array?:', Array.isArray(result));

    // CORRECCIÓN: Manejar el array correctamente
    let spResult;
    if (Array.isArray(result) && result.length > 0) {
      // Tomar el primer elemento del array
      spResult = result[0];
      console.log('📊 Primer elemento del array:', spResult);
    } else {
      spResult = result;
    }

    // Ahora verificar el status correctamente
    if (spResult && spResult.status === 'success') {
      console.log('✅ PRODUCTO CREADO EXITOSAMENTE. ID:', spResult.id);
      
      return res.status(201).json({
        success: true,
        message: spResult.message,
        data: { id: spResult.id }
      });
    } else {
      // Si el SP devuelve error
      console.log('❌ Error del SP:', spResult?.message);
      
      return res.status(400).json({
        success: false,
        error: spResult?.message || 'Error desconocido en stored procedure'
      });
    }

  } catch (error) {
    console.error('💥 ERROR en catch:', error);
    
    return res.status(500).json({
      success: false,
      error: 'Error interno del servidor: ' + error.message
    });
  }
};
// Actualizar producto
// Actualizar producto
export const updateProduct = async (req, res) => {
  console.log('=== ACTUALIZAR PRODUCTO ===');
  console.log('📥 Parámetros recibidos:', req.params);
  console.log('📦 Body recibido:', req.body);
  
  try {
    const { id } = req.params;
    const {
      codigo_barras,
      nombre_producto,
      categoria,
      subcategoria,
      talla,
      color,
      material,
      cantidad_stock,
      precio_compra,
      precio_venta,
      proveedor_id,
      estado,
      descripcion
    } = req.body;

    console.log('🔍 Datos extraídos:', {
      id,
      nombre_producto,
      categoria,
      precio_compra,
      precio_venta
    });

    // Validar campos requeridos
    if (!nombre_producto || !categoria || !precio_compra || !precio_venta) {
      console.log('❌ Faltan campos requeridos');
      return res.status(400).json({
        success: false,
        error: 'Nombre, categoría y precios son requeridos'
      });
    }

    // Preparar parámetros para el SP
    const spParams = [
      parseInt(id),
      codigo_barras || null,
      nombre_producto,
      categoria,
      subcategoria || null,
      talla || null,
      color || null,
      material || null,
      parseInt(cantidad_stock) || 0,
      parseFloat(precio_compra),
      parseFloat(precio_venta),
      proveedor_id ? parseInt(proveedor_id) : null,
      estado || 'activo',
      descripcion || null
    ];

    console.log('📋 Parámetros para SP:', spParams);

    console.log('🚀 Ejecutando sp_actualizar_producto...');
    const result = await executeQuery('sp_actualizar_producto', spParams);
    
    console.log('📦 Resultado CRUDO del SP:', result);
    console.log('🔍 Tipo de resultado:', typeof result);
    console.log('🔍 Es array?:', Array.isArray(result));

    // Manejar array si viene como array
    let spResult;
    if (Array.isArray(result) && result.length > 0) {
      spResult = result[0];
      console.log('📊 Primer elemento del array:', spResult);
    } else {
      spResult = result;
    }

    console.log('🔍 Resultado procesado:', spResult);

    if (spResult && spResult.status === 'success') {
      console.log('✅ PRODUCTO ACTUALIZADO EXITOSAMENTE');
      res.json({
        success: true,
        message: spResult.message
      });
    } else {
      console.log('❌ Error del SP:', spResult?.message);
      res.status(400).json({
        success: false,
        error: spResult?.message || 'Error actualizando producto'
      });
    }
  } catch (error) {
    console.error('💥 ERROR actualizando producto:', error);
    console.error('📝 Mensaje:', error.message);
    console.error('🔍 Stack:', error.stack);
    
    res.status(500).json({
      success: false,
      error: 'Error actualizando producto: ' + error.message
    });
  }
};

// Eliminar producto
export const deleteProduct = async (req, res) => {
  console.log('=== ELIMINAR PRODUCTO ===');
  console.log('📥 Parámetros recibidos:', req.params);
  
  try {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        error: 'ID de producto válido es requerido'
      });
    }

    const productId = parseInt(id);
    console.log('🔢 ID a eliminar:', productId);

    // Usar executeQuery con el stored procedure existente
    const result = await executeQuery('sp_eliminar_producto', [productId]);
    
    console.log('📦 Resultado del SP:', result);

    // Manejar array si viene como array (como en createProduct)
    let spResult;
    if (Array.isArray(result) && result.length > 0) {
      spResult = result[0];
      console.log('📊 Primer elemento del array:', spResult);
    } else {
      spResult = result;
    }

    // Verificar el status
    if (spResult && spResult.status === 'success') {
      console.log('✅ PRODUCTO ELIMINADO EXITOSAMENTE');
      return res.json({
        success: true,
        message: spResult.message
      });
    } else {
      console.log('❌ Error del SP:', spResult?.message);
      return res.status(400).json({
        success: false,
        error: spResult?.message || 'Error al eliminar producto'
      });
    }

  } catch (error) {
    console.error('💥 ERROR eliminando producto:', error);
    
    // Manejar errores de foreign key
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({
        success: false,
        error: 'No se puede eliminar el producto porque está siendo usado en otras tablas'
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Error eliminando producto: ' + error.message
    });
  }
};