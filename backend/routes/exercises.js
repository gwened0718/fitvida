const express = require('express');
const router = express.Router();

// Mock data - En producción esto vendría de una base de datos
const exercises = [
  {
    id: 1,
    name: "Press de Banca",
    description: "Ejercicio fundamental para desarrollar fuerza y masa muscular del pecho, hombros y tríceps.",
    muscle: "chest",
    secondaryMuscles: ["shoulders", "triceps"],
    equipment: "Barra, banco",
    difficulty: "Intermedio",
    instructions: [
      "Acuéstate en el banco con los pies firmes en el suelo",
      "Agarra la barra con las manos separadas al ancho de los hombros",
      "Baja la barra controladamente hasta tocar el pecho",
      "Empuja la barra hacia arriba hasta la posición inicial",
      "Mantén el core contraído durante todo el movimiento"
    ],
    tips: [
      "No rebotes la barra en el pecho",
      "Mantén los omóplatos retraídos",
      "Respira al bajar, exhala al subir",
      "Usa un spotter para cargas pesadas"
    ]
  },
  {
    id: 2,
    name: "Sentadilla",
    description: "El ejercicio más importante para desarrollar fuerza y masa muscular en las piernas.",
    muscle: "legs",
    secondaryMuscles: ["glutes", "core"],
    equipment: "Barra, rack",
    difficulty: "Intermedio",
    instructions: [
      "Párate con los pies separados al ancho de los hombros",
      "Mantén la espalda recta y el pecho hacia arriba",
      "Baja como si te fueras a sentar en una silla",
      "Las rodillas no deben pasar de los dedos de los pies",
      "Vuelve a la posición inicial apretando los glúteos"
    ],
    tips: [
      "Mantén el peso en los talones",
      "No dejes que las rodillas se hundan hacia adentro",
      "Baja hasta que los muslos estén paralelos al suelo",
      "Respira al bajar, exhala al subir"
    ]
  },
  {
    id: 3,
    name: "Peso Muerto",
    description: "El rey de los ejercicios para desarrollar fuerza total del cuerpo, especialmente espalda y piernas.",
    muscle: "back",
    secondaryMuscles: ["legs", "glutes", "core"],
    equipment: "Barra, discos",
    difficulty: "Avanzado",
    instructions: [
      "Párate con los pies separados al ancho de las caderas",
      "Agarra la barra con las manos separadas al ancho de los hombros",
      "Mantén la espalda recta y el pecho hacia arriba",
      "Levanta la barra extendiendo las caderas y rodillas",
      "Mantén la barra cerca del cuerpo durante todo el movimiento"
    ],
    tips: [
      "Nunca redondees la espalda",
      "Mantén el core contraído",
      "Usa el peso adecuado para tu nivel",
      "Calienta bien antes de hacer peso muerto"
    ]
  },
  {
    id: 4,
    name: "Flexiones",
    description: "Ejercicio de peso corporal excelente para fortalecer pecho, hombros y tríceps.",
    muscle: "chest",
    secondaryMuscles: ["shoulders", "triceps", "core"],
    equipment: "Peso corporal",
    difficulty: "Principiante",
    instructions: [
      "Colócate en posición de plancha con las manos separadas al ancho de los hombros",
      "Mantén el cuerpo recto desde la cabeza hasta los pies",
      "Baja el pecho hacia el suelo flexionando los codos",
      "Empuja hacia arriba hasta la posición inicial",
      "Mantén el core contraído durante todo el movimiento"
    ],
    tips: [
      "Mantén la cabeza en posición neutral",
      "No dejes que la cadera se hunda",
      "Respira al bajar, exhala al subir",
      "Puedes modificar la dificultad cambiando la inclinación"
    ]
  },
  {
    id: 5,
    name: "Plancha",
    description: "Ejercicio isométrico excelente para fortalecer el core completo.",
    muscle: "core",
    secondaryMuscles: ["shoulders", "glutes"],
    equipment: "Peso corporal",
    difficulty: "Principiante",
    instructions: [
      "Colócate boca abajo apoyándote en antebrazos y puntas de los pies",
      "Mantén el cuerpo recto como una tabla",
      "Contrae el abdomen y los glúteos",
      "Respira normalmente y mantén la posición",
      "No dejes que la cadera se hunda o se eleve"
    ],
    tips: [
      "Mantén la cabeza en posición neutral",
      "Contrae el core activamente",
      "Respira normalmente",
      "Comienza con 30 segundos y aumenta progresivamente"
    ]
  }
];

// GET /api/exercises - Obtener todos los ejercicios
router.get('/', (req, res) => {
  try {
    const { muscle, search, difficulty } = req.query;
    
    let filteredExercises = exercises;
    
    // Filtrar por músculo
    if (muscle && muscle !== 'all') {
      filteredExercises = filteredExercises.filter(exercise => exercise.muscle === muscle);
    }
    
    // Filtrar por dificultad
    if (difficulty) {
      filteredExercises = filteredExercises.filter(exercise => exercise.difficulty === difficulty);
    }
    
    // Buscar por nombre o descripción
    if (search) {
      const searchTerm = search.toLowerCase();
      filteredExercises = filteredExercises.filter(exercise =>
        exercise.name.toLowerCase().includes(searchTerm) ||
        exercise.description.toLowerCase().includes(searchTerm)
      );
    }
    
    res.json({
      success: true,
      data: filteredExercises,
      count: filteredExercises.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener los ejercicios',
      message: error.message
    });
  }
});

// GET /api/exercises/:id - Obtener un ejercicio específico
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const exercise = exercises.find(e => e.id === parseInt(id));
    
    if (!exercise) {
      return res.status(404).json({
        success: false,
        error: 'Ejercicio no encontrado',
        message: `No se encontró un ejercicio con ID ${id}`
      });
    }
    
    res.json({
      success: true,
      data: exercise
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener el ejercicio',
      message: error.message
    });
  }
});

// GET /api/exercises/muscle/:muscle - Obtener ejercicios por grupo muscular
router.get('/muscle/:muscle', (req, res) => {
  try {
    const { muscle } = req.params;
    const muscleExercises = exercises.filter(exercise => exercise.muscle === muscle);
    
    res.json({
      success: true,
      data: muscleExercises,
      count: muscleExercises.length,
      muscle: muscle
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener los ejercicios del músculo',
      message: error.message
    });
  }
});

// POST /api/exercises - Crear un nuevo ejercicio
router.post('/', (req, res) => {
  try {
    const { name, description, muscle, secondaryMuscles, equipment, difficulty, instructions, tips } = req.body;
    
    // Validación básica
    if (!name || !description || !muscle) {
      return res.status(400).json({
        success: false,
        error: 'Datos incompletos',
        message: 'Nombre, descripción y músculo principal son requeridos'
      });
    }
    
    const newExercise = {
      id: exercises.length + 1,
      name,
      description,
      muscle,
      secondaryMuscles: secondaryMuscles || [],
      equipment: equipment || 'Peso corporal',
      difficulty: difficulty || 'Principiante',
      instructions: instructions || [],
      tips: tips || []
    };
    
    exercises.push(newExercise);
    
    res.status(201).json({
      success: true,
      data: newExercise,
      message: 'Ejercicio creado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al crear el ejercicio',
      message: error.message
    });
  }
});

module.exports = router;
