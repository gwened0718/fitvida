import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Target, Calendar, Trophy, TrendingUp, Clock, Dumbbell, Apple, Heart } from 'lucide-react'

const Dashboard = ({ user, isLoggedIn }) => {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalTime: 0,
    currentStreak: 0,
    weeklyGoal: 5,
    completedThisWeek: 0,
    favoriteRoutine: 'Rutina de Fuerza',
    lastWorkout: 'Hace 2 días',
    nextWorkout: 'Mañana'
  })

  const [weeklyData] = useState([
    { day: 'Lun', workouts: 1 },
    { day: 'Mar', workouts: 0 },
    { day: 'Mié', workouts: 1 },
    { day: 'Jue', workouts: 1 },
    { day: 'Vie', workouts: 0 },
    { day: 'Sáb', workouts: 1 },
    { day: 'Dom', workouts: 0 }
  ])

  const [recentActivities] = useState([
    { type: 'workout', name: 'Rutina de Fuerza', time: '45 min', date: 'Hace 2 días' },
    { type: 'nutrition', name: 'Plan Ganancia Muscular', time: 'Comida registrada', date: 'Hoy' },
    { type: 'exercise', name: 'Press de Banca', time: '3x8', date: 'Hace 2 días' }
  ])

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

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-light-gray to-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <BarChart3 className="w-24 h-24 text-gray-400 mx-auto mb-8" />
            <h1 className="text-4xl font-bold text-charcoal mb-4">
              Dashboard Personal
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Inicia sesión para acceder a tu dashboard personal y hacer seguimiento de tu progreso
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Iniciar Sesión
            </motion.button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-light-gray to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">¡Hola,</span>
            <br />
            <span className="text-orange">{user?.name || 'Usuario'}!</span>
          </h1>
          <p className="text-xl text-gray-600">
            Aquí tienes un resumen de tu progreso y actividad reciente
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <motion.div variants={itemVariants} className="card p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-mint-green to-dark-green rounded-xl flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Entrenamientos</p>
                <p className="text-2xl font-bold text-charcoal">{stats.totalWorkouts}</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange to-orange-dark rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tiempo Total</p>
                <p className="text-2xl font-bold text-charcoal">{stats.totalTime}h</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-dark-green to-mint-green rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Racha Actual</p>
                <p className="text-2xl font-bold text-charcoal">{stats.currentStreak} días</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-mint-green to-orange rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Meta Semanal</p>
                <p className="text-2xl font-bold text-charcoal">{stats.completedThisWeek}/{stats.weeklyGoal}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Weekly Progress Chart */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="card p-8"
          >
            <h3 className="text-2xl font-bold text-charcoal mb-6 flex items-center space-x-2">
              <BarChart3 className="w-6 h-6 text-mint-green" />
              <span>Progreso Semanal</span>
            </h3>
            
            <div className="space-y-4">
              {weeklyData.map((day, index) => (
                <motion.div
                  key={day.day}
                  variants={itemVariants}
                  className="flex items-center space-x-4"
                >
                  <div className="w-12 text-sm font-medium text-gray-600">
                    {day.day}
                  </div>
                  <div className="flex-1 bg-light-gray rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(day.workouts / 2) * 100}%` }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-mint-green to-dark-green rounded-full"
                    />
                  </div>
                  <div className="w-8 text-sm font-semibold text-charcoal text-right">
                    {day.workouts}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activities */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="card p-8"
          >
            <h3 className="text-2xl font-bold text-charcoal mb-6 flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-orange" />
              <span>Actividad Reciente</span>
            </h3>
            
            <div className="space-y-4">
              {recentActivities.map((activity, index) => {
                const getIcon = () => {
                  switch (activity.type) {
                    case 'workout': return Dumbbell
                    case 'nutrition': return Apple
                    case 'exercise': return Heart
                    default: return Target
                  }
                }
                const Icon = getIcon()
                
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center space-x-4 p-4 bg-light-gray rounded-xl hover:bg-mint-green/10 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-mint-green to-dark-green rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-charcoal">{activity.name}</h4>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{activity.date}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-12"
        >
          <h3 className="text-2xl font-bold text-charcoal mb-6 text-center">
            Acciones Rápidas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="card p-6 text-center hover:shadow-medium transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-mint-green to-dark-green rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-charcoal mb-2">Empezar Entrenamiento</h4>
              <p className="text-gray-600 mb-4">Continúa con tu rutina favorita</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary w-full"
              >
                Empezar
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="card p-6 text-center hover:shadow-medium transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-orange to-orange-dark rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Apple className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-charcoal mb-2">Registrar Comida</h4>
              <p className="text-gray-600 mb-4">Lleva el control de tu nutrición</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary w-full"
              >
                Registrar
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="card p-6 text-center hover:shadow-medium transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-dark-green to-mint-green rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-charcoal mb-2">Ver Progreso</h4>
              <p className="text-gray-600 mb-4">Analiza tu evolución</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline w-full"
              >
                Ver Detalles
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
