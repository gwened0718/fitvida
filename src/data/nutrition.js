export const nutritionPlans = {
  'muscle-gain': {
    name: 'Ganancia Muscular',
    description: 'Plan nutricional diseñado para maximizar el crecimiento muscular y la recuperación.',
    calories: '3000-3500 kcal/día',
    protein: '2.2g proteína/kg peso corporal',
    carbs: '4-6g carbohidratos/kg peso corporal',
    fat: '0.8-1.2g grasa/kg peso corporal',
    meals: [
      {
        name: 'Desayuno',
        time: '7:00 AM',
        calories: '600-700 kcal',
        foods: [
          'Avena con plátano y mantequilla de maní',
          'Huevos revueltos con espinacas',
          'Batido de proteína',
          'Pan integral tostado'
        ]
      },
      {
        name: 'Media Mañana',
        time: '10:00 AM',
        calories: '300-400 kcal',
        foods: [
          'Frutos secos (almendras, nueces)',
          'Yogur griego con miel',
          'Fruta fresca'
        ]
      },
      {
        name: 'Almuerzo',
        time: '1:00 PM',
        calories: '700-800 kcal',
        foods: [
          'Pechuga de pollo a la plancha',
          'Arroz integral con vegetales',
          'Ensalada verde con aceite de oliva',
          'Aguacate'
        ]
      },
      {
        name: 'Merienda Pre-entreno',
        time: '4:00 PM',
        calories: '200-300 kcal',
        foods: [
          'Plátano con mantequilla de maní',
          'Café o té verde',
          'Barra energética'
        ]
      },
      {
        name: 'Cena',
        time: '7:00 PM',
        calories: '600-700 kcal',
        foods: [
          'Salmón al horno',
          'Batata asada',
          'Brócoli al vapor',
          'Quinoa'
        ]
      },
      {
        name: 'Antes de Dormir',
        time: '10:00 PM',
        calories: '200-300 kcal',
        foods: [
          'Caseína o yogur griego',
          'Frutos secos',
          'Leche de almendras'
        ]
      }
    ],
    tips: [
      'Consume proteína en cada comida',
      'Hidrátate abundantemente (3-4L agua/día)',
      'Come cada 3-4 horas',
      'Prioriza alimentos densos en nutrientes',
      'Suplementa con creatina si es necesario'
    ]
  },
  'fat-loss': {
    name: 'Pérdida de Grasa',
    description: 'Plan nutricional diseñado para crear un déficit calórico sostenible y preservar masa muscular.',
    calories: '1800-2200 kcal/día',
    protein: '1.8g proteína/kg peso corporal',
    carbs: '2-3g carbohidratos/kg peso corporal',
    fat: '0.6-0.8g grasa/kg peso corporal',
    meals: [
      {
        name: 'Desayuno',
        time: '7:00 AM',
        calories: '400-500 kcal',
        foods: [
          'Huevos con espinacas y tomate',
          'Pan integral tostado',
          'Té verde',
          'Aguacate'
        ]
      },
      {
        name: 'Media Mañana',
        time: '10:00 AM',
        calories: '150-200 kcal',
        foods: [
          'Manzana con canela',
          'Té verde',
          'Frutos secos (porción pequeña)'
        ]
      },
      {
        name: 'Almuerzo',
        time: '1:00 PM',
        calories: '500-600 kcal',
        foods: [
          'Ensalada de pollo con quinoa',
          'Vegetales al vapor',
          'Aceite de oliva',
          'Limón'
        ]
      },
      {
        name: 'Merienda',
        time: '4:00 PM',
        calories: '200-250 kcal',
        foods: [
          'Yogur griego bajo en grasa',
          'Frutos rojos',
          'Semillas de chía'
        ]
      },
      {
        name: 'Cena',
        time: '7:00 PM',
        calories: '400-500 kcal',
        foods: [
          'Pescado blanco al vapor',
          'Vegetales verdes',
          'Ensalada mixta',
          'Vinagre balsámico'
        ]
      }
    ],
    tips: [
      'Mantén un déficit calórico moderado (500-750 kcal)',
      'Prioriza proteína para preservar músculo',
      'Incluye fibra para saciedad',
      'Evita alimentos procesados',
      'Hidrátate bien para controlar el hambre'
    ]
  },
  'strength': {
    name: 'Fuerza',
    description: 'Plan nutricional optimizado para el desarrollo de fuerza máxima y potencia.',
    calories: '2500-3000 kcal/día',
    protein: '2.0g proteína/kg peso corporal',
    carbs: '3-5g carbohidratos/kg peso corporal',
    fat: '0.8-1.0g grasa/kg peso corporal',
    meals: [
      {
        name: 'Desayuno',
        time: '7:00 AM',
        calories: '600-700 kcal',
        foods: [
          'Avena con frutas y nueces',
          'Huevos con jamón',
          'Café',
          'Pan integral'
        ]
      },
      {
        name: 'Media Mañana',
        time: '10:00 AM',
        calories: '300-400 kcal',
        foods: [
          'Frutos secos',
          'Yogur griego',
          'Fruta fresca'
        ]
      },
      {
        name: 'Almuerzo',
        time: '1:00 PM',
        calories: '600-700 kcal',
        foods: [
          'Carne magra con arroz',
          'Vegetales',
          'Ensalada',
          'Aceite de oliva'
        ]
      },
      {
        name: 'Merienda Pre-entreno',
        time: '4:00 PM',
        calories: '200-300 kcal',
        foods: [
          'Plátano',
          'Café',
          'Barra energética'
        ]
      },
      {
        name: 'Cena',
        time: '7:00 PM',
        calories: '500-600 kcal',
        foods: [
          'Pollo o pescado',
          'Batata',
          'Vegetales',
          'Quinoa'
        ]
      }
    ],
    tips: [
      'Consume carbohidratos antes del entrenamiento',
      'Prioriza proteína de alta calidad',
      'Mantén niveles de energía estables',
      'Incluye grasas saludables',
      'Hidrátate adecuadamente'
    ]
  },
  'endurance': {
    name: 'Resistencia',
    description: 'Plan nutricional diseñado para optimizar el rendimiento en actividades de resistencia.',
    calories: '2800-3200 kcal/día',
    protein: '1.6g proteína/kg peso corporal',
    carbs: '5-7g carbohidratos/kg peso corporal',
    fat: '0.8-1.0g grasa/kg peso corporal',
    meals: [
      {
        name: 'Desayuno',
        time: '7:00 AM',
        calories: '600-700 kcal',
        foods: [
          'Avena con frutas',
          'Huevos',
          'Tostada integral',
          'Mantequilla de maní'
        ]
      },
      {
        name: 'Media Mañana',
        time: '10:00 AM',
        calories: '300-400 kcal',
        foods: [
          'Fruta fresca',
          'Frutos secos',
          'Yogur griego'
        ]
      },
      {
        name: 'Almuerzo',
        time: '1:00 PM',
        calories: '600-700 kcal',
        foods: [
          'Pasta integral con pollo',
          'Vegetales',
          'Ensalada',
          'Aceite de oliva'
        ]
      },
      {
        name: 'Merienda',
        time: '4:00 PM',
        calories: '300-400 kcal',
        foods: [
          'Yogur con granola',
          'Fruta',
          'Frutos secos'
        ]
      },
      {
        name: 'Cena',
        time: '7:00 PM',
        calories: '500-600 kcal',
        foods: [
          'Pescado con arroz',
          'Vegetales',
          'Ensalada',
          'Aguacate'
        ]
      }
    ],
    tips: [
      'Prioriza carbohidratos complejos',
      'Mantén reservas de glucógeno',
      'Hidrátate abundantemente',
      'Incluye electrolitos',
      'Come cada 3-4 horas'
    ]
  }
}

export const getNutritionPlan = (goal) => {
  return nutritionPlans[goal]
}

export const getAllNutritionPlans = () => {
  return Object.keys(nutritionPlans).map(key => ({
    id: key,
    ...nutritionPlans[key]
  }))
}
