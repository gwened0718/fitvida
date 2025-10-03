import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Target, Volume2, VolumeX, ChevronDown } from 'lucide-react'
import { gsap } from 'gsap'
import { exerciseAnimations, getAllExercises } from '../data/exerciseAnimations'

const AdvancedExerciseAnimation = () => {
  const [selectedExercise, setSelectedExercise] = useState('sentadillas con barra')
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentPhase, setCurrentPhase] = useState(0)
  const [showBreathing, setShowBreathing] = useState(true)
  const [showMuscles, setShowMuscles] = useState(true)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  
  const animationRef = useRef(null)
  const equipmentRef = useRef(null)
  const tl = useRef(null)

  const exercises = getAllExercises()
  const currentExerciseData = exerciseAnimations[selectedExercise]
  const phases = Object.keys(currentExerciseData.phases)
  const currentPhaseData = currentExerciseData.phases[phases[currentPhase]]

  // Configuración de colores por músculo
  const getMuscleColor = (muscle) => {
    const colors = {
      chest: '#FF6347',
      back: '#4682B4',
      legs: '#32CD32',
      arms: '#FFD700',
      shoulders: '#BA55D3',
      core: '#DDA0DD'
    }
    return colors[muscle] || '#95A5A6'
  }

  // Función para animar el muñeco
  const animateFigure = (phaseData) => {
    if (!animationRef.current) return

    const body = animationRef.current.querySelector('.body')
    const leftArm = animationRef.current.querySelector('.left-arm')
    const rightArm = animationRef.current.querySelector('.right-arm')
    const leftLeg = animationRef.current.querySelector('.left-leg')
    const rightLeg = animationRef.current.querySelector('.right-leg')

    // Crear timeline de GSAP
    tl.current = gsap.timeline()

    // Animación del cuerpo
    tl.current.to(body, {
      duration: 1,
      x: phaseData.body.x,
      y: phaseData.body.y,
      rotation: phaseData.body.rotate,
      ease: "power2.inOut"
    })

    // Animación de brazos
    tl.current.to([leftArm, rightArm], {
      duration: 1,
      x: (index) => index === 0 ? phaseData.leftArm.x : phaseData.rightArm.x,
      y: (index) => index === 0 ? phaseData.leftArm.y : phaseData.rightArm.y,
      rotation: (index) => index === 0 ? phaseData.leftArm.rotate : phaseData.rightArm.rotate,
      ease: "power2.inOut"
    }, "-=0.8")

    // Animación de piernas
    tl.current.to([leftLeg, rightLeg], {
      duration: 1,
      x: (index) => index === 0 ? phaseData.leftLeg.x : phaseData.rightLeg.x,
      y: (index) => index === 0 ? phaseData.leftLeg.y : phaseData.rightLeg.y,
      rotation: (index) => index === 0 ? phaseData.leftLeg.rotate : phaseData.rightLeg.rotate,
      ease: "power2.inOut"
    }, "-=0.8")
  }

  // Función para animar el equipamiento
  const animateEquipment = (phaseData) => {
    if (!equipmentRef.current) return

    const equipment = equipmentRef.current.querySelector('.equipment')
    if (!equipment) return

    gsap.to(equipment, {
      duration: 1,
      x: phaseData.equipmentConfig.position.x,
      y: phaseData.equipmentConfig.position.y,
      rotation: phaseData.body.rotate || 0,
      ease: "power2.inOut"
    })
  }

  // Efecto para manejar la animación
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentPhase((prev) => {
          const nextPhase = (prev + 1) % phases.length
          return nextPhase
        })
      }, 2000) // 2 segundos por fase

      return () => clearInterval(interval)
    }
  }, [isPlaying, phases.length])

  // Efecto para animar cuando cambia la fase
  useEffect(() => {
    animateFigure(currentPhaseData)
    animateEquipment(currentPhaseData)
  }, [currentPhase])

  // Función para renderizar el equipamiento
  const renderEquipment = () => {
    const config = currentExerciseData.equipmentConfig
    
    switch (config.type) {
      case 'barbell':
        return (
          <g className="equipment" ref={equipmentRef}>
            {/* Barra principal */}
            <rect 
              x={config.position.x - 60} 
              y={config.position.y - 2} 
              width="120" 
              height="4" 
              fill={config.color}
              stroke="#2F4F4F" 
              strokeWidth="1"
              rx="2"
            />
            {/* Discos */}
            <circle 
              cx={config.position.x - 50} 
              cy={config.position.y} 
              r="15" 
              fill="#C0C0C0" 
              stroke="#808080" 
              strokeWidth="2"
            />
            <circle 
              cx={config.position.x + 50} 
              cy={config.position.y} 
              r="15" 
              fill="#C0C0C0" 
              stroke="#808080" 
              strokeWidth="2"
            />
            {/* Collares */}
            <rect 
              x={config.position.x - 52} 
              y={config.position.y - 3} 
              width="4" 
              height="6" 
              fill="#696969"
            />
            <rect 
              x={config.position.x + 48} 
              y={config.position.y - 3} 
              width="4" 
              height="6" 
              fill="#696969"
            />
          </g>
        )

      case 'dumbbells':
        return (
          <g className="equipment" ref={equipmentRef}>
            {/* Mancuerna izquierda */}
            <g transform={`translate(${config.position.x - 30}, ${config.position.y})`}>
              <rect x="-4" y="-12" width="8" height="24" fill={config.color} rx="4" />
              <circle cx="0" cy="-15" r="8" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
              <circle cx="0" cy="15" r="8" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
            </g>
            {/* Mancuerna derecha */}
            <g transform={`translate(${config.position.x + 30}, ${config.position.y})`}>
              <rect x="-4" y="-12" width="8" height="24" fill={config.color} rx="4" />
              <circle cx="0" cy="-15" r="8" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
              <circle cx="0" cy="15" r="8" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
            </g>
          </g>
        )

      case 'pullup_bar':
        return (
          <g className="equipment" ref={equipmentRef}>
            {/* Barra de dominadas */}
            <rect 
              x={config.position.x - 80} 
              y={config.position.y - 4} 
              width="160" 
              height="8" 
              fill={config.color}
              stroke="#2F4F4F" 
              strokeWidth="2"
              rx="4"
            />
            {/* Soporte izquierdo */}
            <rect 
              x={config.position.x - 85} 
              y={config.position.y + 4} 
              width="8" 
              height="60" 
              fill={config.color}
            />
            {/* Soporte derecho */}
            <rect 
              x={config.position.x + 77} 
              y={config.position.y + 4} 
              width="8" 
              height="60" 
              fill={config.color}
            />
          </g>
        )

      case 'floor':
        return (
          <g className="equipment" ref={equipmentRef}>
            {/* Suelo */}
            <rect 
              x={-200} 
              y={config.position.y} 
              width="400" 
              height="20" 
              fill={config.color}
              stroke="#654321" 
              strokeWidth="2"
            />
            <rect 
              x={-200} 
              y={config.position.y} 
              width="400" 
              height="5" 
              fill="#D2B48C"
            />
            {/* Marcas de posición de manos */}
            <circle cx={-50} cy={config.position.y - 5} r="8" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="2" />
            <circle cx={50} cy={config.position.y - 5} r="8" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="2" />
          </g>
        )

      default:
        return null
    }
  }

  // Función para renderizar el muñeco
  const renderFigure = () => {
    const muscleColor = getMuscleColor(currentExerciseData.muscle)
    const isLying = currentPhaseData.body.lying
    const isHanging = currentPhaseData.body.hanging

    return (
      <g 
        ref={animationRef}
        transform={`translate(200, ${isLying ? 300 : isHanging ? 100 : 150}) rotate(${isLying ? 90 : 0})`}
      >
        {/* Cabeza */}
        <motion.circle
          className="head"
          cx="0"
          cy="-30"
          r="20"
          fill="#FFE4B5"
          stroke="#E6D3A3"
          strokeWidth="2"
        />
        
        {/* Rasgos faciales */}
        <circle cx="-6" cy="-35" r="2" fill="#2F4F4F" />
        <circle cx="6" cy="-35" r="2" fill="#2F4F4F" />
        <path d="M -4 25 Q 0 28 4 25" stroke="#2F4F4F" strokeWidth="1.5" fill="none" />
        
        {/* Cuello */}
        <rect x="-6" y="-10" width="12" height="10" fill="#FFE4B5" rx="3" />
        
        {/* Torso */}
        <motion.rect
          className="body"
          x="-20"
          y="0"
          width="40"
          height="60"
          fill="#FFE4B5"
          stroke="#E6D3A3"
          strokeWidth="2"
          rx="8"
        />
        
        {/* Resaltado muscular */}
        {showMuscles && (
          <motion.rect
            x="-18"
            y="5"
            width="36"
            height="50"
            fill={muscleColor}
            opacity="0.6"
            rx="8"
            animate={{
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.02, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
        
        {/* Brazo izquierdo */}
        <motion.g className="left-arm">
          <rect x="-30" y="10" width="12" height="30" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="6" />
          <rect x="-35" y="40" width="10" height="25" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="5" />
          <circle cx="-35" cy="70" r="8" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1" />
        </motion.g>
        
        {/* Brazo derecho */}
        <motion.g className="right-arm">
          <rect x="18" y="10" width="12" height="30" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="6" />
          <rect x="25" y="40" width="10" height="25" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="5" />
          <circle cx="35" cy="70" r="8" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1" />
        </motion.g>
        
        {/* Pierna izquierda */}
        <motion.g className="left-leg">
          <rect x="-12" y="60" width="10" height="35" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="5" />
          <rect x="-15" y="95" width="8" height="30" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="4" />
          <ellipse cx="-15" cy="130" rx="12" ry="6" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1" />
        </motion.g>
        
        {/* Pierna derecha */}
        <motion.g className="right-leg">
          <rect x="2" y="60" width="10" height="35" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="5" />
          <rect x="7" y="95" width="8" height="30" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1.5" rx="4" />
          <ellipse cx="15" cy="130" rx="12" ry="6" fill="#FFE4B5" stroke="#E6D3A3" strokeWidth="1" />
        </motion.g>
      </g>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-medium">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-charcoal mb-2">
          Animación Avanzada de Ejercicios
        </h3>
        <p className="text-gray-600">
          Selecciona un ejercicio y observa la técnica correcta
        </p>
      </div>

      {/* Selector de ejercicios */}
      <div className="mb-8">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full p-4 bg-light-gray rounded-xl text-left flex items-center justify-between hover:bg-gray-200 transition-colors"
          >
            <span className="font-semibold text-charcoal">
              {currentExerciseData.name}
            </span>
            <ChevronDown className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 max-h-60 overflow-y-auto"
            >
              {exercises.map((exercise) => (
                <button
                  key={exercise.key}
                  onClick={() => {
                    setSelectedExercise(exercise.key)
                    setIsDropdownOpen(false)
                    setCurrentPhase(0)
                    setIsPlaying(false)
                  }}
                  className="w-full p-4 text-left hover:bg-light-gray transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="font-semibold text-charcoal">{exercise.name}</div>
                  <div className="text-sm text-gray-600">{exercise.description}</div>
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Área de animación */}
      <div className="relative mb-8">
        <div className="w-full h-[400px] md:h-[500px] bg-gradient-to-b from-blue-50 to-gray-50 rounded-xl overflow-hidden relative">
          <svg viewBox="0 0 400 500" className="w-full h-full">
            {/* Grid de fondo */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e0e0" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* Equipamiento */}
            {renderEquipment()}
            
            {/* Muñeco */}
            {renderFigure()}
          </svg>
          
          {/* Indicadores superiores */}
          <div className="absolute top-4 left-4 bg-mint-green text-white px-3 py-1 rounded-full text-sm font-semibold">
            {currentExerciseData.name}
          </div>
          
          <div className="absolute top-4 right-4 bg-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
            {currentExerciseData.muscle.toUpperCase()}
          </div>
          
          {/* Indicador de respiración */}
          {showBreathing && (
            <motion.div
              animate={{
                scale: currentPhaseData.breathing === 'inhale' ? [1, 1.3, 1] : 
                       currentPhaseData.breathing === 'exhale' ? [1, 0.7, 1] : [1, 1, 1],
                opacity: [0.6, 0.9, 0.6]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-16 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold"
            >
              {currentPhaseData.breathing === 'inhale' && 'INHALAR'}
              {currentPhaseData.breathing === 'exhale' && 'EXHALAR'}
              {currentPhaseData.breathing === 'hold' && 'MANTENER'}
            </motion.div>
          )}
          
          {/* Indicador de fase */}
          <div className="absolute bottom-4 left-4 bg-charcoal text-white px-3 py-1 rounded-full text-sm font-semibold">
            {phases[currentPhase].toUpperCase()}
          </div>
          
          {/* Barra de progreso */}
          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1">
            <div className="flex space-x-1">
              {phases.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentPhase ? 'bg-mint-green' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Controles */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className={`p-2 md:p-3 rounded-xl font-semibold flex items-center space-x-1 md:space-x-2 text-sm md:text-base ${
            isPlaying 
              ? 'bg-orange text-white' 
              : 'bg-mint-green text-white'
          }`}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsPlaying(false)
            setCurrentPhase(0)
          }}
          className="p-2 md:p-3 rounded-xl font-semibold bg-gray-500 text-white flex items-center space-x-1 md:space-x-2 text-sm md:text-base"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Reiniciar</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowBreathing(!showBreathing)}
          className={`p-2 md:p-3 rounded-xl font-semibold flex items-center space-x-1 md:space-x-2 text-sm md:text-base ${
            showBreathing 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-300 text-gray-600'
          }`}
        >
          {showBreathing ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          <span>Respiración</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowMuscles(!showMuscles)}
          className={`p-2 md:p-3 rounded-xl font-semibold flex items-center space-x-1 md:space-x-2 text-sm md:text-base ${
            showMuscles 
              ? 'bg-orange text-white' 
              : 'bg-gray-300 text-gray-600'
          }`}
        >
          <Target className="w-5 h-5" />
          <span>Músculos</span>
        </motion.button>
      </div>

      {/* Información del ejercicio */}
      <div className="mt-8 p-6 bg-light-gray rounded-xl">
        <h4 className="text-lg font-bold text-charcoal mb-2">
          {currentExerciseData.name}
        </h4>
        <p className="text-gray-600 mb-4">
          {currentExerciseData.description}
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-charcoal">Equipamiento:</span>
            <span className="text-gray-600">{currentExerciseData.equipmentConfig.weight}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-charcoal">Músculos:</span>
            <span className="text-gray-600">{currentExerciseData.muscle}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdvancedExerciseAnimation
