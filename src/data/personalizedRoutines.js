// Rutinas personalizadas basadas en el perfil del usuario
export const getPersonalizedRoutines = (userProfile) => {
  if (!userProfile) return []

  const { goal, bodyType, activityLevel } = userProfile

  const baseRoutines = {
    // Rutinas para ganar masa muscular
    muscle_gain: [
      {
        id: 'muscle_gain_1',
        name: 'Fuerza y Volumen',
        description: 'Rutina enfocada en ganancia de masa muscular',
        duration: '60 min',
        difficulty: 'Intermedio',
        goal: 'Ganancia de masa muscular',
        bodyType: 'mesomorph',
        exercises: [
          {
            name: 'Sentadillas con Barra',
            sets: 4,
            reps: '8-10',
            rest: '2-3 min',
            muscle: 'legs'
          },
          {
            name: 'Press de Banca',
            sets: 4,
            reps: '8-10',
            rest: '2-3 min',
            muscle: 'chest'
          },
          {
            name: 'Peso Muerto',
            sets: 4,
            reps: '6-8',
            rest: '3 min',
            muscle: 'back'
          },
          {
            name: 'Dominadas',
            sets: 3,
            reps: '6-10',
            rest: '2 min',
            muscle: 'back'
          },
          {
            name: 'Press Militar',
            sets: 3,
            reps: '8-10',
            rest: '2 min',
            muscle: 'shoulders'
          },
          {
            name: 'Curl de Bíceps',
            sets: 3,
            reps: '10-12',
            rest: '90 seg',
            muscle: 'arms'
          }
        ],
        tips: [
          'Enfócate en la técnica antes que en el peso',
          'Progresión gradual en peso',
          'Descanso adecuado entre series',
          'Alimentación rica en proteínas'
        ]
      },
      {
        id: 'muscle_gain_2',
        name: 'Hipertrofia Ectomorfo',
        description: 'Rutina específica para ectomorfos que buscan ganar masa',
        duration: '45 min',
        difficulty: 'Principiante',
        goal: 'Ganancia de masa muscular',
        bodyType: 'ectomorph',
        exercises: [
          {
            name: 'Sentadillas con Barra',
            sets: 3,
            reps: '10-12',
            rest: '2 min',
            muscle: 'legs'
          },
          {
            name: 'Press de Banca',
            sets: 3,
            reps: '10-12',
            rest: '2 min',
            muscle: 'chest'
          },
          {
            name: 'Remada con Barra',
            sets: 3,
            reps: '10-12',
            rest: '2 min',
            muscle: 'back'
          },
          {
            name: 'Press Militar',
            sets: 3,
            reps: '10-12',
            rest: '90 seg',
            muscle: 'shoulders'
          },
          {
            name: 'Curl de Bíceps',
            sets: 3,
            reps: '12-15',
            rest: '60 seg',
            muscle: 'arms'
          },
          {
            name: 'Extensiones de Tríceps',
            sets: 3,
            reps: '12-15',
            rest: '60 seg',
            muscle: 'arms'
          }
        ],
        tips: [
          'Más repeticiones, menos peso',
          'Menos tiempo de descanso',
          'Enfoque en volumen total',
          'Superávit calórico importante'
        ]
      }
    ],

    // Rutinas para perder peso
    weight_loss: [
      {
        id: 'weight_loss_1',
        name: 'Quema de Grasa Intensa',
        description: 'Rutina HIIT para máxima quema de calorías',
        duration: '30 min',
        difficulty: 'Avanzado',
        goal: 'Pérdida de peso',
        bodyType: 'endomorph',
        exercises: [
          {
            name: 'Burpees',
            sets: 4,
            reps: '15-20',
            rest: '60 seg',
            muscle: 'full_body'
          },
          {
            name: 'Mountain Climbers',
            sets: 4,
            reps: '30 seg',
            rest: '30 seg',
            muscle: 'core'
          },
          {
            name: 'Jump Squats',
            sets: 4,
            reps: '15-20',
            rest: '60 seg',
            muscle: 'legs'
          },
          {
            name: 'Push-ups',
            sets: 3,
            reps: '10-15',
            rest: '45 seg',
            muscle: 'chest'
          },
          {
            name: 'Plank',
            sets: 3,
            reps: '30-45 seg',
            rest: '30 seg',
            muscle: 'core'
          },
          {
            name: 'High Knees',
            sets: 3,
            reps: '30 seg',
            rest: '30 seg',
            muscle: 'legs'
          }
        ],
        tips: [
          'Intensidad alta en cada ejercicio',
          'Mínimo descanso entre series',
          'Mantén el ritmo cardíaco elevado',
          'Hidratación constante'
        ]
      },
      {
        id: 'weight_loss_2',
        name: 'Cardio Funcional',
        description: 'Ejercicios funcionales para pérdida de peso sostenida',
        duration: '45 min',
        difficulty: 'Intermedio',
        goal: 'Pérdida de peso',
        bodyType: 'all',
        exercises: [
          {
            name: 'Sentadillas',
            sets: 4,
            reps: '15-20',
            rest: '90 seg',
            muscle: 'legs'
          },
          {
            name: 'Flexiones',
            sets: 3,
            reps: '10-15',
            rest: '60 seg',
            muscle: 'chest'
          },
          {
            name: 'Lunges',
            sets: 3,
            reps: '12 cada pierna',
            rest: '60 seg',
            muscle: 'legs'
          },
          {
            name: 'Plancha',
            sets: 3,
            reps: '30-45 seg',
            rest: '45 seg',
            muscle: 'core'
          },
          {
            name: 'Jumping Jacks',
            sets: 3,
            reps: '30 seg',
            rest: '30 seg',
            muscle: 'full_body'
          }
        ],
        tips: [
          'Movimientos funcionales',
          'Trabajo de múltiples grupos musculares',
          'Déficit calórico controlado',
          'Consistencia es clave'
        ]
      }
    ],

    // Rutinas para mantenimiento
    maintenance: [
      {
        id: 'maintenance_1',
        name: 'Equilibrio Total',
        description: 'Rutina balanceada para mantener forma física',
        duration: '50 min',
        difficulty: 'Intermedio',
        goal: 'Mantenimiento',
        bodyType: 'all',
        exercises: [
          {
            name: 'Sentadillas con Barra',
            sets: 3,
            reps: '12-15',
            rest: '2 min',
            muscle: 'legs'
          },
          {
            name: 'Press de Banca',
            sets: 3,
            reps: '12-15',
            rest: '2 min',
            muscle: 'chest'
          },
          {
            name: 'Remada con Barra',
            sets: 3,
            reps: '12-15',
            rest: '2 min',
            muscle: 'back'
          },
          {
            name: 'Press Militar',
            sets: 3,
            reps: '12-15',
            rest: '90 seg',
            muscle: 'shoulders'
          },
          {
            name: 'Plancha',
            sets: 3,
            reps: '30-45 seg',
            rest: '60 seg',
            muscle: 'core'
          }
        ],
        tips: [
          'Mantén la intensidad moderada',
          'Enfoque en la técnica',
          'Variedad en ejercicios',
          'Equilibrio entre fuerza y cardio'
        ]
      }
    ],

    // Rutinas para tonificar
    tone: [
      {
        id: 'tone_1',
        name: 'Definición Corporal',
        description: 'Rutina para tonificar y definir músculos',
        duration: '40 min',
        difficulty: 'Intermedio',
        goal: 'Tonificar',
        bodyType: 'all',
        exercises: [
          {
            name: 'Sentadillas con Peso Corporal',
            sets: 4,
            reps: '15-20',
            rest: '60 seg',
            muscle: 'legs'
          },
          {
            name: 'Flexiones',
            sets: 4,
            reps: '12-15',
            rest: '60 seg',
            muscle: 'chest'
          },
          {
            name: 'Lunges',
            sets: 3,
            reps: '12 cada pierna',
            rest: '45 seg',
            muscle: 'legs'
          },
          {
            name: 'Plancha',
            sets: 3,
            reps: '45-60 seg',
            rest: '30 seg',
            muscle: 'core'
          },
          {
            name: 'Tricep Dips',
            sets: 3,
            reps: '10-12',
            rest: '45 seg',
            muscle: 'arms'
          },
          {
            name: 'Mountain Climbers',
            sets: 3,
            reps: '30 seg',
            rest: '30 seg',
            muscle: 'core'
          }
        ],
        tips: [
          'Repeticiones moderadas-altas',
          'Tiempo bajo tensión',
          'Enfoque en control',
          'Combinación de fuerza y resistencia'
        ]
      }
    ]
  }

  // Filtrar rutinas basadas en el objetivo
  let targetRoutines = []
  switch (goal) {
    case 'gain_muscle':
      targetRoutines = baseRoutines.muscle_gain
      break
    case 'lose_weight':
      targetRoutines = baseRoutines.weight_loss
      break
    case 'maintain':
      targetRoutines = baseRoutines.maintenance
      break
    case 'tone':
      targetRoutines = baseRoutines.tone
      break
    default:
      targetRoutines = baseRoutines.maintenance
  }

  // Filtrar por tipo de cuerpo si es específico
  if (bodyType && bodyType !== 'all') {
    return targetRoutines.filter(routine => 
      routine.bodyType === bodyType || routine.bodyType === 'all'
    )
  }

  return targetRoutines
}

// Función para obtener rutinas recomendadas
export const getRecommendedRoutines = (userProfile) => {
  const routines = getPersonalizedRoutines(userProfile)
  
  // Ordenar por nivel de actividad del usuario
  const activityLevel = userProfile?.activityLevel || 'moderate'
  const difficultyOrder = {
    sedentary: ['Principiante', 'Intermedio'],
    light: ['Principiante', 'Intermedio'],
    moderate: ['Intermedio', 'Avanzado'],
    active: ['Intermedio', 'Avanzado'],
    very_active: ['Avanzado', 'Intermedio']
  }

  return routines.sort((a, b) => {
    const order = difficultyOrder[activityLevel] || ['Intermedio']
    const aIndex = order.indexOf(a.difficulty)
    const bIndex = order.indexOf(b.difficulty)
    
    if (aIndex === -1 && bIndex === -1) return 0
    if (aIndex === -1) return 1
    if (bIndex === -1) return -1
    
    return aIndex - bIndex
  })
}

