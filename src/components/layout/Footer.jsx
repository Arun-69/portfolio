import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { personalInfo } from '../../data/portfolioData.js'

const Footer = () => {
  return (
    <footer
      className="relative py-10 border-t"
      style={{ borderColor: '#1e1e3a', background: '#060612' }}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', color: '#fff', fontFamily: 'Syne' }}
          >
            AK
          </div>
          <span className="text-sm" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
            © 2025 Arun K. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
            { icon: FaLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
            { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(108,99,255,0.1)', color: '#7a7a9d' }}
              whileHover={{ scale: 1.1, color: '#6c63ff', background: 'rgba(108,99,255,0.2)' }}
            >
              <Icon size={15} />
            </motion.a>
          ))}
        </div>

        <p className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>
          Built with React.js + Ant Design
        </p>
      </div>
    </footer>
  )
}

export default Footer
