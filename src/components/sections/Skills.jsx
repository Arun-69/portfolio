import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Tag } from 'antd'
import { X, Layers } from 'lucide-react'
import {
  SiReact, SiJavascript, SiTypescript, SiHtml5, 
  SiTailwindcss, SiBootstrap, SiAntdesign,
  SiNodedotjs, SiExpress, SiFastapi,
  SiPostgresql, SiMongodb, SiMysql,
  SiGit, SiGithub, SiDocker, SiPostman,
  SiJsonwebtokens, SiSocketdotio
} from 'react-icons/si'
import { FaShieldAlt, FaKey, FaPlug } from 'react-icons/fa'
import SectionTitle from '../common/SectionTitle.jsx'
import { skills } from '../../data/portfolioData.js'

const iconMap = {
  SiReact, SiJavascript, SiTypescript, SiHtml5,
  SiTailwindcss, SiBootstrap, SiAntdesign,
  SiNodedotjs, SiExpress, SiFastapi,
  SiPostgresql, SiMongodb, SiMysql,
  SiGit, SiGithub, SiDocker, SiPostman,
  SiJsonwebtokens, SiSocketdotio,
  SiShield: FaShieldAlt, SiOauth: FaKey, SiOpenapi: FaPlug,
}

const categoryColors = {
  Frontend: { from: '#6c63ff', to: '#a78bfa', tag: 'rgba(108,99,255,0.15)', tagText: '#a78bfa' },
  Backend:  { from: '#00d4ff', to: '#06b6d4', tag: 'rgba(0,212,255,0.15)',   tagText: '#00d4ff' },
  Database: { from: '#22c55e', to: '#16a34a', tag: 'rgba(34,197,94,0.15)',   tagText: '#22c55e' },
  Tools:    { from: '#f59e0b', to: '#d97706', tag: 'rgba(245,158,11,0.15)',   tagText: '#f59e0b' },
  Concepts: { from: '#ff6584', to: '#e11d48', tag: 'rgba(255,101,132,0.15)', tagText: '#ff6584' },
}

/* ── Skill Detail Popup ─────────────────────────────────── */
const SkillPopup = ({ skill, color, category, onClose }) => {
  const IconComponent = iconMap[skill.icon]

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-sm rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #111128, #0d0d1f)',
            border: `1px solid ${color}40`,
            boxShadow: `0 40px 80px rgba(0,0,0,0.6), 0 0 60px ${color}15`,
          }}
          initial={{ scale: 0.7, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Top glow strip */}
          <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${color}, ${color}44)` }} />

          {/* Ambient glow */}
          <div
            className="absolute top-0 left-0 w-full h-40 pointer-events-none"
            style={{ background: `radial-gradient(ellipse at 50% 0%, ${color}18 0%, transparent 70%)` }}
          />

          <div className="relative z-10 p-8">
            {/* Close */}
            <motion.button
              className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              whileHover={{ scale: 1.15, background: 'rgba(255,255,255,0.12)' }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
            >
              <X size={14} color="#7a7a9d" />
            </motion.button>

            {/* Icon */}
            <motion.div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5 mx-auto"
              style={{ background: `${color}18`, border: `2px solid ${color}35` }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              {IconComponent
                ? <IconComponent size={38} color={color} />
                : <span className="text-3xl font-bold" style={{ color }}>{skill.name[0]}</span>
              }
            </motion.div>

            {/* Name */}
            <h3 className="text-xl font-bold text-center mb-1" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
              {skill.name}
            </h3>

            {/* Category tag */}
            <div className="flex justify-center mb-5">
              <span
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  background: `${color}15`,
                  border: `1px solid ${color}30`,
                  color,
                  fontFamily: 'JetBrains Mono',
                }}
              >
                {category}
              </span>
            </div>

            {/* Proficiency bar */}
            {/* <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>Proficiency</span>
                <span className="text-xs font-bold" style={{ color, fontFamily: 'JetBrains Mono' }}>{skill.level}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${color}, ${color}88)`, boxShadow: `0 0 10px ${color}60` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
                />
              </div>
            </div> */}

            {/* Divider */}
            <div className="h-px mb-5" style={{ background: `linear-gradient(90deg, ${color}30, transparent)` }} />

            {/* Description */}
            <div className="flex gap-3">
              <div className="w-5 h-5 mt-0.5 flex-shrink-0">
                <Layers size={16} color={color} />
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#9a9ab8', fontFamily: 'DM Sans' }}>
                {skill.desc || 'A core technology used in building modern, scalable web applications.'}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ── Skill Card ─────────────────────────────────────────── */
const SkillCard = ({ skill, color, delay, category }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const IconComponent = iconMap[skill.icon]
  const [hovered, setHovered] = useState(false)
  const [popupOpen, setPopupOpen] = useState(false)

  return (
    <>
      <motion.div
        ref={ref}
        className="relative p-4 rounded-2xl group cursor-pointer overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.05)',
        }}
        initial={{ opacity: 0, y: 30, scale: 0.92 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ delay, duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
        whileHover={{
          borderColor: `${color}50`,
          background: `${color}0a`,
          y: -6,
          boxShadow: `0 16px 40px ${color}20`,
          scale: 1.02,
        }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={() => setPopupOpen(true)}
      >
        {/* Shimmer */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '200%', opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              style={{ background: `linear-gradient(105deg, transparent 40%, ${color}18 50%, transparent 60%)` }}
            />
          )}
        </AnimatePresence>

        {/* Icon + Name */}
        <div className="flex items-center gap-3 relative z-10">
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${color}18`, border: `1px solid ${color}35` }}
            animate={hovered ? { rotate: [0, -8, 8, 0], scale: 1.15 } : { rotate: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {IconComponent
              ? <IconComponent size={20} color={color} />
              : <span className="text-sm font-bold" style={{ color }}>{skill.name[0]}</span>
            }
          </motion.div>

          <span className="text-sm font-medium flex-1" style={{ color: '#e2e2f0', fontFamily: 'DM Sans' }}>
            {skill.name}
          </span>

          {/* Glowing dot */}
          <motion.div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: color, boxShadow: `0 0 6px ${color}` }}
            animate={hovered ? { scale: [1, 1.8, 1], opacity: [0.8, 1, 0.8] } : { scale: 1 }}
            transition={{ duration: 0.8, repeat: hovered ? Infinity : 0 }}
          />
        </div>

        {/* Hover hint */}
        <AnimatePresence>
          {hovered && (
            <motion.p
              className="text-xs mt-2 ml-13 relative z-10"
              style={{ color: `${color}99`, fontFamily: 'DM Sans', marginLeft: 52 }}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              Click to learn more →
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Popup */}
      {popupOpen && (
        <SkillPopup
          skill={skill}
          color={color}
          category={category}
          onClose={() => setPopupOpen(false)}
        />
      )}
    </>
  )
}

/* ── Main Skills Section ────────────────────────────────── */
const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const categories = ['All', ...Object.keys(skills)]

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060612 0%, #0a0a1e 100%)' }}
    >
      <motion.div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)', filter: 'blur(50px)' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          label="Tech Arsenal"
          title="Skills & Technologies"
          subtitle="Click any skill to learn more about my experience with it"
        />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat, idx) => {
            const isActive = activeCategory === cat
            const colors = categoryColors[cat]
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-5 py-2 rounded-xl text-sm font-medium relative overflow-hidden"
                style={{
                  background: isActive
                    ? colors ? `linear-gradient(135deg, ${colors.from}22, ${colors.to}22)` : 'rgba(108,99,255,0.15)'
                    : 'rgba(255,255,255,0.03)',
                  border: isActive
                    ? `1px solid ${colors ? colors.from + '50' : '#6c63ff50'}`
                    : '1px solid rgba(255,255,255,0.06)',
                  color: isActive ? (colors ? colors.from : '#6c63ff') : '#7a7a9d',
                  fontFamily: 'DM Sans',
                }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    layoutId="activeTab"
                    style={{ background: colors ? `${colors.from}10` : 'rgba(108,99,255,0.1)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            )
          })}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          {Object.entries(skills).map(([category, skillList]) => {
            if (activeCategory !== 'All' && activeCategory !== category) return null
            const colors = categoryColors[category]
            return (
              <motion.div
                key={category}
                className="mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <motion.div
                    className="h-6 w-1 rounded-full"
                    style={{ background: `linear-gradient(to bottom, ${colors.from}, ${colors.to})` }}
                    animate={{ scaleY: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <h3 className="text-sm font-semibold tracking-wider uppercase" style={{ color: colors.from, fontFamily: 'Syne' }}>
                    {category}
                  </h3>
                  <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${colors.from}30, transparent)` }} />
                  <Tag
                    style={{
                      background: colors.tag,
                      border: `1px solid ${colors.from}30`,
                      color: colors.tagText,
                      fontFamily: 'JetBrains Mono',
                      fontSize: 10,
                      borderRadius: 6,
                    }}
                  >
                    {skillList.length} skills
                  </Tag>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {skillList.map((skill, i) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      color={colors.from}
                      delay={i * 0.07}
                      category={category}
                    />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Skills
