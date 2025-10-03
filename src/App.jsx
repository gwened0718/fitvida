import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AuthProvider, useAuth } from './context/AuthContext'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Routines from './components/Routines'
import Exercises from './components/Exercises'
import Muscles from './components/Muscles'
import Nutrition from './components/Nutrition'
import Dashboard from './components/Dashboard'
import PreviewMode from './components/PreviewMode'
import LoginModal from './components/LoginModal'
import ProfileSetup from './components/ProfileSetup'

function AppContent() {
  const [activeSection, setActiveSection] = useState('home')
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showProfileSetup, setShowProfileSetup] = useState(false)
  
  const { isAuthenticated, hasProfile, user, logout } = useAuth()

  const sections = {
    home: Hero,
    routines: Routines,
    exercises: Exercises,
    muscles: Muscles,
    nutrition: Nutrition,
    dashboard: Dashboard
  }

  const CurrentSection = sections[activeSection] || Hero

  const handleLogin = () => {
    setShowLoginModal(true)
  }

  const handleProfileComplete = () => {
    setShowProfileSetup(false)
    setActiveSection('dashboard')
  }

  // Si no está autenticado, mostrar vista previa
  if (!isAuthenticated) {
    return (
      <>
        <PreviewMode onLogin={handleLogin} />
        
        {showLoginModal && (
          <LoginModal 
            onClose={() => setShowLoginModal(false)}
            onSwitchToRegister={() => setShowLoginModal(false)}
          />
        )}
      </>
    )
  }

  // Si está autenticado pero no tiene perfil, mostrar configuración
  if (!hasProfile) {
    return (
      <ProfileSetup onComplete={handleProfileComplete} />
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        user={user} 
        onLogout={logout}
        onLogin={handleLogin}
      />
      
      <Navigation 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        isLoggedIn={isAuthenticated}
      />

      <main className="pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <CurrentSection 
              onSectionChange={setActiveSection}
              user={user}
              isLoggedIn={isAuthenticated}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      {showLoginModal && (
        <LoginModal 
          onClose={() => setShowLoginModal(false)}
          onSwitchToRegister={() => setShowLoginModal(false)}
        />
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
