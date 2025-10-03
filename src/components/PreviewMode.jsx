import React from 'react'
import { motion } from 'framer-motion'
import { Lock, Eye, ArrowRight, Dumbbell, Apple, Target } from 'lucide-react'

const PreviewMode = ({ onLogin }) => {
  const previewData = {
    routines: [
      {
        name: 'Rutina de Fuerza',
        duration: '45 min',
        difficulty: 'Intermedio',
        exercises: 8,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
      },
      {
        name: 'HIIT Cardio',
        duration: '30 min',
        difficulty: 'Avanzado',
        exercises: 6,
        image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400'
      },
      {
        name: 'Yoga & Flexibilidad',
        duration: '60 min',
        difficulty: 'Principiante',
        exercises: 12,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400'
      }
    ],
    exercises: [
      {
        name: 'Sentadillas con Barra',
        muscle: 'Piernas',
        equipment: 'Barra',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300'
      },
      {
        name: 'Press de Banca',
        muscle: 'Pecho',
        equipment: 'Barra',
        image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=300'
      },
      {
        name: 'Dominadas',
        muscle: 'Espalda',
        equipment: 'Barra',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300'
      }
    ],
    nutrition: [
      {
        name: 'Plan de Ganancia Muscular',
        calories: '2800 kcal',
        description: 'Alto en proteínas para desarrollo muscular',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400'
      },
      {
        name: 'Plan de Pérdida de Peso',
        calories: '1800 kcal',
        description: 'Déficit calórico controlado',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400'
      }
    ]
  }

  const FeatureCard = ({ title, description, icon: Icon, items, onLogin }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-8 shadow-medium"
    >
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-mint-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon className="w-8 h-8 text-mint-green" />
        </div>
        <h3 className="text-2xl font-bold text-charcoal mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="relative group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Lock className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-charcoal mb-1">{item.name}</h4>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                {item.duration && <span>{item.duration}</span>}
                {item.muscle && <span>{item.muscle}</span>}
                {item.calories && <span>{item.calories}</span>}
              </div>
              {item.difficulty && (
                <span className="inline-block mt-2 px-2 py-1 bg-orange/20 text-orange text-xs rounded-full">
                  {item.difficulty}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onLogin}
        className="w-full bg-gradient-to-r from-mint-green to-orange text-white py-3 rounded-xl font-semibold shadow-medium hover:shadow-strong transition-all duration-300 flex items-center justify-center space-x-2"
      >
        <Lock className="w-5 h-5" />
        <span>Iniciar Sesión para Acceder</span>
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-light-gray to-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-orange/10 text-orange px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Eye className="w-4 h-4" />
            <span>Vista Previa</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Bienvenido a <span className="text-mint-green">FitVida</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Tu compañero perfecto para alcanzar tus objetivos de fitness. 
            Inicia sesión para acceder a rutinas personalizadas, planes de nutrición y mucho más.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogin}
            className="bg-gradient-to-r from-mint-green to-orange text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-medium hover:shadow-strong transition-all duration-300 flex items-center space-x-2 mx-auto"
          >
            <span>Comenzar Ahora</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Features Preview */}
        <div className="space-y-12">
          {/* Rutinas Preview */}
          <FeatureCard
            title="Rutinas Personalizadas"
            description="Descubre rutinas adaptadas a tu nivel y objetivos"
            icon={Dumbbell}
            items={previewData.routines}
            onLogin={onLogin}
          />

          {/* Ejercicios Preview */}
          <FeatureCard
            title="Ejercicios con Animaciones"
            description="Aprende la técnica correcta con animaciones detalladas"
            icon={Target}
            items={previewData.exercises}
            onLogin={onLogin}
          />

          {/* Nutrición Preview */}
          <FeatureCard
            title="Planes de Nutrición"
            description="Recibe recomendaciones nutricionales personalizadas"
            icon={Apple}
            items={previewData.nutrition}
            onLogin={onLogin}
          />
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-charcoal mb-4">
              ¿Por qué elegir FitVida?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Dumbbell,
                title: 'Rutinas Personalizadas',
                description: 'Adaptadas a tu nivel y objetivos específicos'
              },
              {
                icon: Target,
                title: 'Animaciones Detalladas',
                description: 'Aprende la técnica correcta con visualizaciones'
              },
              {
                icon: Apple,
                title: 'Nutrición Inteligente',
                description: 'Planes alimenticios basados en ciencia'
              },
              {
                icon: Lock,
                title: 'Progreso Seguido',
                description: 'Monitorea tu evolución y logros'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-white/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-mint-green" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold text-charcoal mb-4">
            ¿Listo para transformar tu vida?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Únete a miles de usuarios que ya están alcanzando sus objetivos con FitVida
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogin}
            className="bg-gradient-to-r from-orange to-orange-dark text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-medium hover:shadow-strong transition-all duration-300 flex items-center space-x-2 mx-auto"
          >
            <span>Crear Cuenta Gratis</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default PreviewMode

