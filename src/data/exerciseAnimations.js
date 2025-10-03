// Configuración de animaciones para ejercicios específicos
export const exerciseAnimations = {
  'sentadillas con barra': {
    name: 'Sentadillas con Barra',
    muscle: 'legs',
    equipment: 'barra',
    description: 'Ejercicio fundamental para el desarrollo de piernas y glúteos',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: -10, rotate: 0 },
        rightArm: { x: 20, y: -10, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      descent: {
        body: { x: 0, y: 15, rotate: 5 },
        leftArm: { x: -20, y: -5, rotate: -5 },
        rightArm: { x: 20, y: -5, rotate: 5 },
        leftLeg: { x: -15, y: 55, rotate: 30 },
        rightLeg: { x: 15, y: 55, rotate: 30 },
        breathing: 'exhale'
      },
      bottom: {
        body: { x: 0, y: 35, rotate: 10 },
        leftArm: { x: -20, y: 5, rotate: -10 },
        rightArm: { x: 20, y: 5, rotate: 10 },
        leftLeg: { x: -15, y: 75, rotate: 75 },
        rightLeg: { x: 15, y: 75, rotate: 75 },
        breathing: 'hold'
      },
      ascent: {
        body: { x: 0, y: 15, rotate: 5 },
        leftArm: { x: -20, y: -5, rotate: -5 },
        rightArm: { x: 20, y: -5, rotate: 5 },
        leftLeg: { x: -15, y: 55, rotate: 30 },
        rightLeg: { x: 15, y: 55, rotate: 30 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'barbell',
      position: { x: 0, y: -15 },
      weight: '20kg',
      color: '#696969'
    }
  },

  'press de banca': {
    name: 'Press de Banca',
    muscle: 'chest',
    equipment: 'barra',
    description: 'Ejercicio básico para el desarrollo del pecho',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0, lying: true },
        leftArm: { x: -25, y: 10, rotate: -45 },
        rightArm: { x: 25, y: 10, rotate: 45 },
        leftLeg: { x: -20, y: 60, rotate: 0 },
        rightLeg: { x: 20, y: 60, rotate: 0 },
        breathing: 'inhale'
      },
      descent: {
        body: { x: 0, y: 0, rotate: 0, lying: true },
        leftArm: { x: -25, y: 15, rotate: -60 },
        rightArm: { x: 25, y: 15, rotate: 60 },
        leftLeg: { x: -20, y: 60, rotate: 0 },
        rightLeg: { x: 20, y: 60, rotate: 0 },
        breathing: 'exhale'
      },
      bottom: {
        body: { x: 0, y: 0, rotate: 0, lying: true },
        leftArm: { x: -25, y: 20, rotate: -75 },
        rightArm: { x: 25, y: 20, rotate: 75 },
        leftLeg: { x: -20, y: 60, rotate: 0 },
        rightLeg: { x: 20, y: 60, rotate: 0 },
        breathing: 'hold'
      },
      press: {
        body: { x: 0, y: 0, rotate: 0, lying: true },
        leftArm: { x: -25, y: 15, rotate: -60 },
        rightArm: { x: 25, y: 15, rotate: 60 },
        leftLeg: { x: -20, y: 60, rotate: 0 },
        rightLeg: { x: 20, y: 60, rotate: 0 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'barbell',
      position: { x: 0, y: 5 },
      weight: '60kg',
      color: '#696969'
    }
  },

  'curl de bíceps con mancuernas': {
    name: 'Curl de Bíceps con Mancuernas',
    muscle: 'arms',
    equipment: 'mancuernas',
    description: 'Ejercicio de aislamiento para el desarrollo de bíceps',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 20, rotate: 0 },
        rightArm: { x: 20, y: 20, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      curl: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 15, rotate: -45 },
        rightArm: { x: 20, y: 15, rotate: 45 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'exhale'
      },
      peak: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 10, rotate: -90 },
        rightArm: { x: 20, y: 10, rotate: 90 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'hold'
      },
      lower: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 15, rotate: -45 },
        rightArm: { x: 20, y: 15, rotate: 45 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'dumbbells',
      position: { x: 0, y: 30 },
      weight: '15kg',
      color: '#C0C0C0'
    }
  },

  'dominadas': {
    name: 'Dominadas',
    muscle: 'back',
    equipment: 'barra',
    description: 'Ejercicio para el desarrollo de espalda y bíceps',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0, hanging: true },
        leftArm: { x: -25, y: 5, rotate: 0 },
        rightArm: { x: 25, y: 5, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      pull: {
        body: { x: 0, y: -15, rotate: -3, hanging: true },
        leftArm: { x: -25, y: 0, rotate: -45 },
        rightArm: { x: 25, y: 0, rotate: 45 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'exhale'
      },
      top: {
        body: { x: 0, y: -35, rotate: -8, hanging: true },
        leftArm: { x: -25, y: -5, rotate: -90 },
        rightArm: { x: 25, y: -5, rotate: 90 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'hold'
      },
      lower: {
        body: { x: 0, y: -15, rotate: -3, hanging: true },
        leftArm: { x: -25, y: 0, rotate: -45 },
        rightArm: { x: 25, y: 0, rotate: 45 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'pullup_bar',
      position: { x: 0, y: -40 },
      weight: 'bodyweight',
      color: '#696969'
    }
  },

  'peso muerto': {
    name: 'Peso Muerto',
    muscle: 'back',
    equipment: 'barra',
    description: 'Ejercicio fundamental para espalda, glúteos y piernas',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 25, rotate: 0 },
        rightArm: { x: 20, y: 25, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      descent: {
        body: { x: 0, y: 20, rotate: 20 },
        leftArm: { x: -20, y: 40, rotate: 0 },
        rightArm: { x: 20, y: 40, rotate: 0 },
        leftLeg: { x: -15, y: 60, rotate: 15 },
        rightLeg: { x: 15, y: 60, rotate: 15 },
        breathing: 'exhale'
      },
      bottom: {
        body: { x: 0, y: 45, rotate: 45 },
        leftArm: { x: -20, y: 65, rotate: 0 },
        rightArm: { x: 20, y: 65, rotate: 0 },
        leftLeg: { x: -15, y: 80, rotate: 30 },
        rightLeg: { x: 15, y: 80, rotate: 30 },
        breathing: 'hold'
      },
      lift: {
        body: { x: 0, y: 20, rotate: 20 },
        leftArm: { x: -20, y: 40, rotate: 0 },
        rightArm: { x: 20, y: 40, rotate: 0 },
        leftLeg: { x: -15, y: 60, rotate: 15 },
        rightLeg: { x: 15, y: 60, rotate: 15 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'barbell',
      position: { x: 0, y: 70 },
      weight: '80kg',
      color: '#696969'
    }
  },

  'flexiones': {
    name: 'Flexiones',
    muscle: 'chest',
    equipment: 'bodyweight',
    description: 'Ejercicio básico para pecho, hombros y tríceps',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0, prone: true },
        leftArm: { x: -25, y: 10, rotate: 0 },
        rightArm: { x: 25, y: 10, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      descent: {
        body: { x: 0, y: 15, rotate: 0, prone: true },
        leftArm: { x: -25, y: 15, rotate: -30 },
        rightArm: { x: 25, y: 15, rotate: 30 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'exhale'
      },
      bottom: {
        body: { x: 0, y: 25, rotate: 0, prone: true },
        leftArm: { x: -25, y: 20, rotate: -60 },
        rightArm: { x: 25, y: 20, rotate: 60 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'hold'
      },
      push: {
        body: { x: 0, y: 15, rotate: 0, prone: true },
        leftArm: { x: -25, y: 15, rotate: -30 },
        rightArm: { x: 25, y: 15, rotate: 30 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'floor',
      position: { x: 0, y: 25 },
      weight: 'bodyweight',
      color: '#8B4513'
    }
  },

  'extensiones de tríceps': {
    name: 'Extensiones de Tríceps',
    muscle: 'arms',
    equipment: 'mancuernas',
    description: 'Ejercicio de aislamiento para el desarrollo de tríceps',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 5, rotate: 90 },
        rightArm: { x: 20, y: 5, rotate: -90 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      extension: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 10, rotate: 90 },
        rightArm: { x: 20, y: 10, rotate: -90 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'exhale'
      },
      bottom: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 15, rotate: 90 },
        rightArm: { x: 20, y: 15, rotate: -90 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'hold'
      },
      flex: {
        body: { x: 0, y: 0, rotate: 0 },
        leftArm: { x: -20, y: 10, rotate: 90 },
        rightArm: { x: 20, y: 10, rotate: -90 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'dumbbells',
      position: { x: 0, y: 5 },
      weight: '10kg',
      color: '#C0C0C0'
    }
  },

  'remada con barra': {
    name: 'Remada con Barra',
    muscle: 'back',
    equipment: 'barra',
    description: 'Ejercicio fundamental para el desarrollo de la espalda',
    phases: {
      initial: {
        body: { x: 0, y: 20, rotate: 30 },
        leftArm: { x: -20, y: 40, rotate: 0 },
        rightArm: { x: 20, y: 40, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      pull: {
        body: { x: 0, y: 15, rotate: 25 },
        leftArm: { x: -20, y: 35, rotate: -30 },
        rightArm: { x: 20, y: 35, rotate: 30 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'exhale'
      },
      peak: {
        body: { x: 0, y: 10, rotate: 20 },
        leftArm: { x: -20, y: 30, rotate: -60 },
        rightArm: { x: 20, y: 30, rotate: 60 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'hold'
      },
      lower: {
        body: { x: 0, y: 15, rotate: 25 },
        leftArm: { x: -20, y: 35, rotate: -30 },
        rightArm: { x: 20, y: 35, rotate: 30 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'barbell',
      position: { x: 0, y: 45 },
      weight: '40kg',
      color: '#696969'
    }
  },

  'plancha': {
    name: 'Plancha',
    muscle: 'core',
    equipment: 'bodyweight',
    description: 'Ejercicio isométrico para fortalecer el core',
    phases: {
      initial: {
        body: { x: 0, y: 0, rotate: 0, prone: true },
        leftArm: { x: -25, y: 10, rotate: 0 },
        rightArm: { x: 25, y: 10, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      },
      hold1: {
        body: { x: 0, y: 0, rotate: 0, prone: true },
        leftArm: { x: -25, y: 10, rotate: 0 },
        rightArm: { x: 25, y: 10, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'exhale'
      },
      hold2: {
        body: { x: 0, y: 0, rotate: 0, prone: true },
        leftArm: { x: -25, y: 10, rotate: 0 },
        rightArm: { x: 25, y: 10, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'hold'
      },
      hold3: {
        body: { x: 0, y: 0, rotate: 0, prone: true },
        leftArm: { x: -25, y: 10, rotate: 0 },
        rightArm: { x: 25, y: 10, rotate: 0 },
        leftLeg: { x: -15, y: 40, rotate: 0 },
        rightLeg: { x: 15, y: 40, rotate: 0 },
        breathing: 'inhale'
      }
    },
    equipmentConfig: {
      type: 'floor',
      position: { x: 0, y: 25 },
      weight: 'bodyweight',
      color: '#8B4513'
    }
  }
}

// Función para obtener ejercicio por nombre
export const getExerciseByName = (name) => {
  return exerciseAnimations[name] || exerciseAnimations['sentadillas con barra']
}

// Lista de todos los ejercicios disponibles
export const getAllExercises = () => {
  return Object.keys(exerciseAnimations).map(key => ({
    key,
    ...exerciseAnimations[key]
  }))
}
