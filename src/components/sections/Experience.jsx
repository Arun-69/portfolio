import React from 'react'
import { motion } from 'framer-motion'
import { Timeline, Tag } from 'antd'
import { Briefcase, MapPin, Calendar, CheckCircle } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import FadeInSection from '../animations/FadeInSection.jsx'
import { experience } from '../../data/portfolioData.js'

const ExperienceCard = ({ exp, index }) => {
  return (
    <motion.div
      className="relative p-7 rounded-3xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(17,17,40,0.8), rgba(13,13,31,0.9))',
        border: '1px solid rgba(108,99,255,0.15)',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ borderColor: 'rgba(108,99,255,0.35)', boxShadow: '0 20px 60px rgba(108,99,255,0.1)' }}
    >
      {/* Glow */}
      <div
        className="absolute -top-20 -right-20 w-52 h-52 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${exp.color}18 0%, transparent 70%)`, filter: 'blur(30px)' }}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${exp.color}22, ${exp.color}11)`,
              border: `2px solid ${exp.color}30`,
            }}
          >
            <Briefcase size={22} color={exp.color} />
          </div>
          <div>
            <h3 className="text-xl font-bold" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
              {exp.role}
            </h3>
            <p className="text-base font-semibold" style={{ color: exp.color, fontFamily: 'DM Sans' }}>
              {exp.company}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-1.5">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} color="#7a7a9d" />
            <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
              {exp.period}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={13} color="#7a7a9d" />
            <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
              {exp.location}
            </span>
          </div>
          <Tag
            style={{
              background: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.3)',
              color: '#22c55e',
              fontFamily: 'JetBrains Mono',
              fontSize: 10,
              borderRadius: 6,
              marginTop: 2,
            }}
          >
            ● {exp.type}
          </Tag>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px mb-6" style={{ background: 'rgba(108,99,255,0.1)' }} />

      {/* Responsibilities */}
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {exp.responsibilities.map((item, i) => (
          <motion.div
            key={i}
            className="flex gap-3 p-3 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.02)' }}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 + 0.3, duration: 0.4 }}
            viewport={{ once: true }}
          >
            <CheckCircle size={14} color={exp.color} className="flex-shrink-0 mt-0.5" />
            <span className="text-sm leading-relaxed" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
              {item}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2">
        {exp.tech.map((t) => (
          <Tag
            key={t}
            style={{
              background: `${exp.color}12`,
              border: `1px solid ${exp.color}25`,
              color: exp.color,
              fontFamily: 'JetBrains Mono',
              fontSize: 11,
              borderRadius: 8,
            }}
          >
            {t}
          </Tag>
        ))}
      </div>
    </motion.div>
  )
}

const Experience = () => {
  return (
    <section id="experience" className="section-padding" style={{ background: '#060612' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle label="Work History" title="Experience" subtitle="My professional journey and contributions" />

        <div className="max-w-4xl mx-auto">
          {/* Timeline label */}
          <FadeInSection>
            <div className="flex items-center gap-3 mb-8">
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: '#6c63ff', boxShadow: '0 0 10px rgba(108,99,255,0.6)' }}
              />
              <span className="text-xs tracking-widest uppercase" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                Professional Experience Timeline
              </span>
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(108,99,255,0.3), transparent)' }} />
            </div>
          </FadeInSection>

          {/* Ant Design Timeline */}
          <Timeline
            mode="left"
            items={experience.map((exp) => ({
              dot: (
                <motion.div
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: exp.color, background: '#060612' }}
                  animate={{ boxShadow: [`0 0 0 0 ${exp.color}40`, `0 0 0 8px transparent`] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: exp.color }} />
                </motion.div>
              ),
              color: exp.color,
              children: (
                <div className="pl-2 pb-8">
                  <ExperienceCard exp={exp} index={0} />
                </div>
              ),
            }))}
          />

          {/* Currently working badge */}
          <FadeInSection delay={0.3}>
            <div
              className="flex items-center justify-center gap-3 p-4 rounded-2xl glass border"
              style={{ borderColor: 'rgba(34,197,94,0.2)' }}
            >
              <motion.div
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: '#22c55e' }}
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
                Currently working at{' '}
                <span className="font-semibold" style={{ color: '#22c55e' }}>Cloud Garage LPP</span>
              </span>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}

export default Experience
