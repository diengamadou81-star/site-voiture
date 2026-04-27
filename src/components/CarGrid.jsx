import React from 'react'
import { motion } from 'framer-motion'
import CarCard from './CarCard'

// ============================================
// COMPOSANT CARGRID — Grille de véhicules
// ============================================

export default function CarGrid({ cars }) {
  // Aucune voiture correspondante
  if (!cars || cars.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-24"
      >
        <div className="inline-flex flex-col items-center gap-5">
          {/* Icône décorative */}
          <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
            <span className="text-2xl opacity-30">🚗</span>
          </div>
          <div>
            <p className="font-display text-white/40 text-xl mb-2">
              Aucun véhicule trouvé
            </p>
            <p className="text-white/25 text-sm">
              Essayez de modifier vos filtres de recherche.
            </p>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {cars.map((car, index) => (
        <CarCard key={car.id} car={car} index={index} />
      ))}
    </motion.div>
  )
}
