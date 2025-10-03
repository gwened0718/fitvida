import React from 'react'
import { motion } from 'framer-motion'
import { 
  Lightbulb, 
  AlertTriangle, 
  CheckCircle, 
  Target,
  Heart,
  Shield,
  Zap
} from 'lucide-react'

const ExerciseTips = ({ exercise }) => {
  const getTipsByExercise = (exerciseName) => {
    const tips = {
      'sentadilla': {
        do: [
          'Mantén la espalda recta durante todo el movimiento',
          'Baja hasta que tus muslos estén paralelos al suelo',
          'Empuja con los talones para subir',
          'Mantén el peso sobre los talones',
          'Mira hacia adelante, no hacia abajo'
        ],
        dont: [
          'No dejes que las rodillas se junten',
          'No arquees la espalda',
          'No levantes los talones del suelo',
          'No vayas más abajo de lo que te permita tu flexibilidad'
        ],
        breathing: [
          'Inhala al bajar',
          'Exhala al subir',
          'Mantén el core contraído'
        ],
        safety: [
          'Calienta antes de hacer sentadillas',
          'Usa un peso que puedas controlar',
          'Si sientes dolor en las rodillas, reduce el peso',
          'Mantén siempre la técnica correcta'
        ]
      },
      'press de banca': {
        do: [
          'Mantén los pies firmes en el suelo',
          'Contrae los omóplatos',
          'Baja la barra hasta el pecho de forma controlada',
          'Empuja hacia arriba en línea recta',
          'Mantén el core contraído'
        ],
        dont: [
          'No rebotes la barra en el pecho',
          'No arquees excesivamente la espalda',
          'No levantes los pies del suelo',
          'No bloquees completamente los codos'
        ],
        breathing: [
          'Inhala al bajar',
          'Exhala al empujar hacia arriba',
          'Mantén la respiración controlada'
        ],
        safety: [
          'Usa siempre un spotter con pesos pesados',
          'Asegúrate de que la barra esté bien cargada',
          'No hagas press de banca si tienes lesiones en el hombro',
          'Calienta bien los hombros antes'
        ]
      },
      'dominadas': {
        do: [
          'Agarra la barra con las palmas hacia afuera',
          'Inicia colgando completamente',
          'Tira hacia arriba hasta que el mentón pase la barra',
          'Baja de forma controlada',
          'Mantén el core contraído'
        ],
        dont: [
          'No balancees el cuerpo',
          'No hagas movimientos bruscos',
          'No dejes caer el peso de golpe',
          'No uses solo los brazos, activa también la espalda'
        ],
        breathing: [
          'Exhala al subir',
          'Inhala al bajar',
          'Mantén la respiración constante'
        ],
        safety: [
          'Usa un banco si no puedes hacer dominadas completas',
          'No fuerces si sientes dolor en los hombros',
          'Calienta bien los brazos y espalda',
          'Asegúrate de que la barra esté bien fijada'
        ]
      },
      'peso muerto': {
        do: [
          'Mantén la barra cerca del cuerpo',
          'Inicia con la espalda recta',
          'Levanta con las piernas y glúteos',
          'Mantén el pecho alto',
          'Baja la barra de forma controlada'
        ],
        dont: [
          'No redondees la espalda',
          'No levantes con la espalda',
          'No dejes que la barra se aleje del cuerpo',
          'No bloquees las rodillas al final'
        ],
        breathing: [
          'Inhala antes de levantar',
          'Exhala al llegar arriba',
          'Mantén el aire durante el levantamiento'
        ],
        safety: [
          'Usa un cinturón si levantas mucho peso',
          'Asegúrate de tener buena técnica antes de aumentar peso',
          'No hagas peso muerto si tienes problemas de espalda',
          'Calienta bien antes de hacer peso muerto'
        ]
      }
    }
    
    const lowerExerciseName = exerciseName.toLowerCase()
    const exerciseKey = Object.keys(tips).find(key => lowerExerciseName.includes(key))
    return exerciseKey ? tips[exerciseKey] : tips['sentadilla']
  }

  const exerciseTips = getTipsByExercise(exercise.name)

  const tipCategories = [
    {
      title: 'Qué Hacer',
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      tips: exerciseTips.do
    },
    {
      title: 'Qué Evitar',
      icon: AlertTriangle,
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      tips: exerciseTips.dont
    },
    {
      title: 'Respiración',
      icon: Heart,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      tips: exerciseTips.breathing
    },
    {
      title: 'Seguridad',
      icon: Shield,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      tips: exerciseTips.safety
    }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-charcoal mb-2 flex items-center justify-center space-x-2">
          <Lightbulb className="w-6 h-6 text-orange" />
          <span>Consejos Profesionales</span>
        </h3>
        <p className="text-gray-600">
          Sigue estos consejos para maximizar los resultados y evitar lesiones
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tipCategories.map((category, index) => {
          const Icon = category.icon
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 rounded-2xl border-2 ${category.bgColor} ${category.borderColor}`}
            >
              <div className="flex items-center space-x-3 mb-4">
                <Icon className={`w-6 h-6 ${category.color}`} />
                <h4 className="text-lg font-bold text-charcoal">{category.title}</h4>
              </div>
              
              <ul className="space-y-3">
                {category.tips.map((tip, tipIndex) => (
                  <motion.li
                    key={tipIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: (index * 0.1) + (tipIndex * 0.05) }}
                    className="flex items-start space-x-3"
                  >
                    <div className={`w-2 h-2 ${category.color.replace('text-', 'bg-')} rounded-full mt-2 flex-shrink-0`} />
                    <span className="text-gray-700 text-sm leading-relaxed">{tip}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>

      {/* Additional Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-2xl p-6"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Target className="w-6 h-6 text-mint-green" />
          <h4 className="text-lg font-bold text-charcoal">Consejos Generales</h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <Zap className="w-5 h-5 text-orange mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold text-charcoal mb-1">Progresión</h5>
              <p className="text-gray-600 text-sm">
                Aumenta gradualmente el peso y las repeticiones. La consistencia es más importante que la intensidad.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Heart className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold text-charcoal mb-1">Escucha tu Cuerpo</h5>
              <p className="text-gray-600 text-sm">
                Si sientes dolor agudo, detén el ejercicio inmediatamente. El dolor muscular es normal, el dolor articular no.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold text-charcoal mb-1">Calentamiento</h5>
              <p className="text-gray-600 text-sm">
                Siempre calienta antes de entrenar. Un buen calentamiento reduce el riesgo de lesiones y mejora el rendimiento.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-semibold text-charcoal mb-1">Técnica Primero</h5>
              <p className="text-gray-600 text-sm">
                La técnica correcta es más importante que el peso. Es mejor hacer menos peso con buena forma que mucho peso con mala técnica.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ExerciseTips
