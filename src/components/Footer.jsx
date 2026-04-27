import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube } from 'lucide-react'

// ============================================
// COMPOSANT FOOTER — Pied de page
// ============================================

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.05] bg-[#080808]" role="contentinfo">
      {/* Ligne décorative or en haut */}
      <div className="gold-line opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Colonne 1 : Marque */}
          <div className="lg:col-span-1">
            {/* Logo texte */}
            <Link to="/" className="inline-flex items-center gap-3 mb-6 group" aria-label="Auto Prestige - Accueil">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 border border-[#D4A017]/40 rotate-45 group-hover:rotate-[135deg] transition-transform duration-700" />
                <span className="text-[#D4A017] font-display font-bold relative z-10">A</span>
              </div>
              <span className="font-display text-white text-lg font-semibold">
                Auto <span className="text-[#D4A017]">Prestige</span>
              </span>
            </Link>

            <p className="text-white/30 text-sm leading-relaxed mb-6">
              L'excellence automobile redéfinie. Chaque véhicule est soigneusement sélectionné
              pour vous offrir une expérience de prestige incomparable.
            </p>

            {/* Réseaux sociaux */}
            <div className="flex gap-4">
              {[
                { Icon: Instagram, label: 'Instagram', href: '#' },
                { Icon: Facebook, label: 'Facebook', href: '#' },
                { Icon: Youtube, label: 'YouTube', href: '#' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border border-white/10 hover:border-[#D4A017]/40 hover:text-[#D4A017] text-white/30 transition-all duration-300 rounded-sm"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <h3 className="text-white/50 text-[10px] tracking-[0.25em] uppercase mb-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/catalogue', label: 'Notre catalogue' },
                { to: '/contact', label: 'Nous contacter' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-white/35 hover:text-[#D4A017] text-sm transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Marques */}
          <div>
            <h3 className="text-white/50 text-[10px] tracking-[0.25em] uppercase mb-5">
              Nos marques
            </h3>
            <ul className="flex flex-col gap-3">
              {['BMW', 'Mercedes', 'Audi', 'Porsche', 'Tesla'].map(marque => (
                <li key={marque}>
                  <Link
                    to={`/catalogue?marque=${marque}`}
                    className="text-white/35 hover:text-[#D4A017] text-sm transition-colors duration-200"
                  >
                    {marque}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Contact */}
          <div>
            <h3 className="text-white/50 text-[10px] tracking-[0.25em] uppercase mb-5">
              Nous trouver
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+33142000000"
                  className="flex items-start gap-3 text-white/35 hover:text-[#D4A017] text-sm transition-colors duration-200 group"
                >
                  <Phone size={14} className="mt-0.5 text-[#D4A017]/50 group-hover:text-[#D4A017] flex-shrink-0" />
                  +33 1 42 00 00 00
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@autoprestige.fr"
                  className="flex items-start gap-3 text-white/35 hover:text-[#D4A017] text-sm transition-colors duration-200 group"
                >
                  <Mail size={14} className="mt-0.5 text-[#D4A017]/50 group-hover:text-[#D4A017] flex-shrink-0" />
                  contact@autoprestige.fr
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/35 text-sm">
                <MapPin size={14} className="mt-0.5 text-[#D4A017]/50 flex-shrink-0" />
                <span>12 Avenue des Champs-Élysées<br />75008 Paris, France</span>
              </li>
              <li className="flex items-start gap-3 text-white/35 text-sm">
                <Clock size={14} className="mt-0.5 text-[#D4A017]/50 flex-shrink-0" />
                <span>Lun–Ven 9h–19h<br />Sam 10h–17h</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Barre de copyright */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-xs">
            © {year} Auto Prestige. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {['Mentions légales', 'Politique de confidentialité', 'CGV'].map(item => (
              <a
                key={item}
                href="#"
                className="text-white/20 hover:text-white/40 text-xs transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
