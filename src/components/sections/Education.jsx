import React from 'react'
import { motion } from 'framer-motion'
import { Tag } from 'antd'
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import FadeInSection from '../animations/FadeInSection.jsx'
import { education } from '../../data/portfolioData.js'

const Education = () => {
  return (
    <section id="education" className="section-padding" style={{ background: '#060612' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle label="Academic Background" title="Education" subtitle="My academic foundation" />

        <div className="max-w-2xl mx-auto">
          {education.map((edu, i) => (
            <FadeInSection key={edu.id} delay={i * 0.1} direction="scale">
              <motion.div
                className="relative p-8 rounded-3xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(17,17,40,0.9), rgba(13,13,31,0.95))',
                  border: '1px solid rgba(108,99,255,0.15)',
                }}
                whileHover={{ borderColor: 'rgba(108,99,255,0.35)', boxShadow: '0 20px 60px rgba(108,99,255,0.1)' }}
              >
                {/* Background glow */}
                <div
                  className="absolute -top-20 -left-20 w-64 h-64 rounded-full pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${edu.color}12 0%, transparent 70%)`, filter: 'blur(30px)' }}
                />

                {/* Top gradient strip */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl"
                  style={{ background: `linear-gradient(90deg, ${edu.color}, #00d4ff)` }}
                />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start gap-5 mb-6">
                    <motion.div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${edu.color}22, ${edu.color}11)`,
                        border: `2px solid ${edu.color}30`,
                      }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <GraduationCap size={28} color={edu.color} />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 leading-snug" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
                        {edu.degree}
                      </h3>
                      <p className="text-base font-semibold" style={{ color: edu.color, fontFamily: 'DM Sans' }}>
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { icon: MapPin, label: edu.location },
                      { icon: Calendar, label: edu.period },
                      { icon: Award, label: edu.grade },
                    ].map(({ icon: Icon, label }, j) => (
                      <motion.div
                        key={j}
                        className="flex items-center gap-2.5 p-3 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.02)' }}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.1 + 0.3 }}
                        viewport={{ once: true }}
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: `${edu.color}18` }}
                        >
                          <Icon size={13} color={edu.color} />
                        </div>
                        <span className="text-sm" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>{label}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Core subjects */}
                  <div>
                    <p className="text-xs mb-3 uppercase tracking-wider" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                      Core Subjects
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Data Structures', 'Algorithms', 'DBMS', 'OS', 'Computer Networks', 'Software Engineering'].map((sub) => (
                        <Tag
                          key={sub}
                          style={{
                            background: `${edu.color}10`,
                            border: `1px solid ${edu.color}25`,
                            color: edu.color,
                            fontFamily: 'JetBrains Mono',
                            fontSize: 10,
                            borderRadius: 6,
                          }}
                        >
                          {sub}
                        </Tag>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
