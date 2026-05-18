import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const SectionTitle = ({ label, title, subtitle, align = 'center' }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <div ref={ref} className={`mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <motion.span
        className="inline-block text-xs tracking-[0.35em] uppercase mb-3 font-mono"
        style={{ color: '#6c63ff', fontFamily: 'JetBrains Mono' }}
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {label}
      </motion.span>

      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-4"
        style={{ fontFamily: 'Syne', color: '#e2e2f0' }}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title.split(' ').map((word, i) => (
          <span key={i}>
            {i === title.split(' ').length - 1 ? (
              <span className="gradient-text">{word} </span>
            ) : (
              word + ' '
            )}
          </span>
        ))}
      </motion.h2>

      {subtitle && (
        <motion.p
          className="text-base max-w-xl mx-auto"
          style={{ color: '#7a7a9d' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        className={`h-[2px] w-16 mt-5 rounded-full ${align === 'center' ? 'mx-auto' : ''}`}
        style={{ background: 'linear-gradient(90deg, #6c63ff, #00d4ff)' }}
        initial={{ width: 0 }}
        animate={inView ? { width: 64 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
      />
    </div>
  )
}

export default SectionTitle
