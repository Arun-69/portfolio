import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'

const navLinks = [
  { label: 'Home',     path: '/' },
  { label: 'About',    path: '/about' },
  { label: 'Projects', path: '/projects' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (path) => {
    navigate(path)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(6,6,18,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(108,99,255,0.1)' : 'none',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => handleNav('/')}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.03 }}
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{
                background: 'linear-gradient(135deg, #6c63ff, #00d4ff)',
                fontFamily: 'Syne',
                color: '#fff',
              }}
            >
              AK
            </div>
            <span
              className="text-base font-semibold"
              style={{ fontFamily: 'Syne', color: '#e2e2f0' }}
            >
              Arun K
            </span>
          </motion.button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  className="relative px-4 py-2 text-sm rounded-lg transition-colors duration-200"
                  style={{
                    color: isActive ? '#6c63ff' : '#7a7a9d',
                    fontFamily: 'DM Sans',
                  }}
                >
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgba(108,99,255,0.1)' }}
                      layoutId="activeNav"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              )
            })}
            <motion.a
              href="/resume.pdf"
              download="Arun_K_Resume.pdf"
              className="ml-3 px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', fontFamily: 'DM Sans' }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(108,99,255,0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              Resume
            </motion.a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg"
            style={{ background: 'rgba(108,99,255,0.1)' }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <motion.span className="block w-5 h-0.5 rounded-full" style={{ background: '#6c63ff' }}
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} />
            <motion.span className="block w-5 h-0.5 rounded-full" style={{ background: '#6c63ff' }}
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} />
            <motion.span className="block w-5 h-0.5 rounded-full" style={{ background: '#6c63ff' }}
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-x-0 top-16 z-[99] md:hidden"
            style={{
              background: 'rgba(6,6,18,0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(108,99,255,0.1)',
            }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col p-4 gap-1">
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.path
                return (
                  <motion.button
                    key={link.path}
                    onClick={() => handleNav(link.path)}
                    className="text-left px-4 py-3 rounded-lg text-sm"
                    style={{
                      color: isActive ? '#6c63ff' : '#e2e2f0',
                      fontFamily: 'DM Sans',
                      background: isActive ? 'rgba(108,99,255,0.1)' : 'transparent',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {link.label}
                  </motion.button>
                )
              })}
              <motion.a
                href="/resume.pdf"
                download="Arun_K_Resume.pdf"
                className="mt-2 mx-4 py-3 rounded-lg text-sm font-medium text-white text-center"
                style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', fontFamily: 'DM Sans' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
