import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Apple, Clock, Target, Users, Star, CheckCircle, Coffee, Sun, Moon, Calculator, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { nutritionPlans, getNutritionPlan } from '../data/nutrition'
import NutritionForm from './NutritionForm'

const Nutrition = ({ onSectionChange }) => {
  const { userProfile } = useAuth()
  const [selectedPlan, setSelectedPlan] = useState('muscle-gain')
  const [showForm, setShowForm] = useState(false)
  const [customPlan, setCustomPlan] = useState(null)

  const plans = [
    { id: 'muscle-gain', name: 'Ganancia Muscular', icon: Target },
    { id: 'fat-loss', name: 'Pérdida de Grasa', icon: Users },
    { id: 'strength', name: 'Fuerza', icon: Star },
    { id: 'endurance', name: 'Resistencia', icon: Clock }
  ]

  // Usar el plan personalizado del usuario si existe, sino usar el plan seleccionado
  const currentPlan = customPlan || getNutritionPlan(selectedPlan)
  
  // Determinar el plan recomendado basado en el perfil del usuario
  const getRecommendedPlan = () => {
    if (!userProfile) return 'muscle-gain'
    
    switch (userProfile.goal) {
      case 'gain_muscle':
        return 'muscle-gain'
      case 'lose_weight':
        return 'fat-loss'
      case 'maintain':
        return 'strength'
      case 'tone':
        return 'fat-loss'
      default:
        return 'muscle-gain'
    }
  }

  // Establecer el plan recomendado al cargar
  React.useEffect(() => {
    if (userProfile && !customPlan) {
      setSelectedPlan(getRecommendedPlan())
    }
  }, [userProfile])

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

  const getMealIcon = (mealName) => {
    if (mealName.includes('Desayuno')) return Sun
    if (mealName.includes('Cena') || mealName.includes('Dormir')) return Moon
    return Coffee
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
            <span className="text-gradient">Nutrición</span>
            <br />
            <span className="text-orange">Personalizada</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Planes nutricionales adaptados específicamente a tu perfil y objetivos
          </p>
          
          {userProfile && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-2xl p-6 max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Target className="w-5 h-5 text-mint-green" />
                    <span className="font-semibold text-charcoal">Objetivo</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {userProfile.goal === 'gain_muscle' ? 'Ganancia de Masa Muscular' :
                     userProfile.goal === 'lose_weight' ? 'Pérdida de Peso' :
                     userProfile.goal === 'maintain' ? 'Mantenimiento' :
                     userProfile.goal === 'tone' ? 'Tonificación' : 'Tu Objetivo'}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <User className="w-5 h-5 text-orange" />
                    <span className="font-semibold text-charcoal">Tipo de Cuerpo</span>
                  </div>
                  <p className="text-sm text-gray-600 capitalize">
                    {userProfile.bodyType}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Calculator className="w-5 h-5 text-blue-500" />
                    <span className="font-semibold text-charcoal">Calorías Diarias</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {userProfile.targetCalories ? `${userProfile.targetCalories} kcal` : 'Calculando...'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Plan Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <motion.button
                key={plan.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`
                  flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300
                  ${selectedPlan === plan.id
                    ? 'bg-gradient-to-r from-mint-green to-dark-green text-white shadow-medium'
                    : 'bg-white text-gray-600 hover:text-mint-green hover:bg-light-gray border-2 border-gray-200'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{plan.name}</span>
              </motion.button>
            )
          })}
        </motion.div>

        {/* Custom Plan Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-orange to-orange-dark text-white px-8 py-4 rounded-xl font-semibold shadow-medium flex items-center space-x-2 mx-auto"
          >
            <Calculator className="w-5 h-5" />
            <span>Crear Plan Personalizado</span>
          </motion.button>
          <p className="text-gray-600 mt-2">
            Obtén recomendaciones específicas para tu perfil
          </p>
        </motion.div>

        {/* Plan Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPlan}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Plan Header */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="card p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-charcoal mb-4">
                  {currentPlan.name}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
                  {currentPlan.description}
                </p>
              </div>

              {/* Macros */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-r from-mint-green/10 to-dark-green/10 rounded-xl">
                  <div className="w-16 h-16 bg-mint-green rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-2">Calorías</h3>
                  <p className="text-mint-green font-semibold text-lg">{currentPlan.calories}</p>
                </div>

                <div className="text-center p-6 bg-gradient-to-r from-orange/10 to-orange-dark/10 rounded-xl">
                  <div className="w-16 h-16 bg-orange rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Apple className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-2">Proteína</h3>
                  <p className="text-orange font-semibold text-lg">{currentPlan.protein}</p>
                </div>

                <div className="text-center p-6 bg-gradient-to-r from-dark-green/10 to-mint-green/10 rounded-xl">
                  <div className="w-16 h-16 bg-dark-green rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-2">Carbohidratos</h3>
                  <p className="text-dark-green font-semibold text-lg">{currentPlan.carbs}</p>
                </div>
              </div>
            </motion.div>

            {/* Meal Plan */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="card p-8"
            >
              <h3 className="text-2xl font-bold text-charcoal mb-8 flex items-center space-x-2">
                <Clock className="w-6 h-6 text-mint-green" />
                <span>Plan de Comidas</span>
              </h3>

              <div className="space-y-6">
                {currentPlan.meals.map((meal, index) => {
                  const MealIcon = getMealIcon(meal.name)
                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="p-6 bg-light-gray rounded-xl hover:bg-mint-green/10 transition-colors duration-300"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-mint-green to-dark-green rounded-xl flex items-center justify-center flex-shrink-0">
                          <MealIcon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-xl font-bold text-charcoal">{meal.name}</h4>
                            <div className="text-right">
                              <p className="text-sm text-gray-600">{meal.time}</p>
                              <p className="text-mint-green font-semibold">{meal.calories}</p>
                            </div>
                          </div>
                          <ul className="space-y-2">
                            {meal.foods.map((food, foodIndex) => (
                              <motion.li
                                key={foodIndex}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: foodIndex * 0.1 }}
                                className="flex items-center space-x-3"
                              >
                                <CheckCircle className="w-4 h-4 text-mint-green flex-shrink-0" />
                                <span className="text-gray-700">{food}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Tips */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="card p-8"
            >
              <h3 className="text-2xl font-bold text-charcoal mb-8 flex items-center space-x-2">
                <Star className="w-6 h-6 text-orange" />
                <span>Consejos Nutricionales</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentPlan.tips.map((tip, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-start space-x-3 p-4 bg-gradient-to-r from-orange/10 to-mint-green/10 rounded-xl"
                  >
                    <div className="w-6 h-6 bg-orange rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">💡</span>
                    </div>
                    <span className="text-gray-700">{tip}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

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
              ¿Listo para cambiar tu alimentación?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Combina estos planes nutricionales con nuestras rutinas de entrenamiento para maximizar tus resultados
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
                onClick={() => onSectionChange('muscles')}
                className="btn-secondary"
              >
                Conocer Anatomía
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Nutrition Form Modal */}
      {showForm && (
        <NutritionForm
          onClose={() => setShowForm(false)}
          onSubmit={(plan) => {
            setCustomPlan(plan)
            setShowForm(false)
          }}
        />
      )}
    </div>
  )
}

export default Nutrition
