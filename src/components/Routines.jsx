import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Users, Target, Dumbbell, Play, Star, Filter, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getPersonalizedRoutines, getRecommendedRoutines } from '../data/personalizedRoutines'
import RoutineModal from './RoutineModal'
import RoutineTimer from './RoutineTimer'
import RoutineCompletion from './RoutineCompletion'
import BodyTypeGuide from './BodyTypeGuide'

const Routines = ({ onSectionChange }) => {
  const { userProfile } = useAuth()
  const [selectedGoal, setSelectedGoal] = useState('all')
  const [selectedRoutine, setSelectedRoutine] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [showTimer, setShowTimer] = useState(false)
  const [showCompletion, setShowCompletion] = useState(false)
  const [showBodyTypeGuide, setShowBodyTypeGuide] = useState(false)

  // Obtener rutinas personalizadas basadas en el perfil del usuario
  const personalizedRoutines = userProfile ? getRecommendedRoutines(userProfile) : []
  const filteredRoutines = userProfile 
    ? (selectedGoal === 'all' ? personalizedRoutines : personalizedRoutines.filter(r => r.goal === selectedGoal))
    : []

  const goals = [
    { id: 'all', name: 'Todas', icon: Target },
    { id: 'strength', name: 'Fuerza', icon: Dumbbell },
    { id: 'muscle', name: 'Hipertrofia', icon: Users },
    { id: 'endurance', name: 'Resistencia', icon: Clock },
    { id: 'fat-loss', name: 'Tonificación', icon: Target }
  ]

  const handleRoutineClick = (routine) => {
    setSelectedRoutine(routine)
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
            <span className="text-gradient">Rutinas de</span>
            <br />
            <span className="text-orange">Entrenamiento</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre rutinas profesionales diseñadas por expertos para alcanzar tus objetivos específicos
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {goals.map((goal) => {
            const Icon = goal.icon
            return (
              <motion.button
                key={goal.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedGoal(goal.id)}
                className={`
                  flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300
                  ${selectedGoal === goal.id
                    ? 'bg-gradient-to-r from-mint-green to-dark-green text-white shadow-medium'
                    : 'bg-white text-gray-600 hover:text-mint-green hover:bg-light-gray border-2 border-gray-200'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{goal.name}</span>
              </motion.button>
            )
          })}
        </motion.div>

        {/* Routines Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredRoutines.map((routine) => (
              <motion.div
                key={routine.id}
                variants={itemVariants}
                layout
                whileHover={{ y: -10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRoutineClick(routine)}
                className="card p-6 cursor-pointer group"
              >
                {/* Routine Image */}
                <div className="relative mb-6">
                  <div className="w-full h-48 bg-gradient-to-br from-mint-green to-dark-green rounded-xl flex items-center justify-center">
                    <Dumbbell className="w-16 h-16 text-white opacity-80" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-dark-green">
                    {routine.level}
                  </div>
                </div>

                {/* Routine Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-mint-green transition-colors duration-300">
                      {routine.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {routine.description}
                    </p>
                  </div>

                  {/* Meta Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-mint-green" />
                      <span>{routine.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Users className="w-4 h-4 text-mint-green" />
                      <span>{routine.frequency}</span>
                    </div>
                  </div>

                  {/* Equipment */}
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Dumbbell className="w-4 h-4 text-mint-green" />
                    <span>{routine.equipment}</span>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full btn-primary flex items-center justify-center space-x-2 mt-6"
                  >
                    <Play className="w-4 h-4" />
                    <span>Ver Rutina</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredRoutines.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No se encontraron rutinas
            </h3>
            <p className="text-gray-500">
              Intenta con otro filtro o explora todas las rutinas disponibles
            </p>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center space-y-8"
        >
          <div className="bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-charcoal mb-4">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Explora nuestra sección de ejercicios para crear tu propia rutina personalizada
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSectionChange('exercises')}
                className="btn-secondary"
              >
                Ver Ejercicios
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowBodyTypeGuide(true)}
                className="btn-outline"
              >
                Guía de Tipos de Cuerpo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Routine Modal */}
      {showModal && selectedRoutine && (
        <RoutineModal
          routine={selectedRoutine}
          onClose={() => setShowModal(false)}
          onStartRoutine={() => {
            setShowModal(false)
            setShowTimer(true)
          }}
        />
      )}

      {/* Routine Timer */}
      {showTimer && selectedRoutine && (
        <RoutineTimer
          routine={selectedRoutine}
          onClose={() => setShowTimer(false)}
          onComplete={() => {
            setShowTimer(false)
            setShowCompletion(true)
          }}
        />
      )}

      {/* Routine Completion */}
      {showCompletion && selectedRoutine && (
        <RoutineCompletion
          routine={selectedRoutine}
          onClose={() => setShowCompletion(false)}
          onRestart={() => {
            setShowCompletion(false)
            setShowTimer(true)
          }}
          onGoHome={() => {
            setShowCompletion(false)
            onSectionChange('home')
          }}
        />
      )}

      {/* Body Type Guide */}
      {showBodyTypeGuide && (
        <BodyTypeGuide
          onClose={() => setShowBodyTypeGuide(false)}
          onSelectBodyType={(bodyType) => {
            console.log('Body type selected:', bodyType)
            // Aquí podrías implementar lógica para filtrar rutinas por tipo de cuerpo
          }}
        />
      )}
    </div>
  )
}

export default Routines
