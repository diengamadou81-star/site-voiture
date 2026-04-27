import React from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import ContactForm from '../components/ContactForm'

// ============================================
// PAGE CONTACT — Formulaire et coordonnées
// ============================================

const coordonnees = [
  {
    Icon: Phone,
    label: 'Téléphone',
    value: '+33 1 42 00 00 00',
    href: 'tel:+33142000000',
  },
  {
    Icon: Mail,
    label: 'Email',
    value: 'contact@autoprestige.fr',
    href: 'mailto:contact@autoprestige.fr',
  },
  {
    Icon: MapPin,
    label: 'Adresse',
    value: '12 Avenue des Champs-Élysées\n75008 Paris, France',
    href: 'https://maps.google.com/?q=Champs+Elysees+Paris',
  },
  {
    Icon: Clock,
    label: 'Horaires',
    value: 'Lun–Ven : 9h–19h\nSamedi : 10h–17h',
    href: null,
  },
]

function RevealItem({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-28 pb-20 mesh-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* En-tête */}
        <RevealItem delay={0}>
          <div className="mb-14">
            <span className="badge-gold mb-4 inline-block">✦ Parlons-en</span>
            <h1 className="font-display text-4xl sm:text-5xl text-white font-bold mb-4">
              Nous contacter
            </h1>
            <p className="text-white/35 text-base max-w-lg leading-relaxed">
              Notre équipe de conseillers est à votre disposition pour répondre à toutes
              vos questions et vous accompagner dans votre projet automobile.
            </p>
            <div className="gold-line w-20 mt-6" />
          </div>
        </RevealItem>

        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Colonne gauche : coordonnées + carte */}
          <div className="lg:col-span-1 flex flex-col gap-6">

            {coordonnees.map(({ Icon, label, value, href }, i) => (
              <RevealItem key={label} delay={0.1 + i * 0.08}>
                <div className="glass-card p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 flex items-center justify-center border border-[#D4A017]/20 bg-[#D4A017]/5 rounded-sm flex-shrink-0 mt-0.5">
                      <Icon size={15} className="text-[#D4A017]" />
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] tracking-[0.15em] uppercase mb-1">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-white/70 hover:text-[#D4A017] text-sm leading-relaxed transition-colors duration-200 whitespace-pre-line"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-white/70 text-sm leading-relaxed whitespace-pre-line">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}

            {/* Google Maps iframe */}
            <RevealItem delay={0.5}>
              <div className="glass-card overflow-hidden">
                <div className="relative">
                  <iframe
                    title="Localisation Auto Prestige"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2160936969093!2d2.3002853156742085!3d48.870200179289385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fc4c8a0a7b1%3A0x47b3dcb80cd0a58!2sAv.%20des%20Champs-%C3%89lys%C3%A9es%2C%20Paris!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr"
                    width="100%"
                    height="220"
                    style={{ border: 0, filter: 'grayscale(1) invert(0.85) contrast(1.1)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    aria-label="Carte Google Maps — Auto Prestige, Champs-Élysées Paris"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent pointer-events-none" />
                </div>
                <div className="px-4 py-3 border-t border-white/[0.04]">
                  <a
                    href="https://maps.google.com/?q=Champs+Elysees+Paris"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4A017] text-xs tracking-widest uppercase hover:underline"
                  >
                    Ouvrir dans Google Maps →
                  </a>
                </div>
              </div>
            </RevealItem>
          </div>

          {/* Colonne droite : formulaire */}
          <div className="lg:col-span-2">
            <RevealItem delay={0.15}>
              <div className="mb-6">
                <h2 className="font-display text-2xl text-white font-semibold mb-2">
                  Envoyer un message
                </h2>
                <p className="text-white/30 text-sm">
                  Nous vous répondrons dans les 24 heures ouvrées.
                </p>
              </div>
              <ContactForm />
            </RevealItem>
          </div>
        </div>

        {/* Engagements bas de page */}
        <RevealItem delay={0.4}>
          <div className="mt-20 pt-12 border-t border-white/[0.05]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: '⚡',
                  title: 'Réponse rapide',
                  desc: 'Nous nous engageons à vous répondre dans les 24 heures ouvrées.',
                },
                {
                  icon: '🔒',
                  title: 'Données protégées',
                  desc: 'Vos informations personnelles restent confidentielles et sécurisées.',
                },
                {
                  icon: '🤝',
                  title: 'Sans engagement',
                  desc: 'Toute demande de contact est entièrement gratuite et sans obligation.',
                },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <h3 className="text-white/70 text-sm font-semibold mb-1">{title}</h3>
                    <p className="text-white/30 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealItem>
      </div>
    </motion.div>
  )
}
