import React from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa'
import { ArrowRight, Eye } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData.js'
import profile from '../../assets/image/profile.jpeg'
import { useNavigate } from 'react-router-dom';
const FloatingShape = ({ size, x, y, color, delay, duration }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ width: size, height: size, background: color, left: x, top: y, filter: 'blur(1px)' }}
    animate={{ y: [0, -25, 0], x: [0, 10, 0], opacity: [0.3, 0.7, 0.3] }}
    transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
  />
)
const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const navigate = useNavigate();
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  }
  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] } },
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-24 flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #060612 0%, #0a0a20 50%, #060612 100%)' }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(108,99,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient glow blobs */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)',
          top: '-10%', left: '-5%', filter: 'blur(40px)',
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)',
          bottom: '0%', right: '5%', filter: 'blur(40px)',
        }}
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating particles */}
      {[
        { size: 6, x: '10%', y: '20%', color: 'rgba(108,99,255,0.6)', delay: 0, duration: 5 },
        { size: 8, x: '80%', y: '15%', color: 'rgba(0,212,255,0.5)', delay: 1, duration: 7 },
        { size: 4, x: '60%', y: '70%', color: 'rgba(255,101,132,0.5)', delay: 2, duration: 6 },
        { size: 10, x: '25%', y: '75%', color: 'rgba(108,99,255,0.4)', delay: 0.5, duration: 8 },
        { size: 5, x: '90%', y: '50%', color: 'rgba(0,212,255,0.4)', delay: 1.5, duration: 5.5 },
        { size: 7, x: '45%', y: '30%', color: 'rgba(255,101,132,0.35)', delay: 0.8, duration: 6.5 },
      ].map((p, i) => (
        <FloatingShape key={i} {...p} />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <motion.div variants={container} initial="hidden" animate="visible">
            {/* Badge */}
            <motion.div variants={item} className="inline-flex items-center gap-2 mb-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border">
                <motion.span
                  className="w-2 h-2 rounded-full"
                  style={{ background: '#22c55e' }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                  Available for Work
                </span>
              </div>
            </motion.div>

            {/* Greeting */}
            <motion.p variants={item} className="text-base mb-2" style={{ color: '#6c63ff', fontFamily: 'JetBrains Mono' }}>
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={item}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 leading-none"
              animate={{
                opacity: [0.9, 1, 0.9],
                scale: [1, 1.03, 1]
              }}
              style={{ fontFamily: 'Syne', color: '#e2e2f0' }}
            >
              Arun{' '}
              <span className="gradient-text">K</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div variants={item} className="text-xl md:text-2xl mb-6 h-8" style={{ fontFamily: 'DM Sans', color: '#7a7a9d' }}>
              <TypeAnimation
                sequence={[
                  'Full Stack Engineer',
                  2000,
                  'React.js Developer',
                  2000,
                  'FastAPI Developer',
                  2000,
                  'Node.js Developer',
                  2000,
                ]}
                wrapper="span"
                speed={65}
                deletionSpeed={45}
                cursor={true}
                repeat={Infinity}
                style={{ color: '#00d4ff' }}
              />
            </motion.div>

            {/* About blurb */}
            <motion.p variants={item} className="text-base leading-relaxed mb-8 max-w-lg" style={{ color: '#7a7a9d' }}>
              Building scalable web applications with React.js, Node.js, FastAPI, and PostgreSQL.
              Passionate about clean code, performance, and great user experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
              <motion.a
                href="/resume.pdf"
                download="Arun_K_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-medium"
                style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', fontFamily: 'DM Sans', textDecoration: 'none' }}
                whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(108,99,255,0.5)' }}
                whileTap={{ scale: 0.97 }}
              >
                <FaDownload size={14} /> Download CV
              </motion.a>

              <motion.button
                onClick={() => navigate('/projects')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border"
                style={{ borderColor: '#6c63ff', color: '#6c63ff', fontFamily: 'DM Sans', background: 'rgba(108,99,255,0.08)' }}
                whileHover={{ scale: 1.04, background: 'rgba(108,99,255,0.15)' }}
                whileTap={{ scale: 0.97 }}
              >
                <Eye size={14} /> View Projects
              </motion.button>

              <motion.button
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium"
                style={{ color: '#7a7a9d', fontFamily: 'DM Sans', background: 'rgba(255,255,255,0.04)', border: '1px solid #1e1e3a' }}
                whileHover={{ scale: 1.04, color: '#e2e2f0' }}
                whileTap={{ scale: 0.97 }}
              >
                Contact Me <ArrowRight size={14} />
              </motion.button>
            </motion.div>

            {/* Social icons */}
            <motion.div variants={item} className="flex items-center gap-4">
              {[
                { icon: FaGithub, href: personalInfo.github, color: '#7a7a9d' },
                { icon: FaLinkedin, href: personalInfo.linkedin, color: '#0A66C2' },
                { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, color: '#ff6584' },
              ].map(({ icon: Icon, href, color }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #1e1e3a' }}
                  whileHover={{
                    scale: 1.15,
                    borderColor: color,
                    color,
                    boxShadow: `0 0 20px ${color}40`
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon size={16} color={color} />
                </motion.a>
              ))}
              <div className="h-px flex-1 max-w-20" style={{ background: '#1e1e3a' }} />
              <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                @arun-k
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Profile image */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <div className="relative">
              {/* Spinning gradient ring */}
              <motion.div
                className="absolute inset-[-10px] rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #6c63ff, #00d4ff, #ff6584, #6c63ff)',
                  filter: 'blur(2px)',
                  opacity: 0.7,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              />

              {/* Profile container */}
              <motion.div
                className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden"
                style={{
                  // borderColor: '#23e0cd',
                  background: 'linear-gradient(135deg, #140f2d 0%, #1f1147 50%, #0b0b1f 100%)'
                }}
                animate={{
                  y: [0, -12, 0],
                  opacity: [0.9, 1, 0.9],
                  scale: [1, 1.03, 1]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Profile photo — place your photo at /public/profile.jpg */}
                  <img src={profile} alt="Arun K" className="w-full h-full object-cover" />
                : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #111128, #1a1a35)' }}
                  >
                    <motion.div
                      className="w-28 h-28 rounded-full mb-4 flex items-center justify-center text-5xl font-bold"
                      style={{
                        background: 'linear-gradient(135deg, #6c63ff22, #00d4ff22)',
                        border: '2px solid rgba(108,99,255,0.3)',
                        fontFamily: 'Syne',
                        color: '#6c63ff',
                      }}
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      AK
                    </motion.div>
                    <p className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                      Full Stack Engineer
                    </p>
                  </div>
                )
              </motion.div>

              {/* Tech badges floating around */}
              {[
                { label: 'React', icon: '⚛', x: '-15%', y: '10%', color: '#61DAFB' },
                { label: 'FastAPI', icon: '⚡', x: '90%', y: '20%', color: '#009688' },
                { label: 'Docker', icon: '🐳', x: '-20%', y: '70%', color: '#2496ED' },
                { label: 'Node.js', icon: '🟢', x: '88%', y: '72%', color: '#339933' },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium glass"
                  style={{ left: badge.x, top: badge.y, color: badge.color, border: `1px solid ${badge.color}30`, fontFamily: 'JetBrains Mono' }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + i * 0.7, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span>{badge.icon}</span>
                  {badge.label}
                </motion.div>
              ))}

              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center px-5 py-3 rounded-2xl glass border text-center"
                style={{ borderColor: 'rgba(108,99,255,0.2)', minWidth: 140 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <span className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Syne' }}>1+</span>
                <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>Years Exp.</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
            Scroll
          </span>
          <div
            className="w-0.5 h-10 rounded-full"
            style={{ background: 'linear-gradient(to bottom, #6c63ff, transparent)' }}
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
