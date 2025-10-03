import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Trophy, 
  Target, 
  Zap, 
  Heart, 
  CheckCircle, 
  Star,
  Clock,
  Dumbbell,
  TrendingUp,
  Share2,
  Home,
  RotateCcw
} from 'lucide-react'

const RoutineCompletion = ({ routine, onClose, onRestart, onGoHome }) => {
  const [showResults, setShowResults] = useState(false)
  const [caloriesBurned, setCaloriesBurned] = useState(0)
  const [musclesWorked, setMusclesWorked] = useState([])

  useEffect(() => {
    // Simular cálculo de resultados
    setTimeout(() => {
      calculateResults()
      setShowResults(true)
    }, 1000)
  }, [])

  const calculateResults = () => {
    // Cálculo aproximado de calorías quemadas basado en duración e intensidad
    const duration = routine.exercises.length * 5 // 5 minutos promedio por ejercicio
    const intensity = getIntensityLevel(routine.goal)
    const baseCalories = 8 // calorías por minuto base
    const calculatedCalories = Math.round(duration * baseCalories * intensity)
    
    setCaloriesBurned(calculatedCalories)

    // Extraer músculos trabajados de los ejercicios
    const muscles = new Set()
    routine.exercises.forEach(exercise => {
      if (exercise.muscle) {
        muscles.add(exercise.muscle)
      }
    })
    setMusclesWorked(Array.from(muscles))
  }

  const getIntensityLevel = (goal) => {
    const intensityMap = {
      'strength': 1.3,
      'muscle': 1.2,
      'endurance': 1.1,
      'fat-loss': 1.4
    }
    return intensityMap[goal] || 1.2
  }

  const getMotivationalMessage = () => {
    const messages = [
      "¡Increíble trabajo! Has superado tus límites hoy.",
      "¡Excelente! Cada entrenamiento te acerca a tus objetivos.",
      "¡Fantástico! Tu dedicación está dando resultados.",
      "¡Impresionante! Mantén esta energía y constancia.",
      "¡Genial! Has demostrado que puedes lograr lo que te propones.",
      "¡Magnífico! Tu progreso es evidente y motivador."
    ]
    return messages[Math.floor(Math.random() * messages.length)]
  }

  const getMuscleIcon = (muscle) => {
    const muscleIcons = {
      'chest': '🫁',
      'back': '🦴',
      'legs': '🦵',
      'arms': '💪',
      'shoulders': '🏋️',
      'core': '🎯'
    }
    return muscleIcons[muscle] || '💪'
  }

  const getMuscleName = (muscle) => {
    const muscleNames = {
      'chest': 'Pecho',
      'back': 'Espalda',
      'legs': 'Piernas',
      'arms': 'Brazos',
      'shoulders': 'Hombros',
      'core': 'Core'
    }
    return muscleNames[muscle] || muscle
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-br from-mint-green/20 via-white to-orange/20 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: -20 }}
          transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
          className="bg-white rounded-3xl max-w-2xl w-full shadow-strong overflow-hidden"
        >
          {/* Header with Celebration */}
          <div className="relative bg-gradient-to-r from-mint-green to-dark-green text-white p-8 text-center overflow-hidden">
            {/* Confetti Animation */}
            <div className="absolute inset-0">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    opacity: 0, 
                    scale: 0,
                    x: Math.random() * 400,
                    y: -50
                  }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    y: [0, Math.random() * 300 + 100],
                    rotate: Math.random() * 360
                  }}
                  transition={{ 
                    duration: 3,
                    delay: i * 0.1,
                    ease: "easeOut"
                  }}
                  className="absolute w-3 h-3 bg-yellow-400 rounded-full"
                />
              ))}
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", bounce: 0.6 }}
              className="relative z-10"
            >
              <Trophy className="w-20 h-20 mx-auto mb-4 text-yellow-300" />
              <h1 className="text-4xl font-bold mb-2">¡Felicitaciones!</h1>
              <p className="text-xl text-green-100">
                Completaste tu rutina: <strong>{routine.name}</strong>
              </p>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Motivational Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center mb-8"
            >
              <p className="text-xl text-gray-700 leading-relaxed">
                {getMotivationalMessage()}
              </p>
            </motion.div>

            {/* Results */}
            <AnimatePresence>
              {showResults && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="space-y-6"
                >
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Calories Burned */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.8, type: "spring", bounce: 0.4 }}
                      className="text-center p-6 bg-gradient-to-br from-orange/10 to-orange/20 rounded-2xl"
                    >
                      <div className="w-16 h-16 bg-orange rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Zap className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-orange mb-2">{caloriesBurned}</h3>
                      <p className="text-gray-600 font-semibold">Calorías Quemadas</p>
                    </motion.div>

                    {/* Duration */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.9, type: "spring", bounce: 0.4 }}
                      className="text-center p-6 bg-gradient-to-br from-mint-green/10 to-mint-green/20 rounded-2xl"
                    >
                      <div className="w-16 h-16 bg-mint-green rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-mint-green mb-2">
                        {routine.exercises.length * 5} min
                      </h3>
                      <p className="text-gray-600 font-semibold">Tiempo Total</p>
                    </motion.div>

                    {/* Exercises Completed */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.0, type: "spring", bounce: 0.4 }}
                      className="text-center p-6 bg-gradient-to-br from-dark-green/10 to-dark-green/20 rounded-2xl"
                    >
                      <div className="w-16 h-16 bg-dark-green rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-dark-green mb-2">
                        {routine.exercises.length}
                      </h3>
                      <p className="text-gray-600 font-semibold">Ejercicios Completados</p>
                    </motion.div>
                  </div>

                  {/* Muscles Worked */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    className="bg-light-gray rounded-2xl p-6"
                  >
                    <h3 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                      <Target className="w-6 h-6 text-mint-green" />
                      <span>Músculos Trabajados</span>
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {musclesWorked.map((muscle, index) => (
                        <motion.div
                          key={muscle}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.2 + index * 0.1 }}
                          className="flex items-center space-x-3 p-3 bg-white rounded-xl shadow-sm"
                        >
                          <span className="text-2xl">{getMuscleIcon(muscle)}</span>
                          <span className="font-semibold text-gray-700 capitalize">
                            {getMuscleName(muscle)}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Progress Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 }}
                    className="text-center p-6 bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-2xl"
                  >
                    <div className="flex items-center justify-center space-x-2 mb-3">
                      <TrendingUp className="w-6 h-6 text-mint-green" />
                      <span className="text-lg font-semibold text-charcoal">
                        ¡Sigues progresando!
                      </span>
                    </div>
                    <p className="text-gray-600">
                      Cada entrenamiento te acerca más a tus objetivos. 
                      Mantén la constancia y verás resultados increíbles.
                    </p>
                  </motion.div>

                  {/* Final Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                    className="text-center p-6 bg-gradient-to-r from-orange/10 to-mint-green/10 rounded-2xl"
                  >
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Heart className="w-6 h-6 text-orange" />
                      <span className="text-2xl font-bold text-charcoal">
                        ¡Nos vemos mañana!
                      </span>
                      <Heart className="w-6 h-6 text-orange" />
                    </div>
                    <p className="text-gray-600">
                      Tu dedicación de hoy es la base del éxito de mañana
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRestart}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Repetir Rutina</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onGoHome}
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <Home className="w-5 h-5" />
                <span>Ir al Inicio</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: '¡Completé mi rutina en FitVida!',
                      text: `Acabo de completar "${routine.name}" y quemé ${caloriesBurned} calorías. ¡Únete a FitVida!`,
                      url: window.location.origin
                    })
                  } else {
                    // Fallback para navegadores que no soportan Web Share API
                    navigator.clipboard.writeText(`¡Acabo de completar "${routine.name}" y quemé ${caloriesBurned} calorías en FitVida!`)
                    alert('¡Resultados copiados al portapapeles!')
                  }
                }}
                className="btn-outline flex items-center justify-center space-x-2"
              >
                <Share2 className="w-5 h-5" />
                <span>Compartir</span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default RoutineCompletion
