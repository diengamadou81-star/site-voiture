import React, { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'

// Composants
import FilterBar from '../components/FilterBar'
import CarGrid from '../components/CarGrid'

// Données
import { cars, prixMax } from '../data/cars'

// ============================================
// PAGE CATALOGUE — Liste filtrée des véhicules
// ============================================

// Filtres par défaut
const defaultFilters = {
  marque: '',
  type: '',
  carburant: '',
  anneeMin: '',
  prixMax: prixMax,
}

export default function Catalogue() {
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    ...defaultFilters,
    // Pré-remplissage depuis les query params (ex: ?marque=BMW)
    marque: searchParams.get('marque') || '',
  })

  // Mise à jour du filtre depuis l'URL si navigation depuis footer
  useEffect(() => {
    const marqueParam = searchParams.get('marque')
    if (marqueParam) {
      setFilters(prev => ({ ...prev, marque: marqueParam }))
    }
  }, [searchParams])

  // Calcul des voitures filtrées (mémoïsé pour la performance)
  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      // Filtre marque
      if (filters.marque && car.marque !== filters.marque) return false
      // Filtre type
      if (filters.type && car.type !== filters.type) return false
      // Filtre carburant
      if (filters.carburant && car.carburant !== filters.carburant) return false
      // Filtre année minimum
      if (filters.anneeMin && car.annee < Number(filters.anneeMin)) return false
      // Filtre prix maximum
      if (filters.prixMax && car.prix > filters.prixMax) return false
      return true
    })
  }, [filters])

  // Réinitialiser les filtres
  const handleReset = () => setFilters({ ...defaultFilters })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-28 pb-20 mesh-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* En-tête de la page */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="badge-gold mb-4 inline-block">✦ Notre sélection</span>
          <h1 className="font-display text-4xl sm:text-5xl text-white font-bold">
            Notre catalogue
          </h1>
          <div className="gold-line w-20 mt-4" />
        </motion.div>

        {/* Barre de filtres */}
        <FilterBar
          filters={filters}
          onChange={setFilters}
          onReset={handleReset}
          total={filteredCars.length}
        />

        {/* Grille de véhicules */}
        <CarGrid cars={filteredCars} />
      </div>
    </motion.div>
  )
}
