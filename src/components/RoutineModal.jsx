import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, Users, Dumbbell, Target, Play, Star, CheckCircle } from 'lucide-react'

const RoutineModal = ({ routine, onClose, onStartRoutine }) => {
  if (!routine) return null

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
                  {routine.name}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {routine.description}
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

            {/* Routine Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-mint-green rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duración</p>
                  <p className="font-semibold text-charcoal">{routine.duration}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Frecuencia</p>
                  <p className="font-semibold text-charcoal">{routine.frequency}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-dark-green rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Nivel</p>
                  <p className="font-semibold text-charcoal">{routine.level}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-light-gray rounded-xl">
                <div className="w-10 h-10 bg-mint-green rounded-lg flex items-center justify-center">
                  <Dumbbell className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Equipo</p>
                  <p className="font-semibold text-charcoal text-sm">{routine.equipment}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Exercises */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-charcoal mb-6 flex items-center space-x-2">
                <Dumbbell className="w-6 h-6 text-mint-green" />
                <span>Ejercicios</span>
              </h3>
              <div className="space-y-4">
                {routine.exercises.map((exercise, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-light-gray rounded-xl hover:bg-mint-green/10 transition-colors duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-mint-green rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-charcoal">{exercise.name}</h4>
                        <p className="text-sm text-gray-600">{exercise.sets}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Descanso</p>
                      <p className="font-semibold text-charcoal">{exercise.rest}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-charcoal mb-6 flex items-center space-x-2">
                <Star className="w-6 h-6 text-orange" />
                <span>Beneficios</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {routine.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-xl"
                  >
                    <CheckCircle className="w-5 h-5 text-mint-green flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onStartRoutine}
                className="btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-3"
              >
                <Play className="w-5 h-5" />
                <span>Empezar Rutina</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="btn-outline text-lg px-8 py-4"
              >
                Cerrar
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default RoutineModal
