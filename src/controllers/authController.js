import jwt from 'jsonwebtoken';
import { executeQuery } from '../../config/db.js';

// Controlador de login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // DEBUG: Ver qué está llegando
    console.log('🔍 [DEBUG] Body recibido:', req.body);
    console.log('📧 [DEBUG] Email:', email);
    console.log('🔐 [DEBUG] Password:', password);

    // Validar campos requeridos
    if (!email || !password) {
      console.log('❌ [ERROR] Campos faltantes');
      return res.status(400).json({
        success: false,
        error: 'Email y contraseña son requeridos'
      });
    }

    console.log('🔄 [INFO] Llamando procedimiento sp_login con:', email, password);

    // Llamar al procedimiento almacenado de login
    const result = await executeQuery('sp_login', [email, password]);

    console.log('📊 [DEBUG] Resultado del procedimiento:', result);

    // CORRECCIÓN: El resultado es un array, tomamos el primer elemento
    const loginResult = result[0];

    if (loginResult && loginResult.status === 'success') {
      console.log('✅ [SUCCESS] Login exitoso para:', email);
      
      // Generar token JWT
      const token = jwt.sign(
        {
          userId: loginResult.UsuarioID,
          email: loginResult.Email,
          nombre: loginResult.Nombre,
          rol: loginResult.Rol
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      res.json({
        success: true,
        message: 'Login exitoso',
        token,
        user: {
          id: loginResult.UsuarioID,
          email: loginResult.Email,
          nombre: loginResult.Nombre,
          rol: loginResult.Rol
        }
      });
    } else {
      console.log('❌ [ERROR] Login fallido:', loginResult?.message);
      res.status(401).json({
        success: false,
        error: loginResult?.message || 'Credenciales incorrectas'
      });
    }
  } catch (error) {
    console.error('💥 [ERROR] Error en login:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor durante el login'
    });
  }
};

// Controlador para verificar token
export const verifyToken = async (req, res) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Token no proporcionado'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    res.json({
      success: true,
      user: decoded
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      error: 'Token inválido o expirado'
    });
  }
};