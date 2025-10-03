export const routines = [
  {
    id: 1,
    name: "Rutina de Fuerza",
    description: "Desarrolla fuerza máxima con ejercicios compuestos pesados",
    goal: "strength",
    level: "Intermedio",
    duration: "60-75 min",
    frequency: "3-4 días/semana",
    equipment: "Barra, discos, rack",
    image: "/api/placeholder/400/300",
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
    image: "/api/placeholder/400/300",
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
    image: "/api/placeholder/400/300",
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
    image: "/api/placeholder/400/300",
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
  },
  {
    id: 5,
    name: "Rutina Push/Pull/Legs",
    description: "División clásica para desarrollo muscular equilibrado",
    goal: "muscle",
    level: "Avanzado",
    duration: "60-75 min",
    frequency: "6 días/semana",
    equipment: "Barra, mancuernas, máquinas",
    image: "/api/placeholder/400/300",
    exercises: [
      { name: "Push: Press banca, Press militar, Fondos", sets: "4x8-12", rest: "2-3 min" },
      { name: "Pull: Dominadas, Remo, Curl bíceps", sets: "4x8-12", rest: "2-3 min" },
      { name: "Legs: Sentadilla, Peso muerto, Zancadas", sets: "4x8-12", rest: "2-3 min" }
    ],
    benefits: [
      "Desarrollo muscular equilibrado",
      "Mayor volumen de entrenamiento",
      "Recuperación optimizada",
      "Progresión constante"
    ]
  },
  {
    id: 6,
    name: "Rutina Full Body",
    description: "Entrenamiento completo del cuerpo en cada sesión",
    goal: "strength",
    level: "Principiante",
    duration: "45-60 min",
    frequency: "3 días/semana",
    equipment: "Barra, mancuernas",
    image: "/api/placeholder/400/300",
    exercises: [
      { name: "Sentadilla", sets: "3x8-12", rest: "2-3 min" },
      { name: "Press de banca", sets: "3x8-12", rest: "2-3 min" },
      { name: "Remo con barra", sets: "3x8-12", rest: "2-3 min" },
      { name: "Press militar", sets: "3x8-12", rest: "2-3 min" },
      { name: "Peso muerto rumano", sets: "3x8-12", rest: "2-3 min" }
    ],
    benefits: [
      "Entrenamiento eficiente",
      "Ideal para principiantes",
      "Desarrollo general",
      "Fácil de seguir"
    ]
  }
]

export const getRoutinesByGoal = (goal) => {
  if (goal === 'all') return routines
  return routines.filter(routine => routine.goal === goal)
}
