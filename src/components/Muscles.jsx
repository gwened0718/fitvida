import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Dumbbell, Target, ArrowRight, Info } from 'lucide-react'
import { muscleGroups, getMuscleGroup } from '../data/muscles'
import { exercises, getExercisesByMuscle } from '../data/exercises'

const Muscles = ({ onSectionChange }) => {
  const [selectedMuscle, setSelectedMuscle] = useState(null)

  const handleMuscleClick = (muscleId) => {
    setSelectedMuscle(muscleId)
  }

  const muscleData = selectedMuscle ? getMuscleGroup(selectedMuscle) : null
  const relatedExercises = selectedMuscle ? getExercisesByMuscle(selectedMuscle) : []

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-light-gray to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Anatomía</span>
            <br />
            <span className="text-orange">Muscular</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce tu cuerpo y optimiza tus entrenamientos con información detallada sobre cada grupo muscular
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Muscle Groups */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-charcoal mb-6 flex items-center space-x-2">
              <Heart className="w-6 h-6 text-mint-green" />
              <span>Grupos Musculares</span>
            </h2>

            {Object.entries(muscleGroups).map(([muscleId, muscle]) => (
              <motion.div
                key={muscleId}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleMuscleClick(muscleId)}
                className={`
                  p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2
                  ${selectedMuscle === muscleId
                    ? 'bg-gradient-to-r from-mint-green to-dark-green text-white shadow-medium border-mint-green'
                    : 'bg-white text-charcoal hover:bg-light-gray border-gray-200 hover:border-mint-green'
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`
                      w-12 h-12 rounded-xl flex items-center justify-center
                      ${selectedMuscle === muscleId
                        ? 'bg-white/20'
                        : 'bg-gradient-to-r from-mint-green to-dark-green'
                      }
                    `}>
                      <Dumbbell className={`
                        w-6 h-6
                        ${selectedMuscle === muscleId ? 'text-white' : 'text-white'}
                      `} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{muscle.name}</h3>
                      <p className={`
                        text-sm leading-relaxed
                        ${selectedMuscle === muscleId ? 'text-white/90' : 'text-gray-600'}
                      `}>
                        {muscle.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className={`
                    w-5 h-5 transition-transform duration-300
                    ${selectedMuscle === muscleId ? 'text-white' : 'text-gray-400'}
                  `} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Muscle Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {selectedMuscle ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMuscle}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="card p-8"
                >
                  {/* Muscle Header */}
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-charcoal mb-4">
                      {muscleData.name}
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      {muscleData.description}
                    </p>
                  </div>

                  {/* Anatomy Info */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                      <Info className="w-5 h-5 text-mint-green" />
                      <span>Anatomía</span>
                    </h3>
                    <div className="p-4 bg-light-gray rounded-xl">
                      <p className="text-gray-700 leading-relaxed">
                        {muscleData.anatomy}
                      </p>
                    </div>
                  </div>

                  {/* Functions */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                      <Target className="w-5 h-5 text-orange" />
                      <span>Funciones Principales</span>
                    </h3>
                    <div className="space-y-3">
                      {muscleData.functions.map((func, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-center space-x-3 p-3 bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-xl"
                        >
                          <div className="w-6 h-6 bg-mint-green rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-sm font-bold">{index + 1}</span>
                          </div>
                          <span className="text-gray-700">{func}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                      <Dumbbell className="w-5 h-5 text-dark-green" />
                      <span>Consejos de Entrenamiento</span>
                    </h3>
                    <div className="space-y-3">
                      {muscleData.tips.map((tip, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-start space-x-3 p-3 bg-gradient-to-r from-orange/10 to-mint-green/10 rounded-xl"
                        >
                          <div className="w-6 h-6 bg-orange rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-sm font-bold">💡</span>
                          </div>
                          <span className="text-gray-700">{tip}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Related Exercises */}
                  <div>
                    <h3 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                      <Dumbbell className="w-5 h-5 text-mint-green" />
                      <span>Ejercicios Relacionados</span>
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      {relatedExercises.slice(0, 4).map((exercise, index) => (
                        <motion.div
                          key={exercise.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="p-3 bg-light-gray rounded-xl hover:bg-mint-green/10 transition-colors duration-300 cursor-pointer"
                          onClick={() => onSectionChange('exercises')}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-charcoal">{exercise.name}</h4>
                              <p className="text-sm text-gray-600">{exercise.equipment}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    {relatedExercises.length > 4 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSectionChange('exercises')}
                        className="w-full mt-4 btn-outline"
                      >
                        Ver todos los ejercicios ({relatedExercises.length})
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="card p-8 text-center"
              >
                <Heart className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-600 mb-4">
                  Selecciona un grupo muscular
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  Haz clic en cualquier grupo muscular de la izquierda para obtener información detallada sobre su anatomía, funciones y ejercicios recomendados.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-charcoal mb-4">
              ¿Listo para entrenar?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Ahora que conoces mejor tu anatomía, es hora de poner en práctica tus conocimientos con nuestras rutinas profesionales
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSectionChange('routines')}
                className="btn-primary"
              >
                Ver Rutinas
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSectionChange('exercises')}
                className="btn-secondary"
              >
                Explorar Ejercicios
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Muscles
