import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [userProfile, setUserProfile] = useState(null)

  // Simular carga inicial
  useEffect(() => {
    const savedUser = localStorage.getItem('fitvida_user')
    const savedProfile = localStorage.getItem('fitvida_profile')
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile))
    }
    
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      // Simular autenticación
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Buscar usuario en localStorage
      const users = JSON.parse(localStorage.getItem('fitvida_users') || '[]')
      const foundUser = users.find(u => u.email === email && u.password === password)
      
      if (foundUser) {
        setUser(foundUser)
        localStorage.setItem('fitvida_user', JSON.stringify(foundUser))
        
        // Cargar perfil si existe
        const profiles = JSON.parse(localStorage.getItem('fitvida_profiles') || '[]')
        const userProfile = profiles.find(p => p.userId === foundUser.id)
        if (userProfile) {
          setUserProfile(userProfile)
          localStorage.setItem('fitvida_profile', JSON.stringify(userProfile))
        }
        
        return { success: true }
      } else {
        return { success: false, error: 'Credenciales incorrectas' }
      }
    } catch (error) {
      return { success: false, error: 'Error al iniciar sesión' }
    }
  }

  const register = async (userData) => {
    try {
      // Simular registro
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Verificar si el email ya existe
      const users = JSON.parse(localStorage.getItem('fitvida_users') || '[]')
      const existingUser = users.find(u => u.email === userData.email)
      
      if (existingUser) {
        return { success: false, error: 'El email ya está registrado' }
      }
      
      // Crear nuevo usuario
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        password: userData.password,
        createdAt: new Date().toISOString()
      }
      
      users.push(newUser)
      localStorage.setItem('fitvida_users', JSON.stringify(users))
      
      setUser(newUser)
      localStorage.setItem('fitvida_user', JSON.stringify(newUser))
      
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Error al registrarse' }
    }
  }

  const updateProfile = async (profileData) => {
    try {
      const profiles = JSON.parse(localStorage.getItem('fitvida_profiles') || '[]')
      const existingProfileIndex = profiles.findIndex(p => p.userId === user.id)
      
      const profile = {
        userId: user.id,
        ...profileData,
        updatedAt: new Date().toISOString()
      }
      
      if (existingProfileIndex >= 0) {
        profiles[existingProfileIndex] = profile
      } else {
        profiles.push(profile)
      }
      
      localStorage.setItem('fitvida_profiles', JSON.stringify(profiles))
      setUserProfile(profile)
      localStorage.setItem('fitvida_profile', JSON.stringify(profile))
      
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Error al actualizar perfil' }
    }
  }

  const logout = () => {
    setUser(null)
    setUserProfile(null)
    localStorage.removeItem('fitvida_user')
    localStorage.removeItem('fitvida_profile')
  }

  const value = {
    user,
    userProfile,
    isLoading,
    login,
    register,
    updateProfile,
    logout,
    isAuthenticated: !!user,
    hasProfile: !!userProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

