import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BackToTop from '../components/BackToTop'
import WhatsAppFloat from '../components/WhatsAppFloat'
import '../styles/recrutement.css'

const benefits = [
  { icon: 'fa-rocket', title: 'Projets innovants', desc: "Travailler sur des projets technologiques de pointe qui repoussent les limites de l'innovation en Afrique et au-delà." },
  { icon: 'fa-graduation-cap', title: 'Formation continue', desc: 'Accès à des formations, conférences et ressources pour développer constamment vos compétences.' },
  { icon: 'fa-heartbeat', title: 'Santé & Bien-être', desc: 'Couverture santé complète et programmes de bien-être pour prendre soin de nos équipes.' },
  { icon: 'fa-globe-africa', title: 'Impact social', desc: "Contribuez à des solutions qui améliorent concrètement la vie des populations africaines." },
  { icon: 'fa-code-branch', title: 'Flexibilité', desc: 'Horaires flexibles et possibilité de télétravail pour concilier vie professionnelle et personnelle.' },
  { icon: 'fa-users', title: 'Équipe dynamique', desc: "Rejoignez une équipe jeune, talentueuse et passionnée par la technologie et l'innovation." },
]

const steps = [
  { num: 1, title: 'Candidature', desc: 'Postulez en ligne ou envoyez-nous votre CV et lettre de motivation.' },
  { num: 2, title: 'Évaluation', desc: 'Notre équipe examine votre profil sous 5 jours ouvrés.' },
  { num: 3, title: 'Entretien', desc: 'Entretien téléphonique ou vidéo avec notre responsable RH.' },
  { num: 4, title: 'Test technique', desc: 'Pour les postes techniques, évaluation de vos compétences.' },
  { num: 5, title: 'Décision', desc: "Réponse finale sous 48h après le dernier entretien." },
]

export default function Careers() {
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
      <section className="careers-hero">
        <div className="hero-bg" id="heroBg" style={{ backgroundImage:"url('/assets/images/ll.jpg')", backgroundSize:'cover', backgroundPosition:'center', backgroundRepeat:'no-repeat', width:'100%', height:'100vh' }}></div>
        <div className="particles" id="particles"></div>
        <div className="hero-content">
          <h1 className="hero-title">Rejoignez NERIX</h1>
          <p className="hero-subtitle">Construisez l'avenir technologique avec nous. Chez NERIX, nous repoussons les limites de l'innovation et recherchons des talents passionnés pour nous accompagner dans cette aventure.</p>
          <a href="#jobs" className="hero-button" onClick={e => { e.preventDefault(); document.querySelector('#jobs')?.scrollIntoView({ behavior:'smooth' }) }}>Voir nos offres <i className="fas fa-arrow-down"></i></a>
        </div>
      </section>

      {/* Status Section */}
      <section className="status-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Statut de recrutement</h2>
            <p className="section-subtitle">Découvrez nos opportunités actuelles et rejoignez notre équipe</p>
          </div>
          <div className="status-card not-recruiting">
            <div className="status-icon"><i className="fas fa-pause-circle"></i></div>
            <h3 className="status-title">Recrutement en pause</h3>
            <p className="status-text">Nous ne recrutons pas activement pour le moment, mais vous pouvez toujours nous envoyer votre candidature spontanée.</p>
            <p className="status-update">Dernière mise à jour : 30 juin 2025</p>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="jobs-section" id="jobs">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Nos offres d'emploi</h2>
            <p className="section-subtitle">Découvrez les postes actuellement disponibles chez NERIX</p>
          </div>
          <div className="no-jobs">
            <div className="no-jobs-icon"><i className="fas fa-user-clock"></i></div>
            <h3 className="no-jobs-title">Aucun poste disponible actuellement</h3>
            <p className="no-jobs-text">Nous ne recrutons pas pour le moment, mais vous pouvez nous envoyer votre candidature spontanée. Nous la conserverons et vous contacterons si une opportunité correspond à votre profil.</p>
            <a href="https://mail.google.com/mail/?view=cm&to=NerixInnov@gmail.com" target="_blank" rel="noreferrer" className="spontaneous-button">Candidature spontanée</a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Avantages chez NERIX</h2>
            <p className="section-subtitle">Découvrez pourquoi rejoindre NERIX est une opportunité unique</p>
          </div>
          <div className="benefits-grid">
            {benefits.map((b, i) => (
              <div className="benefit-card" key={i}>
                <div className="benefit-icon"><i className={`fas ${b.icon}`}></i></div>
                <h3 className="benefit-title">{b.title}</h3>
                <p className="benefit-description">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Notre processus de recrutement</h2>
            <p className="section-subtitle">Transparence et simplicité pour vous accompagner à chaque étape</p>
          </div>
          <div className="process-steps">
            {steps.map(s => (
              <div className="process-step" key={s.num}>
                <div className="step-number">{s.num}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-description">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="cta">
        <div className="cta-content">
          <h2 className="cta-title">Prêt à rejoindre l'aventure NERIX ?</h2>
          <p className="cta-text">Que vous trouviez ou non un poste correspondant à votre profil, n'hésitez pas à nous contacter. Nous sommes toujours à la recherche de talents passionnés.</p>
          <div className="cta-buttons">
            <a href="#jobs" className="cta-button" onClick={e => { e.preventDefault(); document.querySelector('#jobs')?.scrollIntoView({ behavior:'smooth' }) }}>Voir nos offres</a>
            <Link to="/contact" className="cta-button secondary">Nous contacter</Link>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
      <BackToTop />
    </>
  )
}
