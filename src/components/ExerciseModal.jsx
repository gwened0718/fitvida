import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Dumbbell, Target, Clock, Star, CheckCircle, Lightbulb, Play } from 'lucide-react'
import AdvancedExerciseAnimation from './AdvancedExerciseAnimation'
import ExerciseTips from './ExerciseTips'

const ExerciseModal = ({ exercise, onClose }) => {
  const [activeTab, setActiveTab] = useState('instructions')
  
  if (!exercise) return null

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
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-strong"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-8 border-b border-gray-200">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-2">
                  {exercise.name}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {exercise.description}
                </p>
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

            {/* Exercise Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-mint-green rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Músculo Principal</p>
                  <p className="font-semibold text-charcoal capitalize">{exercise.muscle}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center">
                  <Dumbbell className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Equipo</p>
                  <p className="font-semibold text-charcoal">{exercise.equipment}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-dark-green rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Dificultad</p>
                  <p className="font-semibold text-charcoal">{exercise.difficulty}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-mint-green rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Músculos Secundarios</p>
                  <p className="font-semibold text-charcoal text-sm">
                    {exercise.secondaryMuscles?.join(', ') || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-8 bg-light-gray rounded-xl p-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('instructions')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'instructions'
                    ? 'bg-white text-mint-green shadow-sm'
                    : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                Instrucciones
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('animation')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'animation'
                    ? 'bg-white text-mint-green shadow-sm'
                    : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                <Play className="w-4 h-4 inline mr-2" />
                Animación
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('tips')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'tips'
                    ? 'bg-white text-mint-green shadow-sm'
                    : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                <Lightbulb className="w-4 h-4 inline mr-2" />
                Consejos
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'instructions' && (
                <motion.div
                  key="instructions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="mb-8"
                >
                  <h3 className="text-2xl font-bold text-charcoal mb-6 flex items-center space-x-2">
                    <CheckCircle className="w-6 h-6 text-mint-green" />
                    <span>Instrucciones Paso a Paso</span>
                  </h3>
                  <div className="space-y-4">
                    {exercise.instructions.map((instruction, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-start space-x-4 p-4 bg-light-gray rounded-xl"
                      >
                        <div className="w-8 h-8 bg-mint-green rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {index + 1}
                        </div>
                        <p className="text-gray-700 leading-relaxed">{instruction}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

                     {activeTab === 'animation' && (
                       <motion.div
                         key="animation"
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         exit={{ opacity: 0, y: -20 }}
                         transition={{ duration: 0.3 }}
                         className="mb-8"
                       >
                         <AdvancedExerciseAnimation />
                       </motion.div>
                     )}

              {activeTab === 'tips' && (
                <motion.div
                  key="tips"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="mb-8"
                >
                  <ExerciseTips exercise={exercise} />
                </motion.div>
              )}
            </AnimatePresence>


            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="btn-primary text-lg px-8 py-4"
              >
                Entendido
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // Aquí podrías implementar la lógica para añadir a rutina
                  alert('Función de añadir a rutina próximamente')
                }}
                className="btn-outline text-lg px-8 py-4"
              >
                Añadir a Rutina
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ExerciseModal
