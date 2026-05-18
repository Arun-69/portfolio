import React, { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Tag } from 'antd'
import { ExternalLink, Github, Calendar, User, ArrowUpRight, Code2, Zap, X, Monitor } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import { projects } from '../../data/portfolioData.js'

/* ── 3D Tilt Card ───────────────────────────────────────── */
const TiltCard = ({ children, className, style }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 25 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 25 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      className={className}
      style={{ ...style, rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  )
}

const statusConfig = {
  Active:    { color: '#22c55e', bg: 'rgba(34,197,94,0.12)',  dot: true },
  Completed: { color: '#00d4ff', bg: 'rgba(0,212,255,0.12)', dot: false },
}

/* ── Project Detail Popup ───────────────────────────────── */
const ProjectPopup = ({ project, onClose }) => {
  const [imgError, setImgError] = useState(false)
  const status = statusConfig[project.status] || statusConfig.Completed

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(12px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-2xl rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #111128, #0d0d1f)',
          border: `1px solid ${project.color}40`,
          boxShadow: `0 50px 100px rgba(0,0,0,0.7), 0 0 80px ${project.color}12`,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        initial={{ scale: 0.75, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top gradient strip */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />

        {/* Close button */}
        <motion.button
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.12)' }}
          whileHover={{ scale: 1.15, background: 'rgba(255,255,255,0.1)' }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
        >
          <X size={16} color="#e2e2f0" />
        </motion.button>

        {/* Screenshot / Preview area */}
        <div
          className="relative w-full overflow-hidden"
          style={{ height: '70vh', background: `linear-gradient(135deg, ${project.color}10, rgba(13,13,31,0.8))` }}
        >
          {/* Grid bg */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `linear-gradient(${project.color} 1px, transparent 1px), linear-gradient(90deg, ${project.color} 1px, transparent 1px)`,
              backgroundSize: '30px 30px',
            }}
          />

          {/* Browser chrome mockup */}
          <div className="absolute inset-4 rounded-xl overflow-hidden" style={{ border: `1px solid ${project.color}30`, background: '#0a0a1a' }}>
            {/* Browser bar */}
            <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: 'rgba(255,255,255,0.04)', borderBottom: `1px solid ${project.color}20` }}>
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ffbd2e' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
              <div className="flex-1 mx-3 px-3 py-0.5 rounded-md text-xs" style={{ background: 'rgba(255,255,255,0.05)', color: '#7a7a9d', fontFamily: 'JetBrains Mono', fontSize: 9 }}>
                {project.demo !== '#' ? project.demo : `localhost:3000/${project.title.toLowerCase().replace(/\s+/g, '-')}`}
              </div>
            </div>

            {/* Screenshot or placeholder */}
            {!imgError && project.screenshot ? (
              <img
                src={project.screenshot}
                alt={project.title}
                className="w-full h-full object-contain bg-black"
                style={{ height: 'calc(100% - 30px)' }}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full flex flex-col items-center justify-center" style={{ height: 'calc(100% - 30px)' }}>
                <Monitor size={32} color={`${project.color}60`} />
                <p className="text-xs mt-2" style={{ color: `${project.color}60`, fontFamily: 'JetBrains Mono' }}>
                  {project.title}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-7">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
                {project.title}
              </h2>
              <div className="flex items-center gap-3 text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                <div className="flex items-center gap-1"><User size={11} color={project.color} /> {project.client}</div>
                <span>|</span>
                <div className="flex items-center gap-1"><Calendar size={11} color={project.color} /> {project.period}</div>
              </div>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs flex-shrink-0"
              style={{ background: status.bg, color: status.color, fontFamily: 'JetBrains Mono' }}
            >
              {status.dot && (
                <motion.span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: status.color }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
              {project.status}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px mb-4" style={{ background: `linear-gradient(90deg, ${project.color}30, transparent)` }} />

          {/* Long description */}
          <p className="text-sm leading-relaxed mb-5" style={{ color: '#9a9ab8', fontFamily: 'DM Sans' }}>
            {project.longDesc}
          </p>

          {/* Key features */}
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: project.color, fontFamily: 'JetBrains Mono' }}>
              Key Features
            </p>
            <div className="grid grid-cols-2 gap-2">
              {project.features.map((f, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-2 p-2.5 rounded-xl"
                  style={{ background: `${project.color}08`, border: `1px solid ${project.color}20` }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Zap size={11} color={project.color} />
                  <span className="text-xs" style={{ color: '#9a9ab8', fontFamily: 'DM Sans' }}>{f}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: project.color, fontFamily: 'JetBrains Mono' }}>
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <Tag
                  key={t}
                  style={{
                    background: `${project.color}12`,
                    border: `1px solid ${project.color}25`,
                    color: project.color,
                    fontFamily: 'JetBrains Mono',
                    fontSize: 10,
                    borderRadius: 6,
                    margin: 0,
                  }}
                >
                  {t}
                </Tag>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <motion.a
              href={project.github}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium flex-1 justify-center"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#7a7a9d', fontFamily: 'DM Sans' }}
              whileHover={{ background: 'rgba(255,255,255,0.09)', color: '#e2e2f0', scale: 1.02 }}
            >
              <Github size={15} /> GitHub
            </motion.a>
            <motion.a
              href={project.demo}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium flex-1 justify-center"
              style={{ background: `${project.color}18`, border: `1px solid ${project.color}35`, color: project.color, fontFamily: 'DM Sans' }}
              whileHover={{ background: `${project.color}28`, scale: 1.02 }}
            >
              <ExternalLink size={15} /> Live Demo <ArrowUpRight size={13} />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Project Card ───────────────────────────────────────── */
const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false)
  const [popupOpen, setPopupOpen] = useState(false)
  const status = statusConfig[project.status] || statusConfig.Completed

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.15, ease: [0.43, 0.13, 0.23, 0.96] }}
        viewport={{ once: true, margin: '-60px' }}
        onClick={() => setPopupOpen(true)}
        className="cursor-pointer"
      >
        <TiltCard className="h-full">
          <motion.div
            className="relative h-full rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(17,17,40,0.9), rgba(13,13,31,0.95))',
              border: hovered ? `1px solid ${project.color}50` : '1px solid rgba(255,255,255,0.07)',
              transition: 'border 0.3s ease',
            }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -6, boxShadow: `0 30px 80px ${project.color}18, 0 0 40px ${project.color}10` }}
          >
            <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`} />

            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}10 0%, transparent 60%)`, opacity: 0 }}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            />

            {/* Preview area */}
            <div className="relative h-48 overflow-hidden" style={{ background: `linear-gradient(135deg, ${project.color}10, rgba(13,13,31,0.5))` }}>
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage: `linear-gradient(${project.color} 1px, transparent 1px), linear-gradient(90deg, ${project.color} 1px, transparent 1px)`,
                  backgroundSize: '30px 30px',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-24 h-24 rounded-3xl flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}08)`, border: `2px solid ${project.color}30` }}
                  animate={hovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Code2 size={32} color={project.color} />
                </motion.div>
              </div>

              {/* Status badge */}
              <div className="absolute top-4 right-4">
                <div
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: status.bg, color: status.color, fontFamily: 'JetBrains Mono' }}
                >
                  {status.dot && (
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: status.color }}
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                  {project.status}
                </div>
              </div>

              <div className="absolute bottom-4 left-4">
                <span className="text-5xl font-black opacity-10" style={{ color: project.color, fontFamily: 'Syne', lineHeight: 1 }}>
                  {String(project.id).padStart(2, '0')}
                </span>
              </div>

              {/* Click hint */}
              <AnimatePresence>
                {hovered && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ background: `${project.color}15` }}
                  >
                    <motion.div
                      className="px-4 py-2 rounded-full text-xs font-semibold"
                      style={{ background: project.color, color: '#fff', fontFamily: 'DM Sans' }}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                    >
                      Click to view details →
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-bold mb-1 leading-snug" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
                  {project.title}
                </h3>
                <div className="flex items-center gap-3 text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
                  <div className="flex items-center gap-1"><User size={11} color={project.color} />{project.client}</div>
                  <span style={{ color: '#1e1e3a' }}>|</span>
                  <div className="flex items-center gap-1"><Calendar size={11} color={project.color} />{project.period}</div>
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-5" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
                {project.description}
              </p>

              <div className="space-y-1.5 mb-5">
                {project.features.slice(0, 3).map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Zap size={11} color={project.color} />
                    <span className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>{f}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <Tag
                    key={t}
                    style={{
                      background: `${project.color}12`,
                      border: `1px solid ${project.color}25`,
                      color: project.color,
                      fontFamily: 'JetBrains Mono',
                      fontSize: 10,
                      borderRadius: 6,
                      margin: 0,
                    }}
                  >
                    {t}
                  </Tag>
                ))}
              </div>
            </div>
          </motion.div>
        </TiltCard>
      </motion.div>

      <AnimatePresence>
        {popupOpen && (
          <ProjectPopup project={project} onClose={() => setPopupOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}

/* ── Main Projects Section ──────────────────────────────── */
const Projects = () => (
  <section
    id="projects"
    className="section-padding relative overflow-hidden"
    style={{ background: 'linear-gradient(180deg, #0a0a1e 0%, #060612 100%)' }}
  >
    <div
      className="absolute top-1/3 right-0 w-96 h-96 rounded-full pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }}
    />

    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <SectionTitle
        label="Portfolio"
        title="Featured Projects"
        subtitle="Click any project card to see details, screenshots & tech stack"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <motion.div
        className="text-center mt-14"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <motion.a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-medium"
          style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.25)', color: '#6c63ff', fontFamily: 'DM Sans' }}
          whileHover={{ background: 'rgba(108,99,255,0.18)', scale: 1.04, boxShadow: '0 0 30px rgba(108,99,255,0.2)' }}
          whileTap={{ scale: 0.97 }}
        >
          <Github size={16} />
          View All Projects on GitHub
          <ArrowUpRight size={14} />
        </motion.a>
      </motion.div>
    </div>
  </section>
)

export default Projects
