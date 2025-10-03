import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  X, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Volume2,
  VolumeX,
  Target,
  Timer
} from 'lucide-react'

const RoutineTimer = ({ routine, onClose, onComplete }) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [phase, setPhase] = useState('exercise') // 'exercise', 'rest'
  const [showGuide, setShowGuide] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const intervalRef = useRef(null)
  const audioRef = useRef(null)

  const currentExercise = routine.exercises[currentExerciseIndex]
  const totalExercises = routine.exercises.length

  // Calcular tiempo total estimado
  const getEstimatedTime = () => {
    let totalMinutes = 0
    routine.exercises.forEach(exercise => {
      const sets = parseInt(exercise.sets.split('x')[0])
      const reps = exercise.sets.split('x')[1]
      const restMinutes = parseInt(exercise.rest.split(' ')[0])
      totalMinutes += (sets * restMinutes) + (sets * 2) // 2 min por serie de ejercicio
    })
    return totalMinutes
  }

  const estimatedTime = getEstimatedTime()

  // Inicializar temporizador
  useEffect(() => {
    if (isPlaying && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            // Cambiar fase o ejercicio
            if (phase === 'exercise') {
              setPhase('rest')
              const restTime = parseInt(currentExercise.rest.split(' ')[0]) * 60
              setTimeRemaining(restTime)
              if (soundEnabled) playSound()
            } else {
              setPhase('exercise')
              setCurrentExerciseIndex(prev => {
                if (prev >= totalExercises - 1) {
                  setIsPlaying(false)
                  // Rutina completada
                  setTimeout(() => {
                    onComplete && onComplete()
                  }, 1000)
                  return prev
                }
                return prev + 1
              })
              setTimeRemaining(120) // 2 minutos por ejercicio
            }
            return prev
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isPlaying, timeRemaining, phase, currentExercise, totalExercises, soundEnabled])

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const startTimer = () => {
    setIsPlaying(true)
    if (timeRemaining === 0) {
      setTimeRemaining(120) // 2 minutos por ejercicio
    }
  }

  const pauseTimer = () => {
    setIsPlaying(false)
  }

  const resetTimer = () => {
    setIsPlaying(false)
    setTimeRemaining(0)
    setCurrentExerciseIndex(0)
    setPhase('exercise')
  }

  const nextExercise = () => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(prev => prev + 1)
      setPhase('exercise')
      setTimeRemaining(120)
    }
  }

  const prevExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1)
      setPhase('exercise')
      setTimeRemaining(120)
    }
  }

  const progress = ((currentExerciseIndex + 1) / totalExercises) * 100

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.2 }}
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-strong"
        >
          {/* Header */}
          <div className="relative p-6 border-b border-gray-200 bg-gradient-to-r from-mint-green to-dark-green text-white">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">{routine.name}</h2>
                <p className="text-green-100">Tiempo estimado: {estimatedTime} minutos</p>
              </div>
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-2 rounded-lg hover:bg-white/20 transition-colors duration-300"
                >
                  {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-white/20 transition-colors duration-300"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-white/20 rounded-full h-2">
              <motion.div
                className="bg-white h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-center mt-2 text-green-100">
              Ejercicio {currentExerciseIndex + 1} de {totalExercises}
            </p>
          </div>

          {/* Timer Display */}
          <div className="p-8 text-center bg-gradient-to-br from-light-gray to-white">
            <div className="mb-6">
              <div className="text-6xl font-bold text-charcoal mb-2">
                {formatTime(timeRemaining)}
              </div>
              <div className="flex items-center justify-center space-x-2 text-lg">
                <div className={`w-3 h-3 rounded-full ${phase === 'exercise' ? 'bg-mint-green' : 'bg-orange'}`} />
                <span className="text-gray-600">
                  {phase === 'exercise' ? 'Ejercicio' : 'Descanso'}
                </span>
              </div>
            </div>

            {/* Timer Controls */}
            <div className="flex justify-center space-x-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={isPlaying ? pauseTimer : startTimer}
                className={`p-4 rounded-2xl font-semibold text-lg flex items-center space-x-2 ${
                  isPlaying 
                    ? 'bg-orange text-white hover:bg-orange-dark' 
                    : 'bg-mint-green text-white hover:bg-dark-green'
                }`}
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                <span>{isPlaying ? 'Pausar' : 'Iniciar'}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetTimer}
                className="p-4 rounded-2xl font-semibold text-lg bg-gray-500 text-white hover:bg-gray-600 flex items-center space-x-2"
              >
                <RotateCcw className="w-6 h-6" />
                <span>Reiniciar</span>
              </motion.button>
            </div>

            {/* Exercise Navigation */}
            <div className="flex justify-center space-x-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={prevExercise}
                disabled={currentExerciseIndex === 0}
                className="p-3 rounded-xl font-semibold bg-white text-mint-green border-2 border-mint-green hover:bg-mint-green hover:text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Anterior</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextExercise}
                disabled={currentExerciseIndex >= totalExercises - 1}
                className="p-3 rounded-xl font-semibold bg-white text-mint-green border-2 border-mint-green hover:bg-mint-green hover:text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Current Exercise */}
          <div className="p-8">
            <div className="text-center mb-6">
              <h3 className="text-3xl font-bold text-charcoal mb-2">
                {currentExercise.name}
              </h3>
              <div className="flex justify-center space-x-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-mint-green" />
                  <span>{currentExercise.sets}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Timer className="w-5 h-5 text-orange" />
                  <span>Descanso: {currentExercise.rest}</span>
                </div>
              </div>
            </div>

            {/* Guide Toggle */}
            <div className="flex justify-center mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowGuide(!showGuide)}
                className={`p-3 rounded-xl font-semibold flex items-center space-x-2 ${
                  showGuide 
                    ? 'bg-mint-green text-white' 
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                <CheckCircle className="w-5 h-5" />
                <span>{showGuide ? 'Ocultar Guía' : 'Mostrar Guía'}</span>
              </motion.button>
            </div>

            {/* Exercise Instructions */}
            <AnimatePresence>
              {showGuide && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-light-gray rounded-xl p-6 mb-6"
                >
                  <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                    <Clock className="w-6 h-6 text-mint-green" />
                    <span>Instrucciones</span>
                  </h4>
                  <div className="space-y-3">
                    <p className="text-gray-700">
                      • Realiza {currentExercise.sets} series del ejercicio
                    </p>
                    <p className="text-gray-700">
                      • Descansa {currentExercise.rest} entre series
                    </p>
                    <p className="text-gray-700">
                      • Mantén la técnica correcta en todo momento
                    </p>
                    <p className="text-gray-700">
                      • Si no puedes completar todas las repeticiones, reduce el peso
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Exercise List */}
            <div className="space-y-3">
              {routine.exercises.map((exercise, index) => (
                <motion.div
                  key={index}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    index === currentExerciseIndex
                      ? 'border-mint-green bg-mint-green/10'
                      : index < currentExerciseIndex
                      ? 'border-green-300 bg-green-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                        index === currentExerciseIndex
                          ? 'bg-mint-green text-white'
                          : index < currentExerciseIndex
                          ? 'bg-green-400 text-white'
                          : 'bg-gray-300 text-gray-600'
                      }`}>
                        {index < currentExerciseIndex ? '✓' : index + 1}
                      </div>
                      <div>
                        <h5 className="font-semibold text-charcoal">{exercise.name}</h5>
                        <p className="text-sm text-gray-600">{exercise.sets} - {exercise.rest}</p>
                      </div>
                    </div>
                    {index < currentExerciseIndex && (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Audio Element */}
          <audio ref={audioRef} preload="auto">
            <source src="/notification.mp3" type="audio/mpeg" />
          </audio>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default RoutineTimer
