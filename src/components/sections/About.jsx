import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { Tag } from 'antd'
import { MapPin, Mail, Phone, Calendar } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import FadeInSection from '../animations/FadeInSection.jsx'
import { personalInfo, stats } from '../../data/portfolioData.js'

const StatCard = ({ stat, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })
  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center p-5 rounded-2xl glass border"
      style={{ borderColor: 'rgba(108,99,255,0.15)' }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ borderColor: 'rgba(108,99,255,0.4)', scale: 1.03 }}
    >
      <div className="text-3xl font-bold gradient-text" style={{ fontFamily: 'Syne' }}>
        {inView ? (
          <CountUp end={stat.value} duration={2} suffix={stat.suffix} />
        ) : (
          '0'
        )}
      </div>
      <div className="text-xs mt-1 text-center" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
        {stat.label}
      </div>
    </motion.div>
  )
}

const About = () => {
  const infos = [
    { icon: MapPin, label: personalInfo.location },
    { icon: Mail, label: personalInfo.email },
    { icon: Phone, label: personalInfo.phone },
    { icon: Calendar, label: '1+ Year Experience' },
  ]

  return (
    <section id="about" className="section-padding" style={{ background: '#060612' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle label="Who Am I" title="About Me" subtitle="A passionate Full Stack Engineer crafting digital experiences" />

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Visual */}
          <FadeInSection direction="left">
            <div className="relative">
              {/* Main card */}
              <div
                className="relative p-8 rounded-3xl overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #111128, #0d0d1f)', border: '1px solid rgba(108,99,255,0.15)' }}
              >
                {/* Glow effect */}
                <div
                  className="absolute -top-20 -left-20 w-60 h-60 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)', filter: 'blur(30px)' }}
                />

                {/* Avatar */}
                <div className="flex items-center gap-5 mb-7">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #6c63ff22, #00d4ff22)',
                      border: '2px solid rgba(108,99,255,0.3)',
                      color: '#6c63ff', fontFamily: 'Syne',
                    }}
                  >
                    AK
                  </div>
                  <div>
                    <h3 className="text-lg font-bold" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>Arun K</h3>
                    <p className="text-sm" style={{ color: '#6c63ff', fontFamily: 'JetBrains Mono' }}>Full Stack Engineer</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: '#22c55e' }}
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      <span className="text-xs" style={{ color: '#22c55e', fontFamily: 'JetBrains Mono' }}>
                        Available for hire
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info items */}
                <div className="grid grid-cols-1 gap-3">
                  {infos.map(({ icon: Icon, label }, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.03)' }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(108,99,255,0.15)' }}
                      >
                        <Icon size={14} color="#6c63ff" />
                      </div>
                      <span className="text-sm" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>{label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                {stats.map((stat, i) => (
                  <StatCard key={i} stat={stat} index={i} />
                ))}
              </div>
            </div>
          </FadeInSection>

          {/* Right: Text */}
          <FadeInSection direction="right">
            <div>
              <h3 className="text-2xl font-bold mb-5" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
                Building the{' '}
                <span className="gradient-text">Future Web</span>
              </h3>
              <p className="text-base leading-relaxed mb-6" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
                {personalInfo.about}
              </p>

              {/* Highlights */}
              <div className="space-y-4 mb-8">
                {[
                  { title: 'Frontend Expertise', desc: 'React.js, TypeScript, Tailwind CSS, Ant Design with pixel-perfect UI implementation.' },
                  { title: 'Backend Proficiency', desc: 'Node.js, Express.js, FastAPI — building RESTful APIs and WebSocket real-time systems.' },
                  { title: 'DevOps & Database', desc: 'Docker, PostgreSQL, MongoDB — scalable deployments and optimized database workflows.' },
                ].map(({ title, desc }, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-4 p-4 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(108,99,255,0.08)' }}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    whileHover={{ borderColor: 'rgba(108,99,255,0.2)' }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `linear-gradient(135deg, #6c63ff22, #00d4ff22)`, border: '1px solid rgba(108,99,255,0.2)' }}
                    >
                      <span className="text-xs font-bold gradient-text" style={{ fontFamily: 'Syne' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-1" style={{ color: '#e2e2f0', fontFamily: 'Syne' }}>{title}</h4>
                      <p className="text-sm" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Core tech tags */}
              <div className="flex flex-wrap gap-2">
                {['React.js', 'Node.js', 'FastAPI', 'PostgreSQL', 'Docker', 'TypeScript'].map((tech) => (
                  <Tag
                    key={tech}
                    style={{
                      background: 'rgba(108,99,255,0.1)',
                      border: '1px solid rgba(108,99,255,0.25)',
                      color: '#6c63ff',
                      borderRadius: 8,
                      padding: '3px 10px',
                    }}
                  >
                    {tech}
                  </Tag>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}

export default About
