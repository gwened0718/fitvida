export const exercises = [
  // Ejercicios de Pecho
  {
    id: 1,
    name: "Press de Banca",
    description: "Ejercicio fundamental para desarrollar fuerza y masa muscular del pecho, hombros y tríceps.",
    muscle: "chest",
    secondaryMuscles: ["shoulders", "triceps"],
    equipment: "Barra, banco",
    difficulty: "Intermedio",
    image: "/api/placeholder/400/300",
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
    name: "Flexiones",
    description: "Ejercicio de peso corporal excelente para fortalecer pecho, hombros y tríceps.",
    muscle: "chest",
    secondaryMuscles: ["shoulders", "triceps", "core"],
    equipment: "Peso corporal",
    difficulty: "Principiante",
    image: "/api/placeholder/400/300",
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
    id: 3,
    name: "Aperturas con Mancuernas",
    description: "Ejercicio de aislamiento para trabajar específicamente los músculos del pecho.",
    muscle: "chest",
    secondaryMuscles: ["shoulders"],
    equipment: "Mancuernas, banco",
    difficulty: "Principiante",
    image: "/api/placeholder/400/300",
    instructions: [
      "Acuéstate en el banco con una mancuerna en cada mano",
      "Extiende los brazos hacia arriba con una ligera flexión en los codos",
      "Baja las mancuernas en un arco amplio hasta sentir el estiramiento",
      "Regresa las mancuernas a la posición inicial",
      "Mantén el movimiento controlado y fluido"
    ],
    tips: [
      "No uses demasiado peso",
      "Mantén una ligera flexión en los codos",
      "Siente el estiramiento en el pecho",
      "Controla la fase excéntrica del movimiento"
    ]
  },

  // Ejercicios de Espalda
  {
    id: 4,
    name: "Peso Muerto",
    description: "El rey de los ejercicios para desarrollar fuerza total del cuerpo, especialmente espalda y piernas.",
    muscle: "back",
    secondaryMuscles: ["legs", "glutes", "core"],
    equipment: "Barra, discos",
    difficulty: "Avanzado",
    image: "/api/placeholder/400/300",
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
    id: 5,
    name: "Dominadas",
    description: "Ejercicio de peso corporal excelente para desarrollar fuerza de tracción y músculos de la espalda.",
    muscle: "back",
    secondaryMuscles: ["biceps", "shoulders"],
    equipment: "Barra de dominadas",
    difficulty: "Intermedio",
    image: "/api/placeholder/400/300",
    instructions: [
      "Cuelga de la barra con las manos separadas al ancho de los hombros",
      "Mantén el cuerpo recto y el core contraído",
      "Tira del cuerpo hacia arriba hasta que el mentón pase la barra",
      "Baja controladamente hasta la posición inicial",
      "Mantén el movimiento controlado en ambas fases"
    ],
    tips: [
      "Si no puedes hacer dominadas completas, usa bandas de asistencia",
      "Mantén el core contraído durante todo el movimiento",
      "No balancees el cuerpo",
      "Progresión: negativas → asistidas → completas"
    ]
  },
  {
    id: 6,
    name: "Remo con Barra",
    description: "Ejercicio fundamental para desarrollar los músculos de la espalda media y alta.",
    muscle: "back",
    secondaryMuscles: ["biceps", "rear-delts"],
    equipment: "Barra, discos",
    difficulty: "Intermedio",
    image: "/api/placeholder/400/300",
    instructions: [
      "Párate con los pies separados al ancho de los hombros",
      "Inclínate hacia adelante manteniendo la espalda recta",
      "Agarra la barra con las manos separadas al ancho de los hombros",
      "Tira de la barra hacia el abdomen",
      "Squeeze los omóplatos al final del movimiento"
    ],
    tips: [
      "Mantén la espalda recta en todo momento",
      "Tira con los codos, no con los brazos",
      "Squeeze los omóplatos al final",
      "No uses momentum, haz el movimiento controlado"
    ]
  },

  // Ejercicios de Piernas
  {
    id: 7,
    name: "Sentadilla",
    description: "El ejercicio más importante para desarrollar fuerza y masa muscular en las piernas.",
    muscle: "legs",
    secondaryMuscles: ["glutes", "core"],
    equipment: "Barra, rack",
    difficulty: "Intermedio",
    image: "/api/placeholder/400/300",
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
    id: 8,
    name: "Zancadas",
    description: "Ejercicio unilateral excelente para desarrollar fuerza y equilibrio en las piernas.",
    muscle: "legs",
    secondaryMuscles: ["glutes", "core"],
    equipment: "Peso corporal, mancuernas opcionales",
    difficulty: "Principiante",
    image: "/api/placeholder/400/300",
    instructions: [
      "Párate derecho con los pies separados al ancho de las caderas",
      "Da un paso hacia adelante con una pierna",
      "Baja hasta que ambas rodillas estén en ángulo de 90 grados",
      "Empuja hacia arriba y regresa a la posición inicial",
      "Alterna las piernas en cada repetición"
    ],
    tips: [
      "Mantén el torso erguido",
      "No dejes que la rodilla delantera pase del tobillo",
      "Mantén el peso distribuido entre ambas piernas",
      "Puedes añadir peso sosteniendo mancuernas"
    ]
  },
  {
    id: 9,
    name: "Peso Muerto Rumano",
    description: "Ejercicio excelente para desarrollar los isquiotibiales y glúteos.",
    muscle: "legs",
    secondaryMuscles: ["glutes", "lower-back"],
    equipment: "Barra, mancuernas",
    difficulty: "Intermedio",
    image: "/api/placeholder/400/300",
    instructions: [
      "Párate con los pies separados al ancho de las caderas",
      "Sostén la barra con las manos separadas al ancho de los hombros",
      "Mantén las rodillas ligeramente flexionadas",
      "Hinge en las caderas bajando la barra por las piernas",
      "Regresa a la posición inicial apretando los glúteos"
    ],
    tips: [
      "Mantén la espalda recta",
      "Siente el estiramiento en los isquiotibiales",
      "No redondees la espalda",
      "El movimiento principal es en las caderas, no en las rodillas"
    ]
  },

  // Ejercicios de Brazos
  {
    id: 10,
    name: "Curl de Bíceps",
    description: "Ejercicio clásico para desarrollar los músculos del bíceps.",
    muscle: "arms",
    secondaryMuscles: ["forearms"],
    equipment: "Mancuernas, barra",
    difficulty: "Principiante",
    image: "/api/placeholder/400/300",
    instructions: [
      "Párate con los pies separados al ancho de los hombros",
      "Sostén las mancuernas con los brazos extendidos",
      "Mantén los codos pegados al cuerpo",
      "Curl las mancuernas hacia arriba contrayendo los bíceps",
      "Baja controladamente hasta la posición inicial"
    ],
    tips: [
      "No balancees el cuerpo",
      "Mantén los codos estacionarios",
      "Squeeze los bíceps en la parte superior",
      "Controla la fase negativa del movimiento"
    ]
  },
  {
    id: 11,
    name: "Fondos en Paralelas",
    description: "Ejercicio excelente para desarrollar fuerza en tríceps, pecho y hombros.",
    muscle: "arms",
    secondaryMuscles: ["chest", "shoulders"],
    equipment: "Barras paralelas",
    difficulty: "Intermedio",
    image: "/api/placeholder/400/300",
    instructions: [
      "Agarra las barras paralelas con los brazos extendidos",
      "Mantén el cuerpo recto y el core contraído",
      "Baja el cuerpo flexionando los codos",
      "Empuja hacia arriba hasta la posición inicial",
      "Mantén el movimiento controlado"
    ],
    tips: [
      "Mantén el torso erguido",
      "No balancees el cuerpo",
      "Baja hasta sentir el estiramiento en el pecho",
      "Si es muy difícil, usa bandas de asistencia"
    ]
  },

  // Ejercicios de Core
  {
    id: 12,
    name: "Plancha",
    description: "Ejercicio isométrico excelente para fortalecer el core completo.",
    muscle: "core",
    secondaryMuscles: ["shoulders", "glutes"],
    equipment: "Peso corporal",
    difficulty: "Principiante",
    image: "/api/placeholder/400/300",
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
  },
  {
    id: 13,
    name: "Crunch",
    description: "Ejercicio clásico para trabajar los músculos abdominales.",
    muscle: "core",
    secondaryMuscles: [],
    equipment: "Peso corporal",
    difficulty: "Principiante",
    image: "/api/placeholder/400/300",
    instructions: [
      "Acuéstate boca arriba con las rodillas flexionadas",
      "Coloca las manos detrás de la cabeza o cruzadas en el pecho",
      "Levanta los hombros del suelo contrayendo los abdominales",
      "Baja controladamente hasta la posición inicial",
      "Mantén el movimiento controlado y fluido"
    ],
    tips: [
      "No tires del cuello con las manos",
      "Levanta solo los hombros, no todo el torso",
      "Exhala al subir, inhala al bajar",
      "Mantén el core contraído durante todo el movimiento"
    ]
  }
]

export const getExercisesByMuscle = (muscle) => {
  if (muscle === 'all') return exercises
  return exercises.filter(exercise => exercise.muscle === muscle)
}

export const getExerciseById = (id) => {
  return exercises.find(exercise => exercise.id === id)
}
