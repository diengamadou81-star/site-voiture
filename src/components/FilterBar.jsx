import React from 'react'
import { motion } from 'framer-motion'
import { SlidersHorizontal, RotateCcw } from 'lucide-react'
import { marques, types, prixMin, prixMax } from '../data/cars'

// ============================================
// COMPOSANT FILTERBAR — Filtres du catalogue
// ============================================

// Formate les prix en euros
function formatEur(val) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(val)
}

export default function FilterBar({ filters, onChange, onReset, total }) {
  // Mise à jour d'un filtre individuel
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value })
  }

  // Style commun pour les selects
  const selectClass =
    'input-dark text-sm appearance-none cursor-pointer pr-8 bg-no-repeat'
  const selectStyle = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23D4A017' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
    backgroundPosition: 'right 12px center',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 mb-8"
    >
      {/* En-tête des filtres */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-[#D4A017]" />
          <h2 className="text-white/80 text-sm font-semibold tracking-wide uppercase">
            Filtres
          </h2>
        </div>

        <div className="flex items-center gap-4">
          {/* Compteur de résultats */}
          <span className="text-white/30 text-xs">
            <span className="text-[#D4A017] font-semibold">{total}</span> véhicule{total !== 1 ? 's' : ''}
          </span>

          {/* Bouton réinitialiser */}
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-white/30 hover:text-[#D4A017] text-xs transition-colors duration-200"
            aria-label="Réinitialiser tous les filtres"
          >
            <RotateCcw size={12} />
            Réinitialiser
          </button>
        </div>
      </div>

      {/* Grille de filtres */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Filtre : Marque */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/30 text-[10px] tracking-[0.15em] uppercase">Marque</label>
          <select
            value={filters.marque}
            onChange={e => handleChange('marque', e.target.value)}
            className={selectClass}
            style={selectStyle}
            aria-label="Filtrer par marque"
          >
            <option value="">Toutes les marques</option>
            {marques.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Filtre : Type */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/30 text-[10px] tracking-[0.15em] uppercase">Type</label>
          <select
            value={filters.type}
            onChange={e => handleChange('type', e.target.value)}
            className={selectClass}
            style={selectStyle}
            aria-label="Filtrer par type de véhicule"
          >
            <option value="">Tous les types</option>
            {types.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Filtre : Carburant */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/30 text-[10px] tracking-[0.15em] uppercase">Carburant</label>
          <select
            value={filters.carburant}
            onChange={e => handleChange('carburant', e.target.value)}
            className={selectClass}
            style={selectStyle}
            aria-label="Filtrer par type de carburant"
          >
            <option value="">Tous les carburants</option>
            {['Essence', 'Diesel', 'Hybride', 'Électrique'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Filtre : Année minimum */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/30 text-[10px] tracking-[0.15em] uppercase">Année min.</label>
          <select
            value={filters.anneeMin}
            onChange={e => handleChange('anneeMin', e.target.value)}
            className={selectClass}
            style={selectStyle}
            aria-label="Filtrer par année minimum"
          >
            <option value="">Toutes les années</option>
            {[2020, 2021, 2022, 2023, 2024].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Filtre prix : curseur */}
      <div className="mt-5 pt-5 border-t border-white/[0.05]">
        <div className="flex items-center justify-between mb-3">
          <label className="text-white/30 text-[10px] tracking-[0.15em] uppercase">
            Budget maximum
          </label>
          <span className="text-[#D4A017] text-sm font-semibold">
            {filters.prixMax ? formatEur(filters.prixMax) : formatEur(prixMax)}
          </span>
        </div>
        <input
          type="range"
          min={prixMin}
          max={prixMax}
          step={1000}
          value={filters.prixMax || prixMax}
          onChange={e => handleChange('prixMax', Number(e.target.value))}
          className="w-full"
          aria-label="Filtrer par budget maximum"
          aria-valuemin={prixMin}
          aria-valuemax={prixMax}
          aria-valuenow={filters.prixMax || prixMax}
        />
        <div className="flex justify-between text-white/20 text-[10px] mt-1">
          <span>{formatEur(prixMin)}</span>
          <span>{formatEur(prixMax)}</span>
        </div>
      </div>
    </motion.div>
  )
}
