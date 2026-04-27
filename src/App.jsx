import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Composants de mise en page
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import Home from './pages/Home'
import Catalogue from './pages/Catalogue'
import Detail from './pages/Detail'
import Contact from './pages/Contact'

// Composant interne pour gérer les transitions de page avec AnimatePresence
function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Page d'accueil */}
        <Route path="/" element={<Home />} />

        {/* Page catalogue avec filtres */}
        <Route path="/catalogue" element={<Catalogue />} />

        {/* Page détail d'une voiture */}
        <Route path="/voiture/:id" element={<Detail />} />

        {/* Page contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Redirection 404 → accueil */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  )
}

// Composant racine de l'application
export default function App() {
  return (
    <Router>
      {/* Navigation principale */}
      <Navbar />

      {/* Zone de contenu principal avec transitions */}
      <main>
        <AnimatedRoutes />
      </main>

      {/* Pied de page */}
      <Footer />
    </Router>
  )
}
