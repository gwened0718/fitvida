const express = require('express');
const router = express.Router();

// Mock data - En producción esto vendría de una base de datos
const routines = [
  {
    id: 1,
    name: "Rutina de Fuerza",
    description: "Desarrolla fuerza máxima con ejercicios compuestos pesados",
    goal: "strength",
    level: "Intermedio",
    duration: "60-75 min",
    frequency: "3-4 días/semana",
    equipment: "Barra, discos, rack",
    exercises: [
      { name: "Sentadilla", sets: "4x5", rest: "3-4 min" },
      { name: "Press de banca", sets: "4x5", rest: "3-4 min" },
      { name: "Peso muerto", sets: "3x5", rest: "4-5 min" },
      { name: "Press militar", sets: "3x5", rest: "3 min" },
      { name: "Remo con barra", sets: "3x8", rest: "2-3 min" }
    ],
    benefits: [
      "Aumento de fuerza máxima",
      "Mejora de densidad ósea",
      "Desarrollo de músculos estabilizadores",
      "Mejora de coordinación neuromuscular"
    ]
  },
  {
    id: 2,
    name: "Rutina de Hipertrofia",
    description: "Maximiza el crecimiento muscular con volumen moderado-alto",
    goal: "muscle",
    level: "Intermedio",
    duration: "45-60 min",
    frequency: "4-5 días/semana",
    equipment: "Mancuernas, barra, máquinas",
    exercises: [
      { name: "Press de banca", sets: "4x8-12", rest: "2-3 min" },
      { name: "Sentadilla", sets: "4x8-12", rest: "2-3 min" },
      { name: "Dominadas", sets: "3x8-12", rest: "2 min" },
      { name: "Curl de bíceps", sets: "3x10-15", rest: "1-2 min" },
      { name: "Extensión de tríceps", sets: "3x10-15", rest: "1-2 min" }
    ],
    benefits: [
      "Crecimiento muscular significativo",
      "Mejora de la definición",
      "Aumento de masa magra",
      "Mejora de la composición corporal"
    ]
  },
  {
    id: 3,
    name: "Rutina de Resistencia",
    description: "Mejora la capacidad cardiovascular y resistencia muscular",
    goal: "endurance",
    level: "Principiante",
    duration: "30-45 min",
    frequency: "5-6 días/semana",
    equipment: "Peso corporal, kettlebells",
    exercises: [
      { name: "Burpees", sets: "3x15-20", rest: "1 min" },
      { name: "Mountain climbers", sets: "3x30 seg", rest: "30 seg" },
      { name: "Jumping jacks", sets: "3x30 seg", rest: "30 seg" },
      { name: "Plancha", sets: "3x30-60 seg", rest: "1 min" },
      { name: "Sentadillas", sets: "3x20-30", rest: "1 min" }
    ],
    benefits: [
      "Mejora cardiovascular",
      "Quema de calorías",
      "Resistencia muscular",
      "Condición física general"
    ]
  },
  {
    id: 4,
    name: "Rutina de Tonificación",
    description: "Define y tonifica músculos con ejercicios de resistencia moderada",
    goal: "fat-loss",
    level: "Principiante",
    duration: "40-50 min",
    frequency: "4-5 días/semana",
    equipment: "Mancuernas ligeras, bandas",
    exercises: [
      { name: "Flexiones", sets: "3x10-15", rest: "1-2 min" },
      { name: "Sentadillas", sets: "3x15-20", rest: "1-2 min" },
      { name: "Lunges", sets: "3x12 cada pierna", rest: "1-2 min" },
      { name: "Plancha lateral", sets: "3x30 seg cada lado", rest: "1 min" },
      { name: "Elevaciones laterales", sets: "3x12-15", rest: "1 min" }
    ],
    benefits: [
      "Definición muscular",
      "Pérdida de grasa",
      "Mejora del tono",
      "Fortalecimiento general"
    ]
  }
];

// GET /api/routines - Obtener todas las rutinas
router.get('/', (req, res) => {
  try {
    const { goal } = req.query;
    
    let filteredRoutines = routines;
    if (goal && goal !== 'all') {
      filteredRoutines = routines.filter(routine => routine.goal === goal);
    }
    
    res.json({
      success: true,
      data: filteredRoutines,
      count: filteredRoutines.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener las rutinas',
      message: error.message
    });
  }
});

// GET /api/routines/:id - Obtener una rutina específica
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const routine = routines.find(r => r.id === parseInt(id));
    
    if (!routine) {
      return res.status(404).json({
        success: false,
        error: 'Rutina no encontrada',
        message: `No se encontró una rutina con ID ${id}`
      });
    }
    
    res.json({
      success: true,
      data: routine
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener la rutina',
      message: error.message
    });
  }
});

// POST /api/routines - Crear una nueva rutina (solo para usuarios autenticados)
router.post('/', (req, res) => {
  try {
    const { name, description, goal, level, duration, frequency, equipment, exercises, benefits } = req.body;
    
    // Validación básica
    if (!name || !description || !goal) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Nombre, descripción y objetivo son requeridos'
      });
    }
    
    const newRoutine = {
      id: routines.length + 1,
      name,
      description,
      goal,
      level: level || 'Principiante',
      duration: duration || '45 min',
      frequency: frequency || '3 días/semana',
      equipment: equipment || 'Peso corporal',
      exercises: exercises || [],
      benefits: benefits || []
    };
    
    routines.push(newRoutine);
    
    res.status(201).json({
      success: true,
      data: newRoutine,
      message: 'Rutina creada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al crear la rutina',
      message: error.message
    });
  }
});

// PUT /api/routines/:id - Actualizar una rutina
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const routineIndex = routines.findIndex(r => r.id === parseInt(id));
    
    if (routineIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Rutina no encontrada',
        message: `No se encontró una rutina con ID ${id}`
      });
    }
    
    const updatedRoutine = {
      ...routines[routineIndex],
      ...req.body,
      id: parseInt(id) // Mantener el ID original
    };
    
    routines[routineIndex] = updatedRoutine;
    
    res.json({
      success: true,
      data: updatedRoutine,
      message: 'Rutina actualizada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al actualizar la rutina',
      message: error.message
    });
  }
});

// DELETE /api/routines/:id - Eliminar una rutina
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const routineIndex = routines.findIndex(r => r.id === parseInt(id));
    
    if (routineIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Rutina no encontrada',
        message: `No se encontró una rutina con ID ${id}`
      });
    }
    
    const deletedRoutine = routines.splice(routineIndex, 1)[0];
    
    res.json({
      success: true,
      data: deletedRoutine,
      message: 'Rutina eliminada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al eliminar la rutina',
      message: error.message
    });
  }
});

module.exports = router;
