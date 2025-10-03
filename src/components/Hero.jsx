import React from 'react'
import { motion } from 'framer-motion'
import { Play, Apple, ArrowRight, Star, Users, Clock, Target } from 'lucide-react'

const Hero = ({ onSectionChange }) => {
  const features = [
    {
      icon: Target,
      title: 'Rutinas Personalizadas',
      description: 'Ejercicios diseñados según tus objetivos específicos'
    },
    {
      icon: Users,
      title: 'Comunidad Activa',
      description: 'Conecta con otros usuarios y comparte tu progreso'
    },
    {
      icon: Clock,
      title: 'Seguimiento de Progreso',
      description: 'Monitorea tu evolución con métricas detalladas'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-light-gray to-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-mint-green/10 text-mint-green px-4 py-2 rounded-full text-sm font-medium mb-8"
            >
              <Star className="w-4 h-4 fill-current" />
              <span>#1 App de Fitness en Español</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="text-gradient">Transforma</span>
              <br />
              <span className="text-charcoal">tu cuerpo</span>
              <br />
              <span className="text-orange">y tu vida</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Descubre rutinas de entrenamiento profesionales, ejercicios detallados, 
              información muscular y planes nutricionales personalizados para alcanzar tus objetivos.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSectionChange('routines')}
                className="group btn-primary text-lg px-8 py-4 flex items-center space-x-3"
              >
                <Play className="w-6 h-6" />
                <span>Empezar Entrenamiento</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(249, 115, 22, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSectionChange('nutrition')}
                className="group btn-secondary text-lg px-8 py-4 flex items-center space-x-3"
              >
                <Apple className="w-6 h-6" />
                <span>Ver Nutrición</span>
              </motion.button>
            </motion.div>

            {/* Floating Cards */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <motion.div
                      key={feature.title}
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                      whileHover={{ y: -10, scale: 1.02 }}
                      className="card p-8 text-center group"
                    >
                      <motion.div
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        className="w-16 h-16 bg-gradient-to-r from-mint-green to-dark-green rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-all duration-300"
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <h3 className="text-xl font-semibold text-charcoal mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 bg-gradient-to-r from-mint-green/5 to-orange/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Ejercicios' },
              { number: '50+', label: 'Rutinas' },
              { number: '10K+', label: 'Usuarios' },
              { number: '4.9★', label: 'Calificación' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default Hero
