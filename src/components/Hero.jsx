import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown, ArrowRight } from 'lucide-react'

// ============================================
// COMPOSANT HERO — Section plein écran accueil
// ============================================

export default function Hero() {
  const heroRef = useRef(null)

  // Effet parallaxe léger au scroll
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const handleScroll = () => {
      const scrollY = window.scrollY
      const opacity = 1 - scrollY / 700
      const translateY = scrollY * 0.25
      el.style.transform = `translateY(${translateY}px)`
      el.style.opacity = Math.max(0, opacity)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Bannière principale"
    >
      {/* ---- Fond visuel ---- */}
      <div className="absolute inset-0 z-0">
        {/* Image de fond */}
        <img
          src="https://picsum.photos/seed/luxury-car-hero/1920/1080"
          alt=""
          aria-hidden="true"
          loading="eager"
          className="w-full h-full object-cover opacity-20"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/30" />

        {/* Effet gradient mesh animé */}
        <motion.div
          animate={{
            background: [
              'radial-gradient(ellipse at 20% 50%, rgba(212,160,23,0.06) 0%, transparent 60%)',
              'radial-gradient(ellipse at 25% 45%, rgba(212,160,23,0.09) 0%, transparent 60%)',
              'radial-gradient(ellipse at 20% 50%, rgba(212,160,23,0.06) 0%, transparent 60%)',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        />
      </div>

      {/* ---- Contenu principal ---- */}
      <div ref={heroRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">

          {/* Badge de marque */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <span className="badge-gold">
              ✦ Véhicules de prestige
            </span>
          </motion.div>

          {/* Titre cinématique */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
          >
            L'excellence{' '}
            <span className="block italic text-[#D4A017]">automobile,</span>
            <span className="text-white/90">redéfinie.</span>
          </motion.h1>

          {/* Ligne décorative */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
            className="origin-left h-px w-24 bg-[#D4A017] mb-8"
          />

          {/* Sous-titre */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-white/50 text-lg sm:text-xl font-body leading-relaxed max-w-xl mb-12"
          >
            Chaque véhicule de notre collection a été sélectionné avec soin pour vous offrir
            une expérience de conduite hors du commun. Luxe, performance et raffinement.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/catalogue"
              className="btn-gold inline-flex items-center justify-center gap-3 text-sm py-4 px-8 group"
            >
              Découvrir le catalogue
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
            <Link
              to="/contact"
              className="btn-outline-gold inline-flex items-center justify-center gap-2 py-4 px-8"
            >
              Nous contacter
            </Link>
          </motion.div>

          {/* Statistiques rapides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-16 flex flex-wrap gap-8"
          >
            {[
              { value: '500+', label: 'Voitures vendues' },
              { value: '12 ans', label: "D'expérience" },
              { value: '98%', label: 'Clients satisfaits' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#D4A017]">
                  {value}
                </span>
                <span className="text-white/40 text-xs tracking-widest uppercase mt-1">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Indicateur de défilement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase">Défiler</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-[#D4A017]/50" />
        </motion.div>
      </motion.div>

      {/* Ligne verticale décorative droite */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#D4A017]/30" />
        <span
          style={{ writingMode: 'vertical-rl' }}
          className="text-white/15 text-[9px] tracking-[0.4em] uppercase"
        >
          Auto Prestige 2025
        </span>
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-[#D4A017]/30" />
      </div>
    </section>
  )
}
