import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Dumbbell, Filter, Play, Star, Clock, Target } from 'lucide-react'
import { exercises, getExercisesByMuscle } from '../data/exercises'
import ExerciseModal from './ExerciseModal'

const Exercises = ({ onSectionChange }) => {
  const [selectedMuscle, setSelectedMuscle] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const muscleGroups = [
    { id: 'all', name: 'Todos', icon: Dumbbell },
    { id: 'chest', name: 'Pecho', icon: Dumbbell },
    { id: 'back', name: 'Espalda', icon: Dumbbell },
    { id: 'legs', name: 'Piernas', icon: Dumbbell },
    { id: 'arms', name: 'Brazos', icon: Dumbbell },
    { id: 'shoulders', name: 'Hombros', icon: Dumbbell },
    { id: 'core', name: 'Core', icon: Dumbbell }
  ]

  const filteredExercises = getExercisesByMuscle(selectedMuscle).filter(exercise =>
    exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exercise.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleExerciseClick = (exercise) => {
    setSelectedExercise(exercise)
    setShowModal(true)
  }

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
            <span className="text-gradient">Ejercicios</span>
            <br />
            <span className="text-orange">Detallados</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explora nuestra biblioteca completa de ejercicios con instrucciones detalladas y consejos profesionales
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar ejercicios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-primary pl-12 text-lg"
            />
          </div>

          {/* Muscle Group Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {muscleGroups.map((muscle) => {
              const Icon = muscle.icon
              return (
                <motion.button
                  key={muscle.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedMuscle(muscle.id)}
                  className={`
                    flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300
                    ${selectedMuscle === muscle.id
                      ? 'bg-gradient-to-r from-mint-green to-dark-green text-white shadow-medium'
                      : 'bg-white text-gray-600 hover:text-mint-green hover:bg-light-gray border-2 border-gray-200'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{muscle.name}</span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Exercises Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredExercises.map((exercise) => (
              <motion.div
                key={exercise.id}
                variants={itemVariants}
                layout
                whileHover={{ y: -10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleExerciseClick(exercise)}
                className="card p-6 cursor-pointer group"
              >
                {/* Exercise Image */}
                <div className="relative mb-6">
                  <div className="w-full h-48 bg-gradient-to-br from-mint-green to-dark-green rounded-xl flex items-center justify-center">
                    <Dumbbell className="w-16 h-16 text-white opacity-80" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-dark-green">
                    {exercise.difficulty}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-orange/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-white">
                    {exercise.muscle}
                  </div>
                </div>

                {/* Exercise Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-mint-green transition-colors duration-300">
                      {exercise.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed line-clamp-3">
                      {exercise.description}
                    </p>
                  </div>

                  {/* Meta Info */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Dumbbell className="w-4 h-4 text-mint-green" />
                      <span>{exercise.equipment}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Target className="w-4 h-4 text-mint-green" />
                      <span>Músculos: {exercise.muscle}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full btn-primary flex items-center justify-center space-x-2 mt-6"
                  >
                    <Play className="w-4 h-4" />
                    <span>Ver Detalles</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredExercises.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No se encontraron ejercicios
            </h3>
            <p className="text-gray-500">
              Intenta con otros términos de búsqueda o explora diferentes grupos musculares
            </p>
          </motion.div>
        )}

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: exercises.length, label: 'Ejercicios', icon: Dumbbell },
                { number: muscleGroups.length - 1, label: 'Grupos Musculares', icon: Target },
                { number: '50+', label: 'Equipos', icon: Dumbbell },
                { number: '3', label: 'Niveles', icon: Star }
              ].map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="group"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-mint-green to-dark-green rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-all duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gradient mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Exercise Modal */}
      {showModal && selectedExercise && (
        <ExerciseModal
          exercise={selectedExercise}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}

export default Exercises
