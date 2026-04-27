import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Shield, Award, ThumbsUp, Clock, ChevronRight } from 'lucide-react'

// Composants
import Hero from '../components/Hero'
import CarCard from '../components/CarCard'

// Données
import { featuredCars } from '../data/cars'

// ============================================
// PAGE HOME — Page d'accueil
// ============================================

// Composant de révélation au scroll
function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Section titre standard
function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      <span className="badge-gold mb-4 inline-block">{eyebrow}</span>
      <h2 className="font-display text-4xl sm:text-5xl text-white font-bold mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-white/35 text-base max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

// Compteur animé
function AnimatedStat({ value, label, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className="text-center p-8 glass-card"
    >
      <div className="font-display text-5xl sm:text-6xl font-bold text-[#D4A017] mb-3">
        {value}
      </div>
      <div className="text-white/40 text-sm tracking-widest uppercase">
        {label}
      </div>
    </motion.div>
  )
}

// Avantage (icône + titre + description)
function Advantage({ Icon, title, description, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="glass-card p-7 group"
    >
      <div className="w-12 h-12 flex items-center justify-center border border-[#D4A017]/20 group-hover:border-[#D4A017]/50 rounded-sm bg-[#D4A017]/5 mb-5 transition-colors duration-300">
        <Icon size={20} className="text-[#D4A017]" />
      </div>
      <h3 className="font-display text-white text-lg font-semibold mb-2">{title}</h3>
      <p className="text-white/35 text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}

export default function Home() {
  // Avantages concurrentiels
  const avantages = [
    {
      Icon: Shield,
      title: 'Garantie totale',
      description: 'Chaque véhicule bénéficie d\'une inspection technique complète sur 120 points et d\'une garantie mécanique de 12 mois.',
    },
    {
      Icon: Award,
      title: 'Sélection premium',
      description: 'Nous ne référençons que des véhicules d\'exception, soigneusement choisis pour leur état irréprochable et leur carnet d\'entretien complet.',
    },
    {
      Icon: ThumbsUp,
      title: 'Financement sur mesure',
      description: 'Nos experts financiers construisent avec vous la solution de financement la plus adaptée à votre situation et à votre projet.',
    },
    {
      Icon: Clock,
      title: 'Accompagnement dédié',
      description: 'De la recherche au transfert de propriété, votre conseiller personnel vous accompagne à chaque étape de votre acquisition.',
    },
  ]

  return (
    <div className="page-transition">
      {/* Héros plein écran */}
      <Hero />

      {/* ========== SECTION : COUPS DE CŒUR ========== */}
      <section className="py-24 mesh-bg" aria-label="Véhicules à la une">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeader
              eyebrow="✦ Sélection exclusive"
              title="Nos coups de cœur"
              subtitle="Une sélection méticuleuse de véhicules d'exception, choisis pour leur prestance, leurs performances et leur caractère unique."
            />
          </RevealSection>

          {/* Grille des voitures à la une */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </div>

          {/* Lien vers le catalogue complet */}
          <RevealSection delay={0.3}>
            <div className="text-center mt-12">
              <Link
                to="/catalogue"
                className="btn-outline-gold inline-flex items-center gap-2"
              >
                Voir tout le catalogue
                <ChevronRight size={14} />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ========== SECTION : AVANTAGES ========== */}
      <section className="py-24" aria-label="Nos avantages">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeader
              eyebrow="✦ Notre engagement"
              title="Pourquoi nous choisir ?"
              subtitle="Depuis 12 ans, nous construisons notre réputation sur la confiance, l'excellence et un service client hors du commun."
            />
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {avantages.map(({ Icon, title, description }, i) => (
              <Advantage
                key={title}
                Icon={Icon}
                title={title}
                description={description}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION : STATS ========== */}
      <section className="py-24 mesh-bg" aria-label="Nos chiffres">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <SectionHeader
              eyebrow="✦ Notre bilan"
              title="Des chiffres qui parlent"
            />
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <AnimatedStat value="500+" label="Voitures vendues" delay={0.1} />
            <AnimatedStat value="12 ans" label="D'expérience" delay={0.2} />
            <AnimatedStat value="98%" label="Clients satisfaits" delay={0.3} />
          </div>
        </div>
      </section>

      {/* ========== SECTION : CTA CONTACT ========== */}
      <section className="py-24 relative overflow-hidden" aria-label="Prise de contact">
        {/* Fond décoratif */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <div className="w-[600px] h-[600px] rounded-full border border-[#D4A017] animate-pulse" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <RevealSection>
            <span className="badge-gold mb-6 inline-block">✦ Parlons-en</span>
            <h2 className="font-display text-4xl sm:text-5xl text-white font-bold mb-5">
              Votre prochain véhicule{' '}
              <span className="italic text-[#D4A017]">vous attend</span>
            </h2>
            <p className="text-white/35 text-base leading-relaxed mb-10">
              Nos conseillers sont disponibles pour vous aider à trouver le véhicule de vos rêves.
              Contactez-nous pour une consultation personnalisée et confidentielle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-gold inline-flex items-center justify-center gap-2 py-4 px-8">
                Prendre contact
                <ChevronRight size={16} />
              </Link>
              <Link to="/catalogue" className="btn-outline-gold inline-flex items-center justify-center py-4 px-8">
                Explorer le catalogue
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  )
}
