import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Fuel, Gauge, Calendar, Zap, Settings,
  Palette, Activity, Wind, ChevronRight, Share2
} from 'lucide-react'

// Composants
import ContactForm from '../components/ContactForm'

// Données
import { cars } from '../data/cars'

// ============================================
// PAGE DETAIL — Fiche complète d'un véhicule
// ============================================

function formatPrix(prix) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(prix)
}

function formatKm(km) {
  return new Intl.NumberFormat('fr-FR').format(km) + ' km'
}

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const car = cars.find(c => c.id === Number(id))
  const [activeImage, setActiveImage] = useState(0)

  if (!car) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-white/30 text-3xl mb-4">Véhicule introuvable</p>
          <Link to="/catalogue" className="btn-gold">Retour au catalogue</Link>
        </div>
      </div>
    )
  }

  const {
    marque, modele, annee, prix, kilometrage, carburant,
    boite, type, puissance, couleur, description,
    images, consommation, emissions, featured
  } = car

  const specs = [
    { Icon: Calendar, label: 'Année', value: annee },
    { Icon: Gauge, label: 'Kilométrage', value: formatKm(kilometrage) },
    { Icon: carburant === 'Électrique' ? Zap : Fuel, label: 'Carburant', value: carburant },
    { Icon: Settings, label: 'Boîte de vitesses', value: boite },
    { Icon: Activity, label: 'Puissance', value: puissance },
    { Icon: Palette, label: 'Couleur', value: couleur },
    { Icon: Wind, label: 'Consommation', value: consommation || 'N/D' },
    { Icon: ChevronRight, label: 'Émissions CO₂', value: emissions || 'N/D' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-24 pb-20 mesh-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Fil d'Ariane */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3 mb-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/30 hover:text-[#D4A017] text-sm transition-colors duration-200 group"
            aria-label="Retour au catalogue"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform duration-200" />
            Retour
          </button>
          <span className="text-white/15">/</span>
          <Link to="/catalogue" className="text-white/30 hover:text-white/60 text-sm transition-colors">
            Catalogue
          </Link>
          <span className="text-white/15">/</span>
          <span className="text-white/50 text-sm">{marque} {modele}</span>
        </motion.div>

        {/* Section principale : galerie + infos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">

          {/* Galerie photos */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Image principale */}
            <div className="relative overflow-hidden rounded-sm mb-3 aspect-[16/10] bg-white/5">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={images[activeImage]}
                alt={`${marque} ${modele} — vue ${activeImage + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {featured && (
                <div className="absolute top-4 left-4">
                  <span className="badge-gold">✦ Coup de cœur</span>
                </div>
              )}
              <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-sm text-white/60 text-xs border border-white/10">
                {activeImage + 1} / {images.length}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative flex-1 aspect-[16/10] overflow-hidden rounded-sm border transition-all duration-200 ${
                    activeImage === i
                      ? 'border-[#D4A017]/60 shadow-gold'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                  aria-label={`Voir la photo ${i + 1}`}
                  aria-pressed={activeImage === i}
                >
                  <img
                    src={img}
                    alt={`${marque} ${modele} — miniature ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  {activeImage !== i && (
                    <div className="absolute inset-0 bg-black/30" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Informations véhicule */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[#D4A017] text-xs font-bold tracking-[0.2em] uppercase">{marque}</span>
              <span className="w-px h-4 bg-white/15" />
              <span className="text-white/30 text-xs tracking-widest uppercase">{type}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl text-white font-bold leading-tight mb-2">
              {modele}
            </h1>
            <p className="text-white/30 text-sm mb-6">{annee}</p>

            <div className="gold-line mb-6" />

            {/* Prix */}
            <div className="glass-card p-5 mb-6 flex items-center justify-between">
              <div>
                <p className="text-white/30 text-xs tracking-widest uppercase mb-1">Prix de vente</p>
                <p className="font-display text-4xl text-[#D4A017] font-bold">{formatPrix(prix)}</p>
              </div>
              <span className="badge-gold">Disponible</span>
            </div>

            <p className="text-white/45 text-sm leading-relaxed mb-8">{description}</p>

            {/* Specs rapides */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {specs.slice(0, 6).map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 py-3 px-4 rounded-sm bg-white/[0.02] border border-white/[0.05]"
                >
                  <Icon size={14} className="text-[#D4A017] flex-shrink-0" />
                  <div>
                    <p className="text-white/25 text-[9px] tracking-[0.15em] uppercase">{label}</p>
                    <p className="text-white/80 text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <a href="#contact-form" className="btn-gold flex-1 py-4 flex items-center justify-center gap-2">
                Demander un essai
              </a>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: `${marque} ${modele}`, url: window.location.href })
                  } else {
                    navigator.clipboard.writeText(window.location.href)
                  }
                }}
                className="btn-outline-gold py-4 px-5 flex items-center justify-center gap-2"
                aria-label="Partager cette page"
              >
                <Share2 size={15} />
                Partager
              </button>
            </div>
          </motion.div>
        </div>

        {/* Fiche technique complète */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
          aria-label="Fiche technique complète"
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-display text-2xl text-white font-semibold">Fiche technique</h2>
            <div className="flex-1 gold-line opacity-20" />
          </div>

          <div className="glass-card overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {specs.map(({ Icon, label, value }, i) => (
                <div
                  key={label}
                  className={`flex items-center gap-4 px-6 py-4 border-white/[0.04] ${
                    i % 2 === 0 ? 'sm:border-r' : ''
                  } ${i < specs.length - 2 ? 'border-b' : ''}`}
                >
                  <div className="w-8 h-8 flex items-center justify-center rounded-sm bg-[#D4A017]/5 border border-[#D4A017]/15 flex-shrink-0">
                    <Icon size={14} className="text-[#D4A017]" />
                  </div>
                  <div>
                    <p className="text-white/30 text-[10px] tracking-[0.15em] uppercase">{label}</p>
                    <p className="text-white/80 text-sm font-medium mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Formulaire de contact pré-rempli */}
        <motion.section
          id="contact-form"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          aria-label="Formulaire de contact"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="flex flex-col justify-center">
              <span className="badge-gold mb-5 inline-block w-fit">✦ Intéressé ?</span>
              <h2 className="font-display text-3xl sm:text-4xl text-white font-bold mb-4">
                Parlons de ce{' '}
                <span className="italic text-[#D4A017]">{modele}</span>
              </h2>
              <p className="text-white/35 text-sm leading-relaxed mb-6">
                Laissez-nous vos coordonnées et un conseiller dédié vous contactera dans les 24h
                pour organiser un essai ou répondre à vos questions.
              </p>
              <div className="gold-line w-16 mb-6" />
              <ul className="flex flex-col gap-3 text-white/35 text-sm">
                {[
                  'Essai sur rendez-vous gratuit',
                  'Reprise de votre véhicule actuel',
                  'Financement personnalisé disponible',
                  'Livraison possible partout en France',
                ].map(item => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-[#D4A017] text-xs">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm voiturePre={`${marque} ${modele} ${annee}`} />
          </div>
        </motion.section>
      </div>
    </motion.div>
  )
}
