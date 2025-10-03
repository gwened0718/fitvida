import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, RotateCcw, Target, Dumbbell, Volume2, VolumeX, Info } from 'lucide-react'

const ExerciseAnimation = ({ exercise }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [animationPhase, setAnimationPhase] = useState('rest') // 'rest', 'concentric', 'eccentric'
  const [showBreathing, setShowBreathing] = useState(true)
  const [showMuscles, setShowMuscles] = useState(true)

  useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep(prev => (prev + 1) % exercise.instructions.length)
      }, 3000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, exercise.instructions.length])

  const getMuscleColor = (muscle) => {
    const colors = {
      chest: '#FF6B6B',
      back: '#4ECDC4',
      legs: '#45B7D1',
      arms: '#96CEB4',
      shoulders: '#FFEAA7',
      core: '#DDA0DD'
    }
    return colors[muscle] || '#95A5A6'
  }

  const getAnimationStyle = (step) => {
    const exerciseAnimations = {
      'sentadilla': {
        0: { 
          body: { y: 0, rotate: 0 }, 
          leftLeg: { hipRotate: 0, kneeRotate: 0, ankleRotate: 0 },
          rightLeg: { hipRotate: 0, kneeRotate: 0, ankleRotate: 0 },
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: 15, rotate: 5 }, 
          leftLeg: { hipRotate: 15, kneeRotate: 30, ankleRotate: -10 },
          rightLeg: { hipRotate: 15, kneeRotate: 30, ankleRotate: -10 },
          leftArm: { shoulderRotate: -10, elbowRotate: 0 },
          rightArm: { shoulderRotate: -10, elbowRotate: 0 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: 35, rotate: 10 }, 
          leftLeg: { hipRotate: 35, kneeRotate: 75, ankleRotate: -15 },
          rightLeg: { hipRotate: 35, kneeRotate: 75, ankleRotate: -15 },
          leftArm: { shoulderRotate: -15, elbowRotate: -5 },
          rightArm: { shoulderRotate: -15, elbowRotate: -5 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: 15, rotate: 5 }, 
          leftLeg: { hipRotate: 15, kneeRotate: 30, ankleRotate: -10 },
          rightLeg: { hipRotate: 15, kneeRotate: 30, ankleRotate: -10 },
          leftArm: { shoulderRotate: -10, elbowRotate: 0 },
          rightArm: { shoulderRotate: -10, elbowRotate: 0 },
          breathing: 'inhale' 
        }
      },
      'press de banca': {
        0: { 
          body: { y: 0, rotate: 0, lying: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: 0, rotate: 0, lying: true }, 
          leftArm: { shoulderRotate: -30, elbowRotate: 0 },
          rightArm: { shoulderRotate: -30, elbowRotate: 0 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: 0, rotate: 0, lying: true }, 
          leftArm: { shoulderRotate: -60, elbowRotate: -20 },
          rightArm: { shoulderRotate: -60, elbowRotate: -20 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: 0, rotate: 0, lying: true }, 
          leftArm: { shoulderRotate: -30, elbowRotate: 0 },
          rightArm: { shoulderRotate: -30, elbowRotate: 0 },
          breathing: 'inhale' 
        }
      },
      'dominadas': {
        0: { 
          body: { y: 0, rotate: 0, hanging: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: -15, rotate: -3, hanging: true }, 
          leftArm: { shoulderRotate: -45, elbowRotate: -45 },
          rightArm: { shoulderRotate: -45, elbowRotate: -45 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: -35, rotate: -8, hanging: true }, 
          leftArm: { shoulderRotate: -90, elbowRotate: -90 },
          rightArm: { shoulderRotate: -90, elbowRotate: -90 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: -15, rotate: -3, hanging: true }, 
          leftArm: { shoulderRotate: -45, elbowRotate: -45 },
          rightArm: { shoulderRotate: -45, elbowRotate: -45 },
          breathing: 'inhale' 
        }
      },
      'peso muerto': {
        0: { 
          body: { y: 0, rotate: 0 }, 
          leftLeg: { hipRotate: 0, kneeRotate: 0, ankleRotate: 0 },
          rightLeg: { hipRotate: 0, kneeRotate: 0, ankleRotate: 0 },
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: 20, rotate: 20 }, 
          leftLeg: { hipRotate: 20, kneeRotate: 15, ankleRotate: 0 },
          rightLeg: { hipRotate: 20, kneeRotate: 15, ankleRotate: 0 },
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: 45, rotate: 45 }, 
          leftLeg: { hipRotate: 45, kneeRotate: 30, ankleRotate: 0 },
          rightLeg: { hipRotate: 45, kneeRotate: 30, ankleRotate: 0 },
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: 20, rotate: 20 }, 
          leftLeg: { hipRotate: 20, kneeRotate: 15, ankleRotate: 0 },
          rightLeg: { hipRotate: 20, kneeRotate: 15, ankleRotate: 0 },
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        }
      },
      'flexiones': {
        0: { 
          body: { y: 0, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: 15, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: -30 },
          rightArm: { shoulderRotate: 0, elbowRotate: -30 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: 25, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: -60 },
          rightArm: { shoulderRotate: 0, elbowRotate: -60 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: 15, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: -30 },
          rightArm: { shoulderRotate: 0, elbowRotate: -30 },
          breathing: 'inhale' 
        }
      },
      'curl de bíceps': {
        0: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: -45 },
          rightArm: { shoulderRotate: 0, elbowRotate: -45 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: -90 },
          rightArm: { shoulderRotate: 0, elbowRotate: -90 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: -45 },
          rightArm: { shoulderRotate: 0, elbowRotate: -45 },
          breathing: 'inhale' 
        }
      },
      'extensiones de tríceps': {
        0: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 90, elbowRotate: 0 },
          rightArm: { shoulderRotate: 90, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 90, elbowRotate: -45 },
          rightArm: { shoulderRotate: 90, elbowRotate: -45 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 90, elbowRotate: -90 },
          rightArm: { shoulderRotate: 90, elbowRotate: -90 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: 0, rotate: 0, standing: true }, 
          leftArm: { shoulderRotate: 90, elbowRotate: -45 },
          rightArm: { shoulderRotate: 90, elbowRotate: -45 },
          breathing: 'inhale' 
        }
      },
      'plancha': {
        0: { 
          body: { y: 0, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        },
        1: { 
          body: { y: 0, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'exhale' 
        },
        2: { 
          body: { y: 0, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'hold' 
        },
        3: { 
          body: { y: 0, rotate: 0, prone: true }, 
          leftArm: { shoulderRotate: 0, elbowRotate: 0 },
          rightArm: { shoulderRotate: 0, elbowRotate: 0 },
          breathing: 'inhale' 
        }
      }
    }
    
    const exerciseName = exercise.name.toLowerCase()
    const animationKey = Object.keys(exerciseAnimations).find(key => exerciseName.includes(key))
    const animations = animationKey ? exerciseAnimations[animationKey] : exerciseAnimations['sentadilla']
    
    return animations[step % 4] || animations[0]
  }

  const renderHumanFigure = () => {
    const animationStyle = getAnimationStyle(currentStep)
    const muscleColor = getMuscleColor(exercise.muscle)
    const exerciseName = exercise.name.toLowerCase()

    return (
      <div className="relative w-full h-[500px] mx-auto">
        {/* Human Figure SVG */}
        <svg viewBox="0 0 400 500" className="w-full h-full">
          <defs>
            {/* Gradients for realistic skin */}
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE4B5" />
              <stop offset="100%" stopColor="#F4A460" />
            </linearGradient>
            
            {/* Muscle highlight gradient */}
            <radialGradient id="muscleGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={muscleColor} stopOpacity="0.8" />
              <stop offset="100%" stopColor={muscleColor} stopOpacity="0.3" />
            </radialGradient>
            
            {/* Grid pattern for muscle reference */}
            {showMuscles && (
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
              </pattern>
            )}
          </defs>
          
          {/* Background Grid */}
          {showMuscles && <rect width="100%" height="100%" fill="url(#grid)" />}
          
          {/* Exercise-specific equipment and environment */}
          {exerciseName.includes('press de banca') && (
            <g>
              {/* Bench */}
              <rect x="50" y="280" width="300" height="20" fill="#8B4513" stroke="#654321" strokeWidth="2" rx="10" />
              <rect x="60" y="300" width="280" height="15" fill="#A0522D" stroke="#654321" strokeWidth="1" rx="7" />
              
              {/* Bench supports */}
              <rect x="80" y="260" width="8" height="40" fill="#696969" />
              <rect x="312" y="260" width="8" height="40" fill="#696969" />
              
              {/* Weight plates on bar */}
              <motion.circle
                cx="90"
                cy="200"
                r="15"
                fill="#C0C0C0"
                stroke="#808080"
                strokeWidth="2"
                animate={animationStyle.leftArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.circle
                cx="310"
                cy="200"
                r="15"
                fill="#C0C0C0"
                stroke="#808080"
                strokeWidth="2"
                animate={animationStyle.rightArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
          )}
          
          {exerciseName.includes('dominadas') && (
            <g>
              {/* Pull-up bar */}
              <rect x="50" y="80" width="300" height="8" fill="#696969" stroke="#2F4F4F" strokeWidth="2" rx="4" />
              <rect x="70" y="88" width="8" height="100" fill="#696969" />
              <rect x="322" y="88" width="8" height="100" fill="#696969" />
              
              {/* Hands gripping bar */}
              <motion.circle
                cx="120"
                cy="84"
                r="12"
                fill="#FFE4B5"
                stroke="#E6D3A3"
                strokeWidth="2"
                animate={animationStyle.leftArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.circle
                cx="280"
                cy="84"
                r="12"
                fill="#FFE4B5"
                stroke="#E6D3A3"
                strokeWidth="2"
                animate={animationStyle.rightArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
          )}
          
          {exerciseName.includes('peso muerto') && (
            <g>
              {/* Barbell on ground */}
              <motion.rect
                x="150"
                y="450"
                width="100"
                height="4"
                fill="#696969"
                stroke="#2F4F4F"
                strokeWidth="2"
                animate={animationStyle.body}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.circle
                cx="160"
                cy="448"
                r="12"
                fill="#C0C0C0"
                stroke="#808080"
                strokeWidth="2"
                animate={animationStyle.body}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.circle
                cx="240"
                cy="448"
                r="12"
                fill="#C0C0C0"
                stroke="#808080"
                strokeWidth="2"
                animate={animationStyle.body}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
          )}
          
          {exerciseName.includes('flexiones') && (
            <g>
              {/* Ground/floor */}
              <rect x="0" y="480" width="400" height="20" fill="#8B4513" stroke="#654321" strokeWidth="2" />
              <rect x="0" y="480" width="400" height="5" fill="#D2B48C" />
              
              {/* Hand positions on floor */}
              <motion.circle
                cx="140"
                cy="475"
                r="8"
                fill="#FFE4B5"
                stroke="#E6D3A3"
                strokeWidth="2"
                animate={animationStyle.leftArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.circle
                cx="260"
                cy="475"
                r="8"
                fill="#FFE4B5"
                stroke="#E6D3A3"
                strokeWidth="2"
                animate={animationStyle.rightArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
          )}
          
          {exerciseName.includes('curl de bíceps') && (
            <g>
              {/* Dumbbells */}
              <motion.g
                animate={animationStyle.leftArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                <rect x="60" y="320" width="8" height="25" fill="#696969" rx="4" />
                <circle cx="64" cy="315" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
                <circle cx="64" cy="348" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
              </motion.g>
              
              <motion.g
                animate={animationStyle.rightArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                <rect x="332" y="320" width="8" height="25" fill="#696969" rx="4" />
                <circle cx="336" cy="315" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
                <circle cx="336" cy="348" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
              </motion.g>
            </g>
          )}
          
          {exerciseName.includes('extensiones de tríceps') && (
            <g>
              {/* Dumbbell overhead */}
              <motion.g
                animate={animationStyle.leftArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                <rect x="60" y="150" width="8" height="25" fill="#696969" rx="4" />
                <circle cx="64" cy="145" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
                <circle cx="64" cy="178" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
              </motion.g>
              
              <motion.g
                animate={animationStyle.rightArm}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                <rect x="332" y="150" width="8" height="25" fill="#696969" rx="4" />
                <circle cx="336" cy="145" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
                <circle cx="336" cy="178" r="6" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
              </motion.g>
            </g>
          )}
          
          {exerciseName.includes('plancha') && (
            <g>
              {/* Ground/floor */}
              <rect x="0" y="480" width="400" height="20" fill="#8B4513" stroke="#654321" strokeWidth="2" />
              <rect x="0" y="480" width="400" height="5" fill="#D2B48C" />
              
              {/* Hand positions on floor */}
              <motion.circle
                cx="140"
                cy="475"
                r="8"
                fill="#FFE4B5"
                stroke="#E6D3A3"
                strokeWidth="2"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.circle
                cx="260"
                cy="475"
                r="8"
                fill="#FFE4B5"
                stroke="#E6D3A3"
                strokeWidth="2"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </g>
          )}

          {/* Human Body with detailed anatomy */}
          <g transform={`translate(${200 + animationStyle.body.y}, ${animationStyle.body.prone ? 350 + animationStyle.body.y : 50 + animationStyle.body.y}) rotate(${animationStyle.body.prone ? 90 : 0})`}>
            {/* Head */}
            <motion.circle
              cx="0"
              cy="0"
              r="25"
              fill="url(#skinGradient)"
              stroke="#E6D3A3"
              strokeWidth="2"
              animate={{ rotate: animationStyle.body.rotate }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            
            {/* Face features */}
            <circle cx="-8" cy="-5" r="2" fill="#2F4F4F" />
            <circle cx="8" cy="-5" r="2" fill="#2F4F4F" />
            <path d="M -5 5 Q 0 8 5 5" stroke="#2F4F4F" strokeWidth="1.5" fill="none" />
            
            {/* Neck */}
            <motion.rect
              x="-8"
              y="25"
              width="16"
              height="12"
              fill="url(#skinGradient)"
              stroke="#E6D3A3"
              strokeWidth="1"
              rx="3"
              animate={{ rotate: animationStyle.body.rotate }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            
            {/* Torso */}
            <motion.rect
              x="-20"
              y="37"
              width="40"
              height="80"
              fill="url(#skinGradient)"
              stroke="#E6D3A3"
              strokeWidth="2"
              rx="8"
              animate={{ rotate: animationStyle.body.rotate }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            
            {/* Muscle highlights */}
            {showMuscles && exercise.muscle === 'chest' && (
              <motion.rect
                x="-18"
                y="45"
                width="36"
                height="35"
                fill="url(#muscleGradient)"
                rx="8"
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}
            
            {showMuscles && exercise.muscle === 'back' && (
              <motion.rect
                x="-18"
                y="45"
                width="36"
                height="60"
                fill="url(#muscleGradient)"
                rx="8"
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}
            
            {/* Left Arm with joints */}
            <g transform={`rotate(${animationStyle.leftArm.shoulderRotate})`}>
              {/* Upper arm */}
              <motion.rect
                x="-35"
                y="45"
                width="15"
                height="35"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="7"
                animate={{ rotate: animationStyle.leftArm.elbowRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Forearm */}
              <motion.rect
                x="-40"
                y="80"
                width="12"
                height="30"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="6"
                animate={{ rotate: animationStyle.leftArm.elbowRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Hand */}
              <motion.circle
                cx="-40"
                cy="110"
                r="8"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1"
                animate={{ rotate: animationStyle.leftArm.elbowRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
            
            {/* Right Arm with joints */}
            <g transform={`rotate(${animationStyle.rightArm.shoulderRotate})`}>
              {/* Upper arm */}
              <motion.rect
                x="20"
                y="45"
                width="15"
                height="35"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="7"
                animate={{ rotate: animationStyle.rightArm.elbowRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Forearm */}
              <motion.rect
                x="28"
                y="80"
                width="12"
                height="30"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="6"
                animate={{ rotate: animationStyle.rightArm.elbowRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Hand */}
              <motion.circle
                cx="34"
                cy="110"
                r="8"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1"
                animate={{ rotate: animationStyle.rightArm.elbowRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
            
            {/* Left Leg with joints */}
            <g transform={`rotate(${animationStyle.leftLeg.hipRotate})`}>
              {/* Thigh */}
              <motion.rect
                x="-15"
                y="117"
                width="12"
                height="40"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="6"
                animate={{ rotate: animationStyle.leftLeg.kneeRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Shin */}
              <motion.rect
                x="-18"
                y="157"
                width="10"
                height="35"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="5"
                animate={{ rotate: animationStyle.leftLeg.ankleRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Foot */}
              <motion.ellipse
                cx="-18"
                cy="195"
                rx="12"
                ry="6"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1"
                animate={{ rotate: animationStyle.leftLeg.ankleRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
            
            {/* Right Leg with joints */}
            <g transform={`rotate(${animationStyle.rightLeg.hipRotate})`}>
              {/* Thigh */}
              <motion.rect
                x="3"
                y="117"
                width="12"
                height="40"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="6"
                animate={{ rotate: animationStyle.rightLeg.kneeRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Shin */}
              <motion.rect
                x="8"
                y="157"
                width="10"
                height="35"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1.5"
                rx="5"
                animate={{ rotate: animationStyle.rightLeg.ankleRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Foot */}
              <motion.ellipse
                cx="18"
                cy="195"
                rx="12"
                ry="6"
                fill="url(#skinGradient)"
                stroke="#E6D3A3"
                strokeWidth="1"
                animate={{ rotate: animationStyle.rightLeg.ankleRotate }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </g>
            
            {/* Additional muscle highlights */}
            {showMuscles && exercise.muscle === 'arms' && (
              <motion.g
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <rect x="-35" y="45" width="15" height="35" fill={muscleColor} opacity="0.7" rx="7" />
                <rect x="20" y="45" width="15" height="35" fill={muscleColor} opacity="0.7" rx="7" />
              </motion.g>
            )}
            
            {showMuscles && exercise.muscle === 'legs' && (
              <motion.g
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.02, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <rect x="-15" y="117" width="12" height="40" fill={muscleColor} opacity="0.7" rx="6" />
                <rect x="3" y="117" width="12" height="40" fill={muscleColor} opacity="0.7" rx="6" />
              </motion.g>
            )}
            
            {showMuscles && exercise.muscle === 'core' && (
              <motion.rect
                x="-18"
                y="65"
                width="36"
                height="40"
                fill={muscleColor}
                opacity="0.7"
                rx="8"
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}
          </g>
          
          {/* Equipment animations based on exercise */}
          {exerciseName.includes('press de banca') && (
            <motion.g
              animate={{
                y: animationStyle.leftArm.shoulderRotate === -60 ? 50 : 0
              }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            >
              {/* Barbell */}
              <rect x="90" y="190" width="220" height="6" fill="#696969" stroke="#2F4F4F" strokeWidth="2" rx="3" />
              <rect x="90" y="186" width="6" height="14" fill="#696969" />
              <rect x="304" y="186" width="6" height="14" fill="#696969" />
            </motion.g>
          )}
        </svg>
        
        {/* Breathing Indicator */}
        {showBreathing && (
          <motion.div
            animate={{
              scale: animationStyle.breathing === 'inhale' ? [1, 1.3, 1] : 
                     animationStyle.breathing === 'exhale' ? [1, 0.7, 1] : [1, 1, 1],
              opacity: [0.6, 0.9, 0.6]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold"
          >
            {animationStyle.breathing === 'inhale' && 'INHALAR'}
            {animationStyle.breathing === 'exhale' && 'EXHALAR'}
            {animationStyle.breathing === 'hold' && 'MANTENER'}
          </motion.div>
        )}
        
        {/* Exercise name indicator */}
        <div className="absolute top-4 left-4 bg-mint-green text-white px-3 py-1 rounded-full text-sm font-semibold">
          {exercise.name}
        </div>
        
        {/* Exercise step indicator */}
        <div className="absolute bottom-4 left-4 bg-charcoal text-white px-3 py-1 rounded-full text-sm font-semibold">
          Paso {currentStep + 1} de 4
        </div>
        
        {/* Muscle group indicator */}
        <div className="absolute bottom-4 right-4 bg-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
          {exercise.muscle.toUpperCase()}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-medium">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-charcoal mb-2">
          Animación del Ejercicio
        </h3>
        <p className="text-gray-600">
          Observa la técnica correcta en tiempo real
        </p>
      </div>

      {/* Animation Controls */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className={`p-3 rounded-xl font-semibold flex items-center space-x-2 ${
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
            setCurrentStep(0)
          }}
          className="p-3 rounded-xl font-semibold bg-gray-500 text-white flex items-center space-x-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Reiniciar</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowBreathing(!showBreathing)}
          className={`p-3 rounded-xl font-semibold flex items-center space-x-2 ${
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
          className={`p-3 rounded-xl font-semibold flex items-center space-x-2 ${
            showMuscles 
              ? 'bg-purple-500 text-white' 
              : 'bg-gray-300 text-gray-600'
          }`}
        >
          <Target className="w-5 h-5" />
          <span>Músculos</span>
        </motion.button>
      </div>

      {/* Human Figure Animation */}
      <div className="mb-8">
        {renderHumanFigure()}
      </div>

      {/* Current Instruction */}
      <div className="bg-gradient-to-r from-mint-green/10 to-orange/10 rounded-xl p-6 mb-6">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-mint-green rounded-lg flex items-center justify-center text-white font-bold">
            {currentStep + 1}
          </div>
          <h4 className="text-lg font-semibold text-charcoal">
            Paso {currentStep + 1}
          </h4>
        </div>
        <p className="text-gray-700 leading-relaxed">
          {exercise.instructions[currentStep]}
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Progreso de la animación</span>
          <span>{currentStep + 1} / {exercise.instructions.length}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-mint-green to-orange h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ 
              width: `${((currentStep + 1) / exercise.instructions.length) * 100}%` 
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Muscle Target Indicator */}
      <div className="mt-6 p-4 bg-light-gray rounded-xl">
        <div className="flex items-center space-x-3">
          <Target className="w-6 h-6 text-mint-green" />
          <div>
            <h5 className="font-semibold text-charcoal">Músculo Principal</h5>
            <p className="text-gray-600 capitalize">{exercise.muscle}</p>
          </div>
          <div 
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: getMuscleColor(exercise.muscle) }}
          />
        </div>
      </div>

      {/* Tips */}
      <div className="mt-6 p-4 bg-gradient-to-r from-orange/10 to-mint-green/10 rounded-xl">
        <h5 className="font-semibold text-charcoal mb-2">💡 Consejos Técnicos</h5>
        <ul className="space-y-1 text-sm text-gray-700">
          <li>• Mantén la espalda recta durante todo el movimiento</li>
          <li>• Controla la velocidad, especialmente en la fase excéntrica</li>
          <li>• Respira correctamente: exhala en el esfuerzo, inhala en la relajación</li>
          <li>• Si sientes dolor, reduce el peso o detén el ejercicio</li>
        </ul>
      </div>
    </div>
  )
}

export default ExerciseAnimation
