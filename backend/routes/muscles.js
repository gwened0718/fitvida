const express = require('express');
const router = express.Router();

// Mock data - En producción esto vendría de una base de datos
const muscleGroups = {
  chest: {
    name: "Pecho",
    description: "Los músculos del pecho (pectorales) son fundamentales para movimientos de empuje y estabilización del torso.",
    anatomy: "El pectoral mayor es el músculo principal del pecho, dividido en porciones clavicular, esternal y abdominal.",
    functions: [
      "Flexión del brazo",
      "Aducción horizontal del brazo",
      "Rotación interna del brazo",
      "Estabilización del hombro"
    ],
    exercises: [1, 4], // IDs de ejercicios relacionados
    tips: [
      "Incluye ejercicios de diferentes ángulos",
      "No olvides trabajar la parte superior e inferior",
      "Mantén una buena forma para evitar lesiones",
      "Progresión gradual en el peso"
    ]
  },
  back: {
    name: "Espalda",
    description: "Los músculos de la espalda son cruciales para la postura, estabilidad y movimientos de tracción.",
    anatomy: "Incluye el dorsal ancho, romboides, trapecio, erector espinal y músculos profundos de la columna.",
    functions: [
      "Extensión de la columna",
      "Retracción de los omóplatos",
      "Aducción y extensión del brazo",
      "Estabilización de la columna"
    ],
    exercises: [3],
    tips: [
      "Prioriza ejercicios de tracción",
      "Mantén los omóplatos retraídos",
      "Incluye ejercicios para la parte media y baja",
      "No descuides la movilidad torácica"
    ]
  },
  legs: {
    name: "Piernas",
    description: "Los músculos de las piernas son los más grandes del cuerpo y fundamentales para la movilidad y fuerza general.",
    anatomy: "Incluye cuádriceps, isquiotibiales, glúteos, pantorrillas y músculos estabilizadores de la cadera.",
    functions: [
      "Extensión de la rodilla",
      "Flexión de la cadera",
      "Estabilización de la pelvis",
      "Propulsión y locomoción"
    ],
    exercises: [2],
    tips: [
      "Incluye ejercicios bilaterales y unilaterales",
      "Trabaja todos los ángulos de movimiento",
      "No descuides los músculos posteriores",
      "Prioriza la forma sobre el peso"
    ]
  },
  arms: {
    name: "Brazos",
    description: "Los músculos de los brazos incluyen bíceps, tríceps y antebrazos, esenciales para la fuerza de agarre y movimientos de empuje/tracción.",
    anatomy: "Bíceps braquial, tríceps braquial, músculos del antebrazo y músculos estabilizadores del codo.",
    functions: [
      "Flexión del codo (bíceps)",
      "Extensión del codo (tríceps)",
      "Supinación y pronación",
      "Fuerza de agarre"
    ],
    exercises: [],
    tips: [
      "Equilibra el trabajo de bíceps y tríceps",
      "Incluye ejercicios de agarre",
      "No descuides los antebrazos",
      "Varía los ángulos de trabajo"
    ]
  },
  shoulders: {
    name: "Hombros",
    description: "Los músculos del hombro (deltoides) son cruciales para la estabilidad y movilidad del brazo.",
    anatomy: "Deltoides anterior, medio y posterior, además de músculos estabilizadores del manguito rotador.",
    functions: [
      "Abducción del brazo",
      "Flexión y extensión del brazo",
      "Rotación interna y externa",
      "Estabilización del hombro"
    ],
    exercises: [],
    tips: [
      "Trabaja las tres porciones del deltoides",
      "Incluye ejercicios de rotación",
      "Prioriza la estabilidad del hombro",
      "No descuides el manguito rotador"
    ]
  },
  core: {
    name: "Core",
    description: "El core incluye todos los músculos que estabilizan la columna y conectan el tren superior e inferior.",
    anatomy: "Recto abdominal, oblicuos, transverso abdominal, erector espinal y músculos del suelo pélvico.",
    functions: [
      "Estabilización de la columna",
      "Transferencia de fuerza",
      "Protección de órganos internos",
      "Mantenimiento de la postura"
    ],
    exercises: [5],
    tips: [
      "Incluye ejercicios de estabilidad",
      "Trabaja en múltiples planos de movimiento",
      "No solo hagas flexiones",
      "Prioriza la función sobre la estética"
    ]
  }
};

// GET /api/muscles - Obtener todos los grupos musculares
router.get('/', (req, res) => {
  try {
    const muscleList = Object.keys(muscleGroups).map(key => ({
      id: key,
      ...muscleGroups[key]
    }));
    
    res.json({
      success: true,
      data: muscleList,
      count: muscleList.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener los grupos musculares',
      message: error.message
    });
  }
});

// GET /api/muscles/:muscle - Obtener información de un grupo muscular específico
router.get('/:muscle', (req, res) => {
  try {
    const { muscle } = req.params;
    const muscleData = muscleGroups[muscle];
    
    if (!muscleData) {
      return res.status(404).json({
        success: false,
        error: 'Grupo muscular no encontrado',
        message: `No se encontró información para el grupo muscular: ${muscle}`
      });
    }
    
    res.json({
      success: true,
      data: {
        id: muscle,
        ...muscleData
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener la información del músculo',
      message: error.message
    });
  }
});

// GET /api/muscles/:muscle/exercises - Obtener ejercicios relacionados con un grupo muscular
router.get('/:muscle/exercises', (req, res) => {
  try {
    const { muscle } = req.params;
    const muscleData = muscleGroups[muscle];
    
    if (!muscleData) {
      return res.status(404).json({
        success: false,
        error: 'Grupo muscular no encontrado',
        message: `No se encontró información para el grupo muscular: ${muscle}`
      });
    }
    
    // En una implementación real, aquí harías una consulta a la base de datos
    // para obtener los ejercicios relacionados con este músculo
    res.json({
      success: true,
      data: {
        muscle: muscle,
        muscleName: muscleData.name,
        exerciseIds: muscleData.exercises,
        message: 'IDs de ejercicios relacionados con este grupo muscular'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error al obtener los ejercicios del músculo',
      message: error.message
    });
  }
});

module.exports = router;
