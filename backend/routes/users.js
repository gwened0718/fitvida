const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Mock database - En producción esto sería una base de datos real
let users = [
  {
    id: 1,
    name: 'Usuario Demo',
    email: 'demo@fitvida.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    joinDate: '2024-01-01T00:00:00.000Z',
    preferences: {
      goal: 'muscle-gain',
      experience: 'intermediate',
      notifications: true
    },
    stats: {
      totalWorkouts: 0,
      totalTime: 0,
      currentStreak: 0,
      weeklyGoal: 5
    }
  }
];

// Middleware para verificar JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Token de acceso requerido'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'fitvida-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        error: 'Token inválido'
      });
    }
    req.user = user;
    next();
  });
};

// POST /api/users/register - Registrar nuevo usuario
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validación básica
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Nombre, email y contraseña son requeridos'
      });
    }

    // Verificar si el usuario ya existe
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'Usuario ya existe',
        message: 'Ya existe un usuario con este email'
      });
    }

    // Hash de la contraseña
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Crear nuevo usuario
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword,
      joinDate: new Date().toISOString(),
      preferences: {
        goal: 'muscle-gain',
        experience: 'beginner',
        notifications: true
      },
      stats: {
        totalWorkouts: 0,
        totalTime: 0,
        currentStreak: 0,
        weeklyGoal: 5
      }
    };

    users.push(newUser);

    // Generar JWT
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || 'fitvida-secret-key',
      { expiresIn: '7d' }
    );

    // Remover la contraseña de la respuesta
    const { password: _, ...userResponse } = newUser;

    res.status(201).json({
      success: true,
      data: {
        user: userResponse,
        token
      },
      message: 'Usuario registrado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al registrar usuario',
      message: error.message
    });
  }
});

// POST /api/users/login - Iniciar sesión
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validación básica
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Email y contraseña son requeridos'
      });
    }

    // Buscar usuario
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas',
        message: 'Email o contraseña incorrectos'
      });
    }

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas',
        message: 'Email o contraseña incorrectos'
      });
    }

    // Generar JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'fitvida-secret-key',
      { expiresIn: '7d' }
    );

    // Remover la contraseña de la respuesta
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      data: {
        user: userResponse,
        token
      },
      message: 'Inicio de sesión exitoso'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al iniciar sesión',
      message: error.message
    });
  }
});

// GET /api/users/profile - Obtener perfil del usuario autenticado
router.get('/profile', authenticateToken, (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado'
      });
    }

    // Remover la contraseña de la respuesta
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      data: userResponse
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener el perfil',
      message: error.message
    });
  }
});

// PUT /api/users/profile - Actualizar perfil del usuario
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const userIndex = users.findIndex(u => u.id === req.user.userId);
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado'
      });
    }

    const { name, preferences } = req.body;
    const user = users[userIndex];

    // Actualizar datos
    if (name) user.name = name;
    if (preferences) {
      user.preferences = { ...user.preferences, ...preferences };
    }

    users[userIndex] = user;

    // Remover la contraseña de la respuesta
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      data: userResponse,
      message: 'Perfil actualizado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al actualizar el perfil',
      message: error.message
    });
  }
});

// PUT /api/users/stats - Actualizar estadísticas del usuario
router.put('/stats', authenticateToken, (req, res) => {
  try {
    const userIndex = users.findIndex(u => u.id === req.user.userId);
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado'
      });
    }

    const { totalWorkouts, totalTime, currentStreak, weeklyGoal } = req.body;
    const user = users[userIndex];

    // Actualizar estadísticas
    if (totalWorkouts !== undefined) user.stats.totalWorkouts = totalWorkouts;
    if (totalTime !== undefined) user.stats.totalTime = totalTime;
    if (currentStreak !== undefined) user.stats.currentStreak = currentStreak;
    if (weeklyGoal !== undefined) user.stats.weeklyGoal = weeklyGoal;

    users[userIndex] = user;

    res.json({
      success: true,
      data: user.stats,
      message: 'Estadísticas actualizadas exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al actualizar las estadísticas',
      message: error.message
    });
  }
});

// GET /api/users/stats - Obtener estadísticas del usuario
router.get('/stats', authenticateToken, (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado'
      });
    }

    res.json({
      success: true,
      data: user.stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener las estadísticas',
      message: error.message
    });
  }
});

module.exports = router;
