import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, User, Weight, Ruler, Target, Activity, Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const ProfileSetup = ({ onComplete }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    gender: '',
    bodyType: '',
    activityLevel: '',
    goal: '',
    age: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const { updateProfile } = useAuth()

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      handleSubmit()
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    
    try {
      // Calcular IMC
      const weight = parseFloat(formData.weight)
      const height = parseFloat(formData.height) / 100
      const bmi = weight / (height * height)

      // Calcular BMR (Harris-Benedict)
      let bmr
      if (formData.gender === 'male') {
        bmr = 88.362 + (13.397 * weight) + (4.799 * formData.height) - (5.677 * formData.age)
      } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * formData.height) - (4.330 * formData.age)
      }

      // Ajustar por nivel de actividad
      const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9
      }

      const tdee = bmr * activityMultipliers[formData.activityLevel]

      // Ajustar por objetivo
      let targetCalories
      switch (formData.goal) {
        case 'lose_weight':
          targetCalories = tdee - 500 // Déficit de 500 calorías
          break
        case 'gain_muscle':
          targetCalories = tdee + 300 // Superávit de 300 calorías
          break
        case 'maintain':
        default:
          targetCalories = tdee
          break
      }

      const profileData = {
        ...formData,
        bmi: Math.round(bmi * 10) / 10,
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        targetCalories: Math.round(targetCalories),
        completedAt: new Date().toISOString()
      }

      const result = await updateProfile(profileData)
      if (result.success) {
        onComplete()
      }
    } catch (error) {
      console.error('Error al crear perfil:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-mint-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8 text-mint-green" />
        </div>
        <h3 className="text-2xl font-bold text-charcoal mb-2">Información Personal</h3>
        <p className="text-gray-600">Necesitamos algunos datos básicos para personalizar tu experiencia</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Weight className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="number"
            name="weight"
            placeholder="Peso (kg)"
            value={formData.weight}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mint-green focus:border-transparent transition-all duration-300"
            required
          />
        </div>

        <div className="relative">
          <Ruler className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="number"
            name="height"
            placeholder="Altura (cm)"
            value={formData.height}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mint-green focus:border-transparent transition-all duration-300"
            required
          />
        </div>

        <div className="relative">
          <input
            type="number"
            name="age"
            placeholder="Edad"
            value={formData.age}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mint-green focus:border-transparent transition-all duration-300"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal mb-2">Género</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleInputChange({ target: { name: 'gender', value: 'male' } })}
              className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                formData.gender === 'male'
                  ? 'border-mint-green bg-mint-green/10 text-mint-green'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              Hombre
            </button>
            <button
              type="button"
              onClick={() => handleInputChange({ target: { name: 'gender', value: 'female' } })}
              className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                formData.gender === 'female'
                  ? 'border-mint-green bg-mint-green/10 text-mint-green'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              Mujer
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="w-8 h-8 text-orange" />
        </div>
        <h3 className="text-2xl font-bold text-charcoal mb-2">Tipo de Cuerpo</h3>
        <p className="text-gray-600">Identifica tu tipo de cuerpo para mejores recomendaciones</p>
      </div>

      <div className="space-y-4">
        {[
          {
            key: 'ectomorph',
            title: 'Ectomorfo',
            description: 'Delgado, extremidades largas, dificultad para ganar masa',
            characteristics: ['Delgado naturalmente', 'Metabolismo rápido', 'Dificultad para ganar peso']
          },
          {
            key: 'mesomorph',
            title: 'Mesomorfo',
            description: 'Musculatura desarrollada naturalmente, gana masa y fuerza fácilmente',
            characteristics: ['Musculatura natural', 'Gana masa fácilmente', 'Metabolismo equilibrado']
          },
          {
            key: 'endomorph',
            title: 'Endomorfo',
            description: 'Tendencia a acumular grasa, metabolismo más lento',
            characteristics: ['Cuerpo más redondeado', 'Gana peso fácilmente', 'Metabolismo lento']
          }
        ].map((type) => (
          <button
            key={type.key}
            type="button"
            onClick={() => handleInputChange({ target: { name: 'bodyType', value: type.key } })}
            className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left ${
              formData.bodyType === type.key
                ? 'border-mint-green bg-mint-green/10'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <h4 className="font-semibold text-charcoal mb-1">{type.title}</h4>
            <p className="text-sm text-gray-600 mb-2">{type.description}</p>
            <div className="flex flex-wrap gap-1">
              {type.characteristics.map((char, index) => (
                <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {char}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  )

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Activity className="w-8 h-8 text-blue-500" />
        </div>
        <h3 className="text-2xl font-bold text-charcoal mb-2">Objetivo y Actividad</h3>
        <p className="text-gray-600">Define tu objetivo y nivel de actividad física</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-charcoal mb-3">Nivel de Actividad</label>
          <div className="space-y-3">
            {[
              { key: 'sedentary', title: 'Sedentario', desc: 'Poco o ningún ejercicio' },
              { key: 'light', title: 'Ligero', desc: 'Ejercicio ligero 1-3 días/semana' },
              { key: 'moderate', title: 'Moderado', desc: 'Ejercicio moderado 3-5 días/semana' },
              { key: 'active', title: 'Activo', desc: 'Ejercicio intenso 6-7 días/semana' },
              { key: 'very_active', title: 'Muy Activo', desc: 'Ejercicio muy intenso, trabajo físico' }
            ].map((level) => (
              <button
                key={level.key}
                type="button"
                onClick={() => handleInputChange({ target: { name: 'activityLevel', value: level.key } })}
                className={`w-full p-3 rounded-xl border-2 transition-all duration-300 text-left ${
                  formData.activityLevel === level.key
                    ? 'border-mint-green bg-mint-green/10'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <span className="font-semibold text-charcoal">{level.title}</span>
                <span className="text-sm text-gray-600 ml-2">- {level.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal mb-3">Objetivo Principal</label>
          <div className="grid grid-cols-1 gap-3">
            {[
              { key: 'lose_weight', title: 'Perder Peso', desc: 'Reducir grasa corporal' },
              { key: 'gain_muscle', title: 'Ganar Masa Muscular', desc: 'Aumentar músculo y fuerza' },
              { key: 'maintain', title: 'Mantenerse', desc: 'Mantener peso y forma actual' },
              { key: 'tone', title: 'Tonificar', desc: 'Definir y tonificar músculos' }
            ].map((goal) => (
              <button
                key={goal.key}
                type="button"
                onClick={() => handleInputChange({ target: { name: 'goal', value: goal.key } })}
                className={`w-full p-3 rounded-xl border-2 transition-all duration-300 text-left ${
                  formData.goal === goal.key
                    ? 'border-orange bg-orange/10'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <span className="font-semibold text-charcoal">{goal.title}</span>
                <span className="text-sm text-gray-600 ml-2">- {goal.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.weight && formData.height && formData.gender && formData.age
      case 2:
        return formData.bodyType
      case 3:
        return formData.activityLevel && formData.goal
      default:
        return false
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-strong"
      >
        <div className="p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-charcoal">Paso {step} de 3</span>
              <span className="text-sm text-gray-600">{Math.round((step / 3) * 100)}% completado</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(step / 3) * 100}%` }}
                className="bg-gradient-to-r from-mint-green to-orange h-2 rounded-full transition-all duration-500"
              />
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBack}
              disabled={step === 1}
              className="px-6 py-3 border border-gray-300 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Atrás
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              disabled={!isStepValid() || isLoading}
              className="px-6 py-3 bg-gradient-to-r from-mint-green to-orange text-white rounded-xl font-semibold shadow-medium hover:shadow-strong transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Creando perfil...</span>
                </div>
              ) : step === 3 ? (
                'Completar Perfil'
              ) : (
                'Siguiente'
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProfileSetup

