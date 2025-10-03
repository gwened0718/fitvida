import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  User, 
  Target, 
  Zap, 
  Shield, 
  TrendingUp, 
  Dumbbell,
  Apple,
  Clock,
  CheckCircle,
  Lightbulb,
  ArrowRight
} from 'lucide-react'

const BodyTypeGuide = ({ onClose, onSelectBodyType }) => {
  const [selectedType, setSelectedType] = useState(null)
  const [showDetails, setShowDetails] = useState(false)

  const bodyTypes = [
    {
      id: 'ectomorph',
      name: 'Ectomorfo',
      description: 'Naturally thin with long limbs',
      characteristics: [
        'Delgado y esbelto naturalmente',
        'Extremidades largas y finas',
        'Metabolismo rápido',
        'Dificultad para ganar masa muscular',
        'Poca grasa corporal',
        'Huesos pequeños y delgados'
      ],
      strengths: [
        'Excelente resistencia cardiovascular',
        'Recuperación rápida',
        'Flexibilidad natural',
        'Ideal para deportes de resistencia'
      ],
      challenges: [
        'Dificultad para ganar peso',
        'Necesita más calorías',
        'Requiere entrenamiento específico',
        'Recuperación nutricional importante'
      ],
      training: {
        focus: 'Hipertrofia y fuerza',
        frequency: '3-4 días por semana',
        duration: '45-60 minutos',
        rest: '2-3 minutos entre series',
        exercises: 'Ejercicios compuestos pesados'
      },
      nutrition: {
        calories: 'Superávit calórico (300-500 kcal)',
        protein: '1.6-2.2g por kg de peso',
        carbs: '4-6g por kg de peso',
        fats: '0.8-1.2g por kg de peso',
        meals: '5-7 comidas al día'
      },
      icon: User,
      color: 'from-blue-400 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    {
      id: 'mesomorph',
      name: 'Mesomorfo',
      description: 'Naturally muscular and athletic',
      characteristics: [
        'Musculatura desarrollada naturalmente',
        'Estructura ósea mediana',
        'Metabolismo equilibrado',
        'Gana masa y fuerza fácilmente',
        'Cuerpo atlético por naturaleza',
        'Proporciones equilibradas'
      ],
      strengths: [
        'Gana músculo rápidamente',
        'Fuerza natural',
        'Responde bien al entrenamiento',
        'Versátil en diferentes deportes'
      ],
      challenges: [
        'Puede ganar grasa si no entrena',
        'Necesita variar rutinas',
        'Tendencia al estancamiento',
        'Requiere disciplina nutricional'
      ],
      training: {
        focus: 'Fuerza e hipertrofia equilibrada',
        frequency: '4-5 días por semana',
        duration: '60-75 minutos',
        rest: '2-3 minutos entre series',
        exercises: 'Variedad de ejercicios'
      },
      nutrition: {
        calories: 'Mantenimiento o ligero superávit',
        protein: '1.4-2.0g por kg de peso',
        carbs: '3-5g por kg de peso',
        fats: '0.7-1.0g por kg de peso',
        meals: '4-5 comidas al día'
      },
      icon: Zap,
      color: 'from-green-400 to-green-600',
      bgColor: 'from-green-50 to-green-100'
    },
    {
      id: 'endomorph',
      name: 'Endomorfo',
      description: 'Naturally broader with higher body fat',
      characteristics: [
        'Estructura ósea más ancha',
        'Tendencia a acumular grasa',
        'Metabolismo más lento',
        'Cuerpo más redondeado',
        'Hombros estrechos, caderas anchas',
        'Fuerza natural en tren inferior'
      ],
      strengths: [
        'Fuerza natural en piernas',
        'Resistencia en entrenamientos',
        'Puede ganar músculo fácilmente',
        'Bueno para levantamientos pesados'
      ],
      challenges: [
        'Dificultad para perder grasa',
        'Metabolismo lento',
        'Necesita más cardio',
        'Control estricto de calorías'
      ],
      training: {
        focus: 'Pérdida de grasa y definición',
        frequency: '5-6 días por semana',
        duration: '60-90 minutos',
        rest: '1-2 minutos entre series',
        exercises: 'Más volumen, menos peso'
      },
      nutrition: {
        calories: 'Déficit calórico (300-500 kcal)',
        protein: '1.8-2.4g por kg de peso',
        carbs: '2-4g por kg de peso',
        fats: '0.6-0.8g por kg de peso',
        meals: '4-5 comidas controladas'
      },
      icon: Shield,
      color: 'from-orange-400 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100'
    }
  ]

  const selectedBodyType = bodyTypes.find(type => type.id === selectedType)

  const handleSelectType = (typeId) => {
    setSelectedType(typeId)
    setShowDetails(true)
  }

  const handleConfirmSelection = () => {
    if (selectedBodyType && onSelectBodyType) {
      onSelectBodyType(selectedBodyType)
    }
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.2 }}
          className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-strong"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-6 border-b border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-2 flex items-center space-x-2">
                  <Target className="w-8 h-8 text-mint-green" />
                  <span>Guía de Tipos de Cuerpo</span>
                </h2>
                <p className="text-gray-600">Identifica tu tipo de cuerpo para obtener recomendaciones personalizadas</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-light-gray transition-colors duration-300"
              >
                <X className="w-6 h-6 text-gray-500" />
              </motion.button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {!showDetails ? (
              // Body Type Selection
              <div>
                <h3 className="text-2xl font-bold text-charcoal mb-6 text-center">
                  ¿Cuál de estos tipos describe mejor tu cuerpo?
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {bodyTypes.map((type, index) => {
                    const Icon = type.icon
                    return (
                      <motion.div
                        key={type.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelectType(type.id)}
                        className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 bg-gradient-to-br ${type.bgColor} hover:shadow-medium`}
                      >
                        {/* Body Type Illustration */}
                        <div className="text-center mb-6">
                          <div className={`w-24 h-24 bg-gradient-to-r ${type.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                            <Icon className="w-12 h-12 text-white" />
                          </div>
                          <h4 className="text-xl font-bold text-charcoal mb-2">{type.name}</h4>
                          <p className="text-gray-600 text-sm">{type.description}</p>
                        </div>

                        {/* Key Characteristics */}
                        <div className="space-y-2 mb-4">
                          {type.characteristics.slice(0, 3).map((char, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-sm text-gray-700">
                              <div className={`w-2 h-2 bg-gradient-to-r ${type.color} rounded-full`} />
                              <span>{char}</span>
                            </div>
                          ))}
                        </div>

                        {/* Action Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`w-full py-3 px-4 bg-gradient-to-r ${type.color} text-white rounded-xl font-semibold flex items-center justify-center space-x-2`}
                        >
                          <span>Seleccionar</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Info Box */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="mt-8 p-6 bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-xl"
                >
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="w-6 h-6 text-orange mt-1" />
                    <div>
                      <h4 className="font-semibold text-charcoal mb-2">¿No estás seguro?</h4>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        La mayoría de las personas son una combinación de dos tipos. Selecciona el que más se parezca a ti 
                        y podrás ajustar las recomendaciones según tus resultados.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ) : (
              // Detailed View
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedType}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Body Type Header */}
                  <div className={`p-6 rounded-2xl bg-gradient-to-br ${selectedBodyType.bgColor} mb-8`}>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-r ${selectedBodyType.color} rounded-full flex items-center justify-center shadow-lg`}>
                        <selectedBodyType.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-charcoal">{selectedBodyType.name}</h3>
                        <p className="text-gray-600">{selectedBodyType.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Characteristics */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                          <User className="w-5 h-5 text-mint-green" />
                          <span>Características Físicas</span>
                        </h4>
                        <div className="space-y-2">
                          {selectedBodyType.characteristics.map((char, idx) => (
                            <div key={idx} className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                              <CheckCircle className="w-5 h-5 text-mint-green flex-shrink-0" />
                              <span className="text-gray-700">{char}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                          <TrendingUp className="w-5 h-5 text-green-500" />
                          <span>Fortalezas</span>
                        </h4>
                        <div className="space-y-2">
                          {selectedBodyType.strengths.map((strength, idx) => (
                            <div key={idx} className="flex items-center space-x-3 p-3 bg-green-50 rounded-xl border border-green-200">
                              <div className="w-2 h-2 bg-green-500 rounded-full" />
                              <span className="text-gray-700">{strength}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                          <Target className="w-5 h-5 text-orange" />
                          <span>Desafíos</span>
                        </h4>
                        <div className="space-y-2">
                          {selectedBodyType.challenges.map((challenge, idx) => (
                            <div key={idx} className="flex items-center space-x-3 p-3 bg-orange-50 rounded-xl border border-orange-200">
                              <div className="w-2 h-2 bg-orange-500 rounded-full" />
                              <span className="text-gray-700">{challenge}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="space-y-6">
                      {/* Training Recommendations */}
                      <div>
                        <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                          <Dumbbell className="w-5 h-5 text-mint-green" />
                          <span>Recomendaciones de Entrenamiento</span>
                        </h4>
                        <div className="bg-light-gray rounded-xl p-4 space-y-3">
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Enfoque:</span>
                            <span className="text-mint-green">{selectedBodyType.training.focus}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Frecuencia:</span>
                            <span className="text-mint-green">{selectedBodyType.training.frequency}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Duración:</span>
                            <span className="text-mint-green">{selectedBodyType.training.duration}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Descanso:</span>
                            <span className="text-mint-green">{selectedBodyType.training.rest}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Ejercicios:</span>
                            <span className="text-mint-green text-sm">{selectedBodyType.training.exercises}</span>
                          </div>
                        </div>
                      </div>

                      {/* Nutrition Recommendations */}
                      <div>
                        <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                          <Apple className="w-5 h-5 text-orange" />
                          <span>Recomendaciones Nutricionales</span>
                        </h4>
                        <div className="bg-light-gray rounded-xl p-4 space-y-3">
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Calorías:</span>
                            <span className="text-orange text-sm">{selectedBodyType.nutrition.calories}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Proteína:</span>
                            <span className="text-orange">{selectedBodyType.nutrition.protein}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Carbohidratos:</span>
                            <span className="text-orange">{selectedBodyType.nutrition.carbs}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Grasas:</span>
                            <span className="text-orange">{selectedBodyType.nutrition.fats}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-semibold text-gray-700">Comidas:</span>
                            <span className="text-orange">{selectedBodyType.nutrition.meals}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between mt-8">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowDetails(false)}
                      className="btn-outline"
                    >
                      Volver
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleConfirmSelection}
                      className={`btn-primary bg-gradient-to-r ${selectedBodyType.color}`}
                    >
                      Confirmar Selección
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default BodyTypeGuide
