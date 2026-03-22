import { useState, useEffect } from 'react'
import BackToTop from '../components/BackToTop'
import WhatsAppFloat from '../components/WhatsAppFloat'
import '../styles/shop.css'

// Countdown target: 90 days from now
const TARGET = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)

function useCountdown() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, TARGET - Date.now())
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

const features = [
  { icon: 'fa-shipping-fast', title: 'Livraison Instantanée', desc: 'Recevez vos produits en moins de 24h grâce à notre réseau de livraison par drone et notre technologie de transport quantique.' },
  { icon: 'fa-user-cog', title: 'Personnalisation Avancée', desc: 'Chaque produit est personnalisable selon vos préférences, avec des options de configuration uniques et exclusives.' },
  { icon: 'fa-headset', title: 'Support Premium', desc: "Notre équipe d'experts est disponible 24h/24 et 7j/7 pour vous accompagner dans l'utilisation de vos produits NERIX." },
  { icon: 'fa-recycle', title: 'Éco-Responsable', desc: 'Tous nos produits sont conçus avec des matériaux durables et respectueux de l\'environnement, avec un programme de recyclage intégré.' },
  { icon: 'fa-lock', title: 'Sécurité Maximale', desc: 'Transactions cryptées quantiquement et protection des données avancée pour garantir votre confidentialité absolue.' },
  { icon: 'fa-gem', title: 'Édition Exclusive', desc: 'Accédez à des produits en édition limitée et des collections exclusives disponibles uniquement sur NerixTechStore.' },
]

export default function Shop() {
  const { days, hours, minutes, seconds } = useCountdown()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleNotify = (e) => {
    e.preventDefault()
    setSubscribed(true)
    setEmail('')
  }

  useEffect(() => {
    const sections = document.querySelectorAll('section')
    sections.forEach(s => { s.style.opacity='0'; s.style.transform='translateY(30px)'; s.style.transition='all 0.6s ease-out' })
    const reveal = () => sections.forEach(s => { if (s.getBoundingClientRect().top < window.innerHeight * 0.85) { s.style.opacity='1'; s.style.transform='translateY(0)' } })
    window.addEventListener('scroll', reveal); reveal()
    return () => window.removeEventListener('scroll', reveal)
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="store-hero">
        <div className="hero-bg" id="heroBg" style={{ backgroundImage:"url('/assets/images/shop.jpg')", backgroundSize:'cover', backgroundPosition:'center', backgroundRepeat:'no-repeat', opacity:0.6, width:'100%', height:'100vh' }}></div>
        <div className="particles" id="particles"></div>
        <div className="hero-content">
          <div className="hero-badge">Bientôt Disponible</div>
          <h1 className="hero-title">NerixTechStore</h1>
          <p className="hero-subtitle">La boutique en ligne ultime pour les produits technologiques innovants de NERIX. Découvrez une expérience d'achat révolutionnaire.</p>
          <a href="#notification" className="hero-button" onClick={e => { e.preventDefault(); document.querySelector('#notification')?.scrollIntoView({ behavior:'smooth' }) }}>
            Être Notifié du Lancement <i className="fas fa-bell"></i>
          </a>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="coming-soon-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">En Cours de Conception</h2>
            <p className="section-subtitle">Nous travaillons dur pour créer une expérience d'achat exceptionnelle</p>
          </div>
          <div className="coming-soon-card">
            <div className="coming-soon-icon"><i className="fas fa-cogs"></i></div>
            <h3 className="coming-soon-title">NerixTechStore Arrive Bientôt</h3>
            <p className="coming-soon-text">Notre équipe d'experts travaille sans relâche pour développer une plateforme de vente en ligne révolutionnaire qui redéfinira votre expérience d'achat de produits technologiques. Soyez parmi les premiers à découvrir nos innovations exclusives.</p>
            <div className="countdown">
              {[{val: days, label:'Jours'}, {val: hours, label:'Heures'}, {val: minutes, label:'Minutes'}, {val: seconds, label:'Secondes'}].map(({val, label}) => (
                <div className="countdown-item" key={label}>
                  <div className="countdown-number">{String(val).padStart(2,'0')}</div>
                  <div className="countdown-label">{label}</div>
                </div>
              ))}
            </div>
            <a href="#notification" className="hero-button" onClick={e => { e.preventDefault(); document.querySelector('#notification')?.scrollIntoView({ behavior:'smooth' }) }}>
              Rester Informé <i className="fas fa-paper-plane"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Pourquoi NerixTechStore ?</h2>
            <p className="section-subtitle">Une expérience d'achat révolutionnaire conçue pour les passionnés de technologie</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon"><i className={`fas ${f.icon}`}></i></div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-description">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notification Section */}
      <section className="notification-section" id="notification">
        <div className="notification-content">
          <h2 className="notification-title">Soyez le Premier Informé</h2>
          <p className="notification-text">Inscrivez-vous pour recevoir une notification exclusive lors du lancement de NerixTechStore et bénéficiez d'offres spéciales de lancement.</p>
          {subscribed ? (
            <p style={{ color: '#00dc82', fontWeight: '600', fontSize: '1.1rem' }}>✅ Merci ! Vous serez notifié lors du lancement.</p>
          ) : (
            <form className="notification-form" id="notificationForm" onSubmit={handleNotify}>
              <input type="email" className="notification-input" placeholder="Votre adresse e-mail" required value={email} onChange={e => setEmail(e.target.value)} />
              <button type="submit" className="notification-button">S'Inscrire <i className="fas fa-paper-plane"></i></button>
            </form>
          )}
        </div>
      </section>

      <WhatsAppFloat />
      <BackToTop />
    </>
  )
}
