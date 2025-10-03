import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Calculator, 
  Target, 
  Apple, 
  Users, 
  Ruler, 
  Scale,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle,
  Lightbulb
} from 'lucide-react'

const NutritionForm = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    bodyType: '',
    gender: '',
    goal: '',
    activityLevel: '',
    age: ''
  })
  const [currentStep, setCurrentStep] = useState(1)
  const [results, setResults] = useState(null)

  const bodyTypes = [
    { id: 'ectomorph', name: 'Ectomorfo', description: 'Delgado, metabolismo rápido' },
    { id: 'mesomorph', name: 'Mesomorfo', description: 'Musculoso, estructura atlética' },
    { id: 'endomorph', name: 'Endomorfo', description: 'Más grasa corporal, estructura robusta' }
  ]

  const goals = [
    { id: 'deficit', name: 'Déficit Calórico', description: 'Perder peso y grasa', icon: TrendingDown },
    { id: 'maintenance', name: 'Mantenimiento', description: 'Mantener peso actual', icon: Minus },
    { id: 'surplus', name: 'Superávit Calórico', description: 'Ganar músculo y peso', icon: TrendingUp }
  ]

  const activityLevels = [
    { id: 'sedentary', name: 'Sedentario', multiplier: 1.2 },
    { id: 'light', name: 'Ligero', multiplier: 1.375 },
    { id: 'moderate', name: 'Moderado', multiplier: 1.55 },
    { id: 'active', name: 'Activo', multiplier: 1.725 },
    { id: 'very-active', name: 'Muy Activo', multiplier: 1.9 }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const calculateNutrition = () => {
    const weight = parseFloat(formData.weight)
    const height = parseFloat(formData.height)
    const age = parseFloat(formData.age)
    const activityMultiplier = activityLevels.find(level => level.id === formData.activityLevel)?.multiplier || 1.55

    // Cálculo del metabolismo basal (Harris-Benedict)
    let bmr
    if (formData.gender === 'male') {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    } else {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
    }

    const tdee = bmr * activityMultiplier

    // Ajustar según objetivo
    let targetCalories
    let proteinRatio, carbRatio, fatRatio

    switch (formData.goal) {
      case 'deficit':
        targetCalories = tdee * 0.8 // 20% déficit
        proteinRatio = 0.3
        carbRatio = 0.4
        fatRatio = 0.3
        break
      case 'surplus':
        targetCalories = tdee * 1.15 // 15% superávit
        proteinRatio = 0.25
        carbRatio = 0.45
        fatRatio = 0.3
        break
      default: // maintenance
        targetCalories = tdee
        proteinRatio = 0.25
        carbRatio = 0.45
        fatRatio = 0.3
    }

    const protein = Math.round((targetCalories * proteinRatio) / 4)
    const carbs = Math.round((targetCalories * carbRatio) / 4)
    const fats = Math.round((targetCalories * fatRatio) / 9)

    const recommendations = {
      calories: Math.round(targetCalories),
      protein,
      carbs,
      fats,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      goal: formData.goal,
      bodyType: formData.bodyType
    }

    setResults(recommendations)
    setCurrentStep(3)
  }

  const nextStep = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1)
    } else {
      calculateNutrition()
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.weight && formData.height && formData.age && formData.gender
      case 2:
        return formData.bodyType && formData.goal && formData.activityLevel
      default:
        return false
    }
  }

  const getMealPlan = (goal, calories) => {
    const mealPlans = {
      deficit: {
        breakfast: { calories: Math.round(calories * 0.25), foods: ['Avena con frutas', 'Huevos revueltos', 'Té verde'] },
        lunch: { calories: Math.round(calories * 0.35), foods: ['Pollo a la plancha', 'Ensalada verde', 'Quinoa'] },
        snack: { calories: Math.round(calories * 0.15), foods: ['Yogur griego', 'Frutos secos'] },
        dinner: { calories: Math.round(calories * 0.25), foods: ['Salmón', 'Vegetales al vapor', 'Batata'] }
      },
      surplus: {
        breakfast: { calories: Math.round(calories * 0.3), foods: ['Avena con proteína', 'Huevos', 'Pan integral'] },
        lunch: { calories: Math.round(calories * 0.35), foods: ['Carne magra', 'Arroz integral', 'Vegetales'] },
        snack: { calories: Math.round(calories * 0.2), foods: ['Batido de proteína', 'Frutos secos', 'Plátano'] },
        dinner: { calories: Math.round(calories * 0.15), foods: ['Pescado', 'Pasta integral', 'Ensalada'] }
      },
      maintenance: {
        breakfast: { calories: Math.round(calories * 0.25), foods: ['Avena', 'Huevos', 'Frutas'] },
        lunch: { calories: Math.round(calories * 0.35), foods: ['Pollo', 'Arroz', 'Vegetales'] },
        snack: { calories: Math.round(calories * 0.15), foods: ['Yogur', 'Frutos secos'] },
        dinner: { calories: Math.round(calories * 0.25), foods: ['Pescado', 'Quinoa', 'Ensalada'] }
      }
    }
    return mealPlans[goal] || mealPlans.maintenance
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
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-strong"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-6 border-b border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-2 flex items-center space-x-2">
                  <Calculator className="w-8 h-8 text-mint-green" />
                  <span>Calculadora Nutricional</span>
                </h2>
                <p className="text-gray-600">Obtén recomendaciones personalizadas según tu perfil</p>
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

            {/* Progress Steps */}
            <div className="flex items-center justify-center space-x-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step <= currentStep 
                      ? 'bg-mint-green text-white' 
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {step < currentStep ? '✓' : step}
                  </div>
                  {step < 3 && (
                    <div className={`w-12 h-1 mx-2 ${
                      step < currentStep ? 'bg-mint-green' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-charcoal mb-6">Información Básica</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Peso (kg)
                      </label>
                      <div className="relative">
                        <Scale className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="number"
                          value={formData.weight}
                          onChange={(e) => handleInputChange('weight', e.target.value)}
                          className="input-primary pl-12"
                          placeholder="70"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Altura (cm)
                      </label>
                      <div className="relative">
                        <Ruler className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="number"
                          value={formData.height}
                          onChange={(e) => handleInputChange('height', e.target.value)}
                          className="input-primary pl-12"
                          placeholder="175"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Edad (años)
                      </label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', e.target.value)}
                        className="input-primary"
                        placeholder="25"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Género
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'male', name: 'Hombre', icon: Users },
                          { id: 'female', name: 'Mujer', icon: Users }
                        ].map((gender) => {
                          const Icon = gender.icon
                          return (
                            <motion.button
                              key={gender.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleInputChange('gender', gender.id)}
                              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                                formData.gender === gender.id
                                  ? 'border-mint-green bg-mint-green/10 text-mint-green'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <Icon className="w-6 h-6 mx-auto mb-2" />
                              <span className="font-semibold">{gender.name}</span>
                            </motion.button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Goals and Activity */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-charcoal mb-6">Objetivos y Actividad</h3>
                  
                  {/* Body Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-4">
                      Tipo de Cuerpo
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {bodyTypes.map((type) => (
                        <motion.button
                          key={type.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleInputChange('bodyType', type.id)}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                            formData.bodyType === type.id
                              ? 'border-mint-green bg-mint-green/10'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <h4 className="font-semibold text-charcoal mb-2">{type.name}</h4>
                          <p className="text-sm text-gray-600">{type.description}</p>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Goals */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-4">
                      Objetivo Principal
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {goals.map((goal) => {
                        const Icon = goal.icon
                        return (
                          <motion.button
                            key={goal.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleInputChange('goal', goal.id)}
                            className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                              formData.goal === goal.id
                                ? 'border-orange bg-orange/10'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <Icon className={`w-8 h-8 mb-3 ${
                              formData.goal === goal.id ? 'text-orange' : 'text-gray-400'
                            }`} />
                            <h4 className="font-semibold text-charcoal mb-2">{goal.name}</h4>
                            <p className="text-sm text-gray-600">{goal.description}</p>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Activity Level */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-4">
                      Nivel de Actividad
                    </label>
                    <div className="space-y-3">
                      {activityLevels.map((level) => (
                        <motion.button
                          key={level.id}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => handleInputChange('activityLevel', level.id)}
                          className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                            formData.activityLevel === level.id
                              ? 'border-mint-green bg-mint-green/10'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-charcoal">{level.name}</span>
                            <span className="text-sm text-gray-600">Factor: {level.multiplier}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Results */}
              {currentStep === 3 && results && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-charcoal mb-6">Recomendaciones Personalizadas</h3>
                  
                  {/* Macros */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="text-center p-6 bg-gradient-to-r from-mint-green/10 to-dark-green/10 rounded-xl">
                      <Target className="w-8 h-8 text-mint-green mx-auto mb-3" />
                      <h4 className="text-xl font-bold text-charcoal mb-2">Calorías</h4>
                      <p className="text-2xl font-bold text-mint-green">{results.calories}</p>
                      <p className="text-sm text-gray-600">kcal/día</p>
                    </div>

                    <div className="text-center p-6 bg-gradient-to-r from-orange/10 to-orange-dark/10 rounded-xl">
                      <Apple className="w-8 h-8 text-orange mx-auto mb-3" />
                      <h4 className="text-xl font-bold text-charcoal mb-2">Proteína</h4>
                      <p className="text-2xl font-bold text-orange">{results.protein}g</p>
                      <p className="text-sm text-gray-600">por día</p>
                    </div>

                    <div className="text-center p-6 bg-gradient-to-r from-dark-green/10 to-mint-green/10 rounded-xl">
                      <Target className="w-8 h-8 text-dark-green mx-auto mb-3" />
                      <h4 className="text-xl font-bold text-charcoal mb-2">Carbohidratos</h4>
                      <p className="text-2xl font-bold text-dark-green">{results.carbs}g</p>
                      <p className="text-sm text-gray-600">por día</p>
                    </div>

                    <div className="text-center p-6 bg-gradient-to-r from-gray-400/10 to-gray-600/10 rounded-xl">
                      <Target className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                      <h4 className="text-xl font-bold text-charcoal mb-2">Grasas</h4>
                      <p className="text-2xl font-bold text-gray-600">{results.fats}g</p>
                      <p className="text-sm text-gray-600">por día</p>
                    </div>
                  </div>

                  {/* Meal Plan */}
                  <div className="bg-light-gray rounded-xl p-6">
                    <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                      <Apple className="w-6 h-6 text-mint-green" />
                      <span>Plan de Comidas Sugerido</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(getMealPlan(results.goal, results.calories)).map(([meal, data]) => (
                        <div key={meal} className="bg-white rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-semibold text-charcoal capitalize">{meal}</h5>
                            <span className="text-sm text-mint-green font-semibold">{data.calories} kcal</span>
                          </div>
                          <ul className="space-y-1">
                            {data.foods.map((food, index) => (
                              <li key={index} className="text-sm text-gray-600 flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-mint-green" />
                                <span>{food}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="bg-gradient-to-r from-orange/10 to-mint-green/10 rounded-xl p-6">
                    <h4 className="text-xl font-bold text-charcoal mb-4 flex items-center space-x-2">
                      <Lightbulb className="w-6 h-6 text-orange" />
                      <span>Consejos Personalizados</span>
                    </h4>
                    <div className="space-y-3">
                      <p className="text-gray-700">
                        • Bebe al menos 2.5-3 litros de agua al día
                      </p>
                      <p className="text-gray-700">
                        • Distribuye las comidas en 4-6 tomas diarias
                      </p>
                      <p className="text-gray-700">
                        • Consume proteína en cada comida principal
                      </p>
                      <p className="text-gray-700">
                        • Ajusta las cantidades según tu progreso semanal
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </motion.button>

              {currentStep < 3 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextStep}
                  disabled={!isStepValid()}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    onSubmit && onSubmit(results)
                    onClose()
                  }}
                  className="btn-primary"
                >
                  Guardar Plan
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default NutritionForm
