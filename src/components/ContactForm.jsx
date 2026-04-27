import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, X } from 'lucide-react'

// ============================================
// COMPOSANT CONTACTFORM — Formulaire de contact
// ============================================

// Valeurs initiales du formulaire
const initialState = {
  nom: '',
  email: '',
  telephone: '',
  message: '',
  voiture: '',
}

// Validation côté client
function validate(fields) {
  const errors = {}
  if (!fields.nom.trim()) errors.nom = 'Le nom est requis.'
  if (!fields.email.trim()) {
    errors.email = "L'email est requis."
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "L'adresse email n'est pas valide."
  }
  if (fields.telephone && !/^[\d\s\+\-\(\)]{6,20}$/.test(fields.telephone)) {
    errors.telephone = 'Le numéro de téléphone n\'est pas valide.'
  }
  if (!fields.message.trim()) {
    errors.message = 'Le message est requis.'
  } else if (fields.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères.'
  }
  return errors
}

export default function ContactForm({ voiturePre = '' }) {
  const [fields, setFields] = useState({ ...initialState, voiture: voiturePre })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  // Mise à jour d'un champ
  const handleChange = (e) => {
    const { name, value } = e.target
    setFields(prev => ({ ...prev, [name]: value }))
    // Valider en temps réel si le champ a déjà été touché
    if (touched[name]) {
      const newErrors = validate({ ...fields, [name]: value })
      setErrors(prev => ({ ...prev, [name]: newErrors[name] }))
    }
  }

  // Marquer un champ comme "touché" lors du blur
  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    const newErrors = validate(fields)
    setErrors(prev => ({ ...prev, [name]: newErrors[name] }))
  }

  // Soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault()
    // Valider tous les champs
    const allErrors = validate(fields)
    setErrors(allErrors)
    setTouched({ nom: true, email: true, telephone: true, message: true })

    if (Object.keys(allErrors).length > 0) return

    // Simulation d'envoi (pas de backend)
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  // Réinitialiser le formulaire
  const handleReset = () => {
    setFields({ ...initialState, voiture: voiturePre })
    setErrors({})
    setTouched({})
    setSubmitted(false)
  }

  // Message de succès
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-10 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D4A017]/10 border border-[#D4A017]/30 mb-6"
        >
          <CheckCircle size={28} className="text-[#D4A017]" />
        </motion.div>

        <h3 className="font-display text-2xl text-white mb-3">Message envoyé !</h3>
        <p className="text-white/40 text-sm mb-8 leading-relaxed">
          Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais,
          généralement sous 24h ouvrées.
        </p>

        <button onClick={handleReset} className="btn-outline-gold">
          Envoyer un autre message
        </button>
      </motion.div>
    )
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      noValidate
      className="glass-card p-6 sm:p-8"
      aria-label="Formulaire de contact"
    >
      {/* Grille : Nom + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        {/* Champ Nom */}
        <div>
          <label htmlFor="nom" className="block text-white/40 text-[10px] tracking-[0.15em] uppercase mb-2">
            Nom complet <span className="text-[#D4A017]">*</span>
          </label>
          <input
            id="nom"
            type="text"
            name="nom"
            value={fields.nom}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Jean Dupont"
            className={`input-dark ${errors.nom ? 'border-red-500/50' : ''}`}
            aria-required="true"
            aria-invalid={!!errors.nom}
            aria-describedby={errors.nom ? 'nom-error' : undefined}
          />
          <AnimatePresence>
            {errors.nom && (
              <motion.p
                id="nom-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1 text-red-400 text-xs mt-1.5"
                role="alert"
              >
                <AlertCircle size={11} />
                {errors.nom}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Champ Email */}
        <div>
          <label htmlFor="email" className="block text-white/40 text-[10px] tracking-[0.15em] uppercase mb-2">
            Email <span className="text-[#D4A017]">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={fields.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="jean@exemple.fr"
            className={`input-dark ${errors.email ? 'border-red-500/50' : ''}`}
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                id="email-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1 text-red-400 text-xs mt-1.5"
                role="alert"
              >
                <AlertCircle size={11} />
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Grille : Téléphone + Voiture */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        {/* Champ Téléphone */}
        <div>
          <label htmlFor="telephone" className="block text-white/40 text-[10px] tracking-[0.15em] uppercase mb-2">
            Téléphone <span className="text-white/20 text-[9px]">(optionnel)</span>
          </label>
          <input
            id="telephone"
            type="tel"
            name="telephone"
            value={fields.telephone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="+33 6 00 00 00 00"
            className={`input-dark ${errors.telephone ? 'border-red-500/50' : ''}`}
            aria-describedby={errors.telephone ? 'tel-error' : undefined}
          />
          <AnimatePresence>
            {errors.telephone && (
              <motion.p
                id="tel-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1 text-red-400 text-xs mt-1.5"
                role="alert"
              >
                <AlertCircle size={11} />
                {errors.telephone}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Champ Voiture (optionnel) */}
        <div>
          <label htmlFor="voiture" className="block text-white/40 text-[10px] tracking-[0.15em] uppercase mb-2">
            Véhicule d'intérêt <span className="text-white/20 text-[9px]">(optionnel)</span>
          </label>
          <input
            id="voiture"
            type="text"
            name="voiture"
            value={fields.voiture}
            onChange={handleChange}
            placeholder="Ex: BMW Série 5 2023"
            className="input-dark"
          />
        </div>
      </div>

      {/* Champ Message */}
      <div className="mb-6">
        <label htmlFor="message" className="block text-white/40 text-[10px] tracking-[0.15em] uppercase mb-2">
          Message <span className="text-[#D4A017]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={fields.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Décrivez votre projet ou posez vos questions..."
          rows={5}
          className={`input-dark resize-none ${errors.message ? 'border-red-500/50' : ''}`}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'msg-error' : undefined}
        />
        <AnimatePresence>
          {errors.message && (
            <motion.p
              id="msg-error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 text-red-400 text-xs mt-1.5"
              role="alert"
            >
              <AlertCircle size={11} />
              {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Note de confidentialité */}
      <p className="text-white/20 text-xs mb-6 leading-relaxed">
        Vos données sont utilisées uniquement pour traiter votre demande et ne seront pas partagées avec des tiers.
      </p>

      {/* Bouton d'envoi */}
      <button
        type="submit"
        disabled={loading}
        className="btn-gold w-full flex items-center justify-center gap-3 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-4 h-4 border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a] rounded-full"
            />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send size={15} />
            Envoyer le message
          </>
        )}
      </button>
    </motion.form>
  )
}
