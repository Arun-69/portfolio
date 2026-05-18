import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
  let current = 0

  const interval = setInterval(() => {
    current += 1

    setProgress(current)

    if (current >= 100) {
      clearInterval(interval)

      setTimeout(() => setShow(false), 400)
      setTimeout(onComplete, 900)
    }
  }, 25)

  return () => clearInterval(interval)
}, [])
  const letters = 'ARUN K'.split('')

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: '#060612' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Animated background orbs */}
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)',
              top: '10%',
              left: '20%',
              filter: 'blur(60px)',
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)',
              bottom: '10%',
              right: '20%',
              filter: 'blur(60px)',
            }}
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(108,99,255,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(108,99,255,0.5) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />

          {/* Logo / Name */}
          <div className="relative flex flex-col items-center gap-6">
            {/* Animated bracket logo */}
            <motion.div
              className="relative flex items-center justify-center w-20 h-20 mb-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{
                  border: '2px solid transparent',
                  background: 'linear-gradient(#060612, #060612) padding-box, linear-gradient(135deg, #6c63ff, #00d4ff) border-box',
                }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <span
                className="text-2xl font-bold z-10"
                style={{ fontFamily: 'Syne', background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                AK
              </span>
            </motion.div>

            {/* Animated name letters */}
            <div className="flex gap-1 overflow-hidden">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  className="text-5xl font-bold tracking-widest"
                  style={{ fontFamily: 'Syne', color: '#e2e2f0' }}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </div>

            {/* Role text */}
            <motion.p
              className="text-sm tracking-[0.4em] uppercase"
              style={{ color: '#6c63ff', fontFamily: 'JetBrains Mono' }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              Full Stack Engineer
            </motion.p>

            {/* Progress bar */}
            <motion.div
              className="w-64 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <div className="flex justify-between mb-2">
                <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                  Loading...
                </span>
                <span className="text-xs" style={{ color: '#6c63ff', fontFamily: 'JetBrains Mono' }}>
                  {Math.min(Math.floor(progress), 100)}%
                </span>
              </div>
              <div className="h-[2px] w-full rounded-full" style={{ background: '#1e1e3a' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #6c63ff, #00d4ff)',
                    width: `${Math.min(progress, 100)}%`,
                    transition: 'width 0.1s ease',
                  }}
                />
              </div>
            </motion.div>

            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  background: i % 2 === 0 ? '#6c63ff' : '#00d4ff',
                  left: `${Math.random() * 300 - 150}px`,
                  top: `${Math.random() * 200 - 100}px`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoadingScreen
