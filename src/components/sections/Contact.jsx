import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { Mail, Phone, MapPin, ArrowRight, ExternalLink } from 'lucide-react'
import SectionTitle from '../common/SectionTitle.jsx'
import FadeInSection from '../animations/FadeInSection.jsx'
import { personalInfo } from '../../data/portfolioData.js'

const ContactCard = ({ icon: Icon, label, value, href, color, delay }) => (
  <FadeInSection delay={delay}>
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-5 rounded-2xl group"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        textDecoration: 'none',
      }}
      whileHover={{
        borderColor: `${color}40`,
        background: `${color}06`,
        x: 4,
        boxShadow: `0 10px 30px ${color}10`,
      }}
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
      >
        <Icon size={20} color={color} />
      </div>
      <div>
        <p className="text-xs mb-0.5" style={{ color: '#7a7a9d', fontFamily: 'JetBrains Mono' }}>{label}</p>
        <p className="text-sm font-medium" style={{ color: '#e2e2f0', fontFamily: 'DM Sans' }}>{value}</p>
      </div>
      <ArrowRight size={14} color={color} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.a>
  </FadeInSection>
)

const SocialButton = ({ icon: Icon, href, label, color, description, delay }) => (
  <FadeInSection delay={delay}>
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-5 rounded-2xl group w-full"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        textDecoration: 'none',
      }}
      whileHover={{
        borderColor: `${color}50`,
        background: `${color}08`,
        x: 6,
        boxShadow: `0 12px 35px ${color}15`,
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}35` }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
      >
        <Icon size={26} color={color} />
      </motion.div>
      <div className="flex-1">
        <p className="text-base font-semibold mb-0.5" style={{ color: '#e2e2f0', fontFamily: 'Syne' }}>{label}</p>
        <p className="text-xs" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>{description}</p>
      </div>
      <motion.div
        className="opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color }}
      >
        <ExternalLink size={16} />
      </motion.div>
    </motion.a>
  </FadeInSection>
)

const Contact = () => {
  const contacts = [
    { icon: Mail,   label: 'Email',    value: personalInfo.email,    href: `mailto:${personalInfo.email}`, color: '#6c63ff', delay: 0.1 },
    { icon: Phone,  label: 'Phone',    value: personalInfo.phone,    href: `tel:${personalInfo.phone}`,    color: '#00d4ff', delay: 0.2 },
    { icon: MapPin, label: 'Location', value: personalInfo.location, href: '#',                            color: '#ff6584', delay: 0.3 },
  ]

  const socials = [
    {
      icon: Mail,
      href: `mailto:${personalInfo.email}`,
      label: 'Send an Email',
      description: personalInfo.email,
      color: '#6c63ff',
      delay: 0.1,
    },
    {
      icon: FaLinkedin,
      href: personalInfo.linkedin,
      label: 'LinkedIn',
      description: 'Connect with me professionally',
      color: '#0A66C2',
      delay: 0.2,
    },
    {
      icon: FaGithub,
      href: personalInfo.github,
      label: 'GitHub',
      description: 'Check out my repositories',
      color: '#e2e2f0',
      delay: 0.3,
    },
    {
      icon: FaWhatsapp,
      href: `https://wa.me/918940950026`,
      label: 'WhatsApp',
      description: 'Message me directly',
      color: '#25D366',
      delay: 0.4,
    },
  ]

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0a1e 0%, #060612 100%)' }}
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)', filter: 'blur(50px)' }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          label="Get In Touch"
          title="Contact Me"
          subtitle="Have a project in mind? Let's build something great together."
        />

        <div className="grid lg:grid-cols-2 gap-14">
          {/* Left: Info cards */}
          <div>
            <FadeInSection>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
                Let's Work{' '}
                <span className="gradient-text">Together</span>
              </h3>
              <p className="text-base mb-8" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team.
              </p>
            </FadeInSection>

            <div className="space-y-3">
              {contacts.map((c) => (
                <ContactCard key={c.label} {...c} />
              ))}
            </div>
          </div>

          {/* Right: Social / direct connect buttons */}
          <FadeInSection direction="right">
            <div
              className="p-8 rounded-3xl relative overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, rgba(17,17,40,0.8), rgba(13,13,31,0.9))',
                border: '1px solid rgba(108,99,255,0.15)',
              }}
            >
              {/* Glow */}
              <div
                className="absolute -top-20 -right-20 w-60 h-60 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)', filter: 'blur(30px)' }}
              />

              <div className="relative z-10">
                <h4 className="text-lg font-bold mb-2" style={{ fontFamily: 'Syne', color: '#e2e2f0' }}>
                  Let's Talk
                </h4>
                <p className="text-sm mb-6" style={{ color: '#7a7a9d', fontFamily: 'DM Sans' }}>
                  Click any option below to reach out directly.
                </p>

                <div className="space-y-3">
                  {socials.map((s) => (
                    <SocialButton key={s.label} {...s} />
                  ))}
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}

export default Contact
