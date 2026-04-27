import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronRight } from 'lucide-react'

// ============================================
// COMPOSANT NAVBAR — Navigation principale
// ============================================

export default function Navbar() {
  // État du menu mobile
  const [menuOpen, setMenuOpen] = useState(false)
  // État de défilement pour l'effet de fond
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Détecte le défilement pour changer l'apparence de la navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Ferme le menu mobile lors du changement de page
  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  // Liens de navigation
  const navLinks = [
    { to: '/', label: 'Accueil' },
    { to: '/catalogue', label: 'Catalogue' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group"
              aria-label="Auto Prestige - Accueil"
            >
              {/* Emblème doré */}
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 border border-[#D4A017]/40 rotate-45 group-hover:rotate-[135deg] transition-transform duration-700" />
                <span className="text-[#D4A017] font-display font-bold text-lg relative z-10">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-white text-xl font-semibold leading-none tracking-wide">
                  Auto
                  <span className="text-[#D4A017]"> Prestige</span>
                </span>
                <span className="text-[9px] text-white/30 tracking-[0.3em] uppercase mt-0.5">
                  L'excellence automobile
                </span>
              </div>
            </Link>

            {/* Navigation desktop */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `relative text-sm tracking-widest uppercase font-body font-medium transition-colors duration-300 group ${
                      isActive ? 'text-[#D4A017]' : 'text-white/60 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {label}
                      {/* Soulignement animé */}
                      <span
                        className={`absolute -bottom-1 left-0 h-px bg-[#D4A017] transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* CTA desktop */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/catalogue"
                className="btn-gold text-xs py-2.5 px-6 flex items-center gap-2"
              >
                Voir le catalogue
                <ChevronRight size={14} />
              </Link>
            </div>

            {/* Bouton menu mobile */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center text-white/70 hover:text-[#D4A017] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Menu mobile — overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#0a0a0a]/98 backdrop-blur-2xl flex flex-col pt-24 px-8"
          >
            {/* Décoration or */}
            <div className="gold-line mb-10" />

            <nav className="flex flex-col gap-6">
              {navLinks.map(({ to, label }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `text-3xl font-display font-semibold tracking-wide transition-colors duration-200 ${
                        isActive ? 'text-[#D4A017]' : 'text-white/80 hover:text-[#D4A017]'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="gold-line my-10" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link to="/catalogue" className="btn-gold inline-flex items-center gap-2">
                Explorer le catalogue
                <ChevronRight size={16} />
              </Link>
            </motion.div>

            {/* Coordonnées en bas */}
            <div className="mt-auto pb-12 text-white/30 text-sm">
              <p>+33 1 42 00 00 00</p>
              <p>contact@autoprestige.fr</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
