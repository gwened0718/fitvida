import React from 'react'
import { motion } from 'framer-motion'
import { Home, ClipboardList, Dumbbell, Heart, Apple, BarChart3 } from 'lucide-react'

const Navigation = ({ activeSection, onSectionChange, isLoggedIn }) => {
  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'routines', label: 'Rutinas', icon: ClipboardList },
    { id: 'exercises', label: 'Ejercicios', icon: Dumbbell },
    { id: 'muscles', label: 'Músculos', icon: Heart },
    { id: 'nutrition', label: 'Nutrición', icon: Apple },
    ...(isLoggedIn ? [{ id: 'dashboard', label: 'Dashboard', icon: BarChart3 }] : [])
  ]

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-16 left-0 right-0 z-40 bg-white/90 backdrop-blur-sm border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="flex space-x-1 py-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              
              return (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSectionChange(item.id)}
                  className={`
                    relative flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all duration-300
                    ${isActive 
                      ? 'text-white bg-gradient-to-r from-mint-green to-dark-green shadow-medium' 
                      : 'text-gray-600 hover:text-mint-green hover:bg-light-gray'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:block">{item.label}</span>
                  
                  {/* Indicador activo */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-gradient-to-r from-mint-green to-dark-green rounded-xl -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation
