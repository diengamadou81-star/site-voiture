import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Fuel, Gauge, Calendar, ArrowRight, Zap } from 'lucide-react'

// ============================================
// COMPOSANT CARCARD — Carte d'un véhicule
// ============================================

// Icône de carburant selon le type
function FuelIcon({ carburant }) {
  if (carburant === 'Électrique') return <Zap size={13} className="text-[#D4A017]" />
  return <Fuel size={13} className="text-[#D4A017]" />
}

// Formate le prix en euros
function formatPrix(prix) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(prix)
}

// Formate le kilométrage
function formatKm(km) {
  return new Intl.NumberFormat('fr-FR').format(km) + ' km'
}

export default function CarCard({ car, index = 0 }) {
  const { id, marque, modele, annee, prix, kilometrage, carburant, type, puissance, images, featured } = car

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="glass-card overflow-hidden group relative"
    >
      {/* Badge "Coup de cœur" */}
      {featured && (
        <div className="absolute top-3 left-3 z-10">
          <span className="badge-gold text-[10px]">✦ Coup de cœur</span>
        </div>
      )}

      {/* Image du véhicule */}
      <div className="relative overflow-hidden h-52 sm:h-48 lg:h-52">
        <img
          src={images[0]}
          alt={`${marque} ${modele} ${annee}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay gradient sur l'image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Type de véhicule */}
        <div className="absolute bottom-3 right-3">
          <span className="text-[9px] text-white/50 tracking-widest uppercase bg-black/40 backdrop-blur-sm px-2 py-1 rounded-sm border border-white/10">
            {type}
          </span>
        </div>

        {/* Effet glow au hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-[#D4A017]/10 to-transparent pointer-events-none"
        />
      </div>

      {/* Contenu de la carte */}
      <div className="p-5">
        {/* En-tête : marque + modèle */}
        <div className="mb-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[#D4A017] text-xs font-semibold tracking-[0.15em] uppercase mb-1">
                {marque}
              </p>
              <h3 className="font-display text-white text-xl font-semibold leading-tight">
                {modele}
              </h3>
            </div>
            {/* Prix */}
            <div className="text-right flex-shrink-0">
              <p className="text-[#D4A017] font-display text-xl font-bold">
                {formatPrix(prix)}
              </p>
            </div>
          </div>
        </div>

        {/* Séparateur or */}
        <div className="gold-line mb-4 opacity-30" />

        {/* Caractéristiques rapides */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="flex flex-col items-center gap-1 py-2 rounded-sm bg-white/[0.02] border border-white/[0.04]">
            <Calendar size={13} className="text-[#D4A017]" />
            <span className="text-white/70 text-xs">{annee}</span>
          </div>
          <div className="flex flex-col items-center gap-1 py-2 rounded-sm bg-white/[0.02] border border-white/[0.04]">
            <Gauge size={13} className="text-[#D4A017]" />
            <span className="text-white/70 text-xs">{formatKm(kilometrage)}</span>
          </div>
          <div className="flex flex-col items-center gap-1 py-2 rounded-sm bg-white/[0.02] border border-white/[0.04]">
            <FuelIcon carburant={carburant} />
            <span className="text-white/70 text-xs truncate w-full text-center">{carburant}</span>
          </div>
        </div>

        {/* Puissance */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-white/30 text-xs tracking-wide">Puissance</span>
          <span className="text-white/70 text-xs font-medium">{puissance}</span>
        </div>

        {/* Bouton action */}
        <Link
          to={`/voiture/${id}`}
          className="flex items-center justify-between w-full py-3 px-4 border border-[#D4A017]/20 hover:border-[#D4A017]/60 hover:bg-[#D4A017]/5 rounded-sm transition-all duration-300 group/btn"
          aria-label={`Voir le détail de la ${marque} ${modele}`}
        >
          <span className="text-white/60 group-hover/btn:text-white text-xs tracking-widest uppercase transition-colors duration-200">
            Voir le détail
          </span>
          <ArrowRight
            size={14}
            className="text-[#D4A017] group-hover/btn:translate-x-1 transition-transform duration-200"
          />
        </Link>
      </div>
    </motion.article>
  )
}
