import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import BackToTop from '../components/BackToTop'
import WhatsAppFloat from '../components/WhatsAppFloat'
import '../styles/contact.css'

const faqs = [
  { q: 'En combien de temps répondez-vous ?', a: "Nous nous engageons à répondre à toutes les demandes sous 24 à 48 heures ouvrées. Pour les demandes urgentes, vous pouvez nous contacter directement par téléphone." },
  { q: 'Quel type de projets acceptez-vous ?', a: "Nous accompagnons des projets dans divers domaines : développement web et mobile, intelligence artificielle, objets connectés (IoT), robotique, et solutions digitales innovantes. Si votre projet implique la technologie, nous pouvons probablement vous aider !" },
  { q: "Peut-on organiser un appel ?", a: "Absolument ! Après réception de votre demande via notre formulaire ou par email, nous organiserons un appel pour discuter plus en détail de votre projet et de vos besoins." },
  { q: "Quelles sont vos zones d'intervention ?", a: "Bien que basés en Côte d'Ivoire, nous travaillons avec des clients partout dans le monde. Nos solutions digitales peuvent être déployées internationalement, et nous pouvons organiser des réunions à distance." },
  { q: 'Proposez-vous des solutions clé en main ?', a: "Oui, nous proposons des solutions clé en main adaptées à vos besoins, de l'idée initiale au déploiement final, en passant par la conception, le développement et les tests." },
]

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null)
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', subject: '', message: '', rgpd: false })
  const [submitting, setSubmitting] = useState(false)
  const [formMsg, setFormMsg] = useState('')
  const [copied, setCopied] = useState({})

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(prev => ({ ...prev, [key]: true }))
      setTimeout(() => setCopied(prev => ({ ...prev, [key]: false })), 2000)
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setFormMsg('✅ Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.')
      setForm({ name: '', company: '', email: '', phone: '', subject: '', message: '', rgpd: false })
    }, 1500)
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
      <section className="contact-hero">
        <div className="hero-bg" id="heroBg" style={{ backgroundImage:"url('/assets/images/rr.jpg')", backgroundSize:'cover', backgroundPosition:'center', backgroundRepeat:'no-repeat', width:'100%', height:'100vh' }}></div>
        <div className="particles" id="particles"></div>
        <div className="hero-content">
          <h1 className="hero-title">Contactez NERIX</h1>
          <p className="hero-subtitle">Vous avez une idée, un besoin ou une mission ? Parlons-en. Notre équipe vous répond rapidement. Ensemble, construisons votre solution sur mesure.</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section" id="contact-form">
        <div className="section-container">
          <div className="contact-container">
            <div className="form-container">
              <h2 className="form-title">Envoyez-nous un message</h2>
              <form className="contact-form" id="nerixContactForm" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label required">Nom complet</label>
                  <input type="text" id="name" name="name" className="form-input" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label htmlFor="company" className="form-label">Entreprise / Organisation</label>
                  <input type="text" id="company" name="company" className="form-input" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label required">Adresse e-mail</label>
                  <input type="email" id="email" name="email" className="form-input" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Numéro de téléphone</label>
                  <input type="tel" id="phone" name="phone" className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
                <div className="form-group">
                  <label htmlFor="subject" className="form-label required">Sujet</label>
                  <select id="subject" name="subject" className="form-select" required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                    <option value="" disabled>Sélectionnez un sujet</option>
                    <option value="quote">Demande de devis</option>
                    <option value="collaboration">Collaboration / Partenariat</option>
                    <option value="ai-iot">Projet IA / IOT</option>
                    <option value="solutions">Nos solutions</option>
                    <option value="support">Support technique</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label required">Message détaillé</label>
                  <textarea id="message" name="message" className="form-textarea" required value={form.message} onChange={e => setForm({...form, message: e.target.value})}></textarea>
                </div>
                <div className="checkbox-group">
                  <input type="checkbox" id="rgpd" name="rgpd" className="checkbox-input" required checked={form.rgpd} onChange={e => setForm({...form, rgpd: e.target.checked})} />
                  <label htmlFor="rgpd" className="checkbox-label">
                    J'accepte que mes informations soient utilisées dans le cadre de cette prise de contact conformément à notre <a href="#">politique de confidentialité</a>.
                  </label>
                </div>
                <button type="submit" className="submit-button" id="submitButton" disabled={submitting}>
                  {submitting ? <><i className="fas fa-spinner fa-spin"></i> Envoi en cours...</> : 'Envoyer le message'}
                </button>
                {formMsg && <div className="form-message" id="formMessage">{formMsg}</div>}
              </form>
            </div>

            <div className="contact-info">
              <h2 className="info-title">Coordonnées directes</h2>
              <div className="info-list">
                {[
                  { icon:'fa-envelope', label:'Email professionnel', text:'NerixInnov@gmail.com', key:'email', href:'mailto:NerixInnov@gmail.com' },
                  { icon:'fa-phone', label:'Téléphone', text:'+225 05 03 70 55 33', key:'phone', href:'tel:+2250503705533' },
                  { icon:'fa-globe', label:'Site web', text:'En cours de réglage', key:'web', href:'#' },
                ].map(item => (
                  <div className="info-item" key={item.key}>
                    <div className="info-icon"><i className={`fas ${item.icon}`}></i></div>
                    <div className="info-content">
                      <h3>{item.label}</h3>
                      <p>
                        <a href={item.href}>{item.text}</a>
                        <button className="copy-button copy-tooltip" onClick={() => handleCopy(item.text, item.key)}>
                          <i className={`fa${copied[item.key] ? 's fa-check' : 'r fa-copy'}`}></i>
                          <span className="tooltiptext">{copied[item.key] ? 'Copié !' : 'Copier'}</span>
                        </button>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Localisation</h2>
            <p className="section-subtitle">Retrouvez-nous ou contactez-nous à distance</p>
          </div>
          <div className="map-container">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.7552085982834!2d-4.0089504!3d5.3200235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1eb9a6d5e1eb5%3A0x3a9a7a1e0d4a3b1d!2sAbidjan%2C%20C%C3%B4te%20d%27Ivoire!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr" className="map-iframe" allowFullScreen="" loading="lazy" title="Localisation NERIX"></iframe>
          </div>
          <p className="map-message">Nos équipes sont mobiles et 100% digitales, mais nous opérons principalement depuis Abidjan.</p>
        </div>
      </section>

      {/* Social Section */}
      <section className="social-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Nos réseaux sociaux</h2>
            <p className="section-subtitle">Connectez-vous avec nous sur les plateformes digitales</p>
          </div>
          <div className="social-grid">
            <div className="social-item linkedin">
              <div className="social-icon"><i className="fab fa-linkedin-in"></i></div>
              <h3 className="social-title">LinkedIn</h3>
              <p className="social-username">NERIX</p>
              <a href="https://www.linkedin.com/company/nerix-innov" className="social-link" target="_blank" rel="noreferrer">Nous suivre</a>
            </div>
            <div className="social-item tiktok">
              <div className="social-icon"><i className="fab fa-tiktok"></i></div>
              <h3 className="social-title">TikTok</h3>
              <p className="social-username">nerix54</p>
              <a href="https://www.tiktok.com/@nerix54" className="social-link" target="_blank" rel="noreferrer">Voir nos vidéos</a>
            </div>
            <div className="social-item whatsapp">
              <div className="social-icon"><i className="fab fa-whatsapp"></i></div>
              <h3 className="social-title">WhatsApp</h3>
              <p className="social-username">Business</p>
              <a href="https://wa.me/2250503775033" className="social-link">Discuter</a>
            </div>
          </div>
          <p className="social-cta">Suivez-nous pour découvrir nos innovations chaque semaine</p>
        </div>
      </section>

      {/* Careers Section */}
      <section className="careers-section">
        <div className="section-container">
          <div className="careers-content">
            <h2 className="careers-title">Travailler avec nous</h2>
            <p className="careers-text">Vous êtes passionné(e) par la technologie, l'IA ou l'IoT ? Nous cherchons régulièrement des profils pour collaborer, développer ou innover.</p>
            <Link to="/careers" className="careers-button">Rejoindre l'équipe <i className="fas fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Questions fréquentes</h2>
            <p className="section-subtitle">Trouvez rapidement des réponses à vos questions</p>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, i) => (
              <div className={`faq-item${openFaq === i ? ' active' : ''}`} key={i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="faq-question">{faq.q}</div>
                <div className="faq-answer" style={{ display: openFaq === i ? 'block' : 'none' }}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="footer-cta" style={{ backgroundImage:"url('/assets/images/fff.jpg')", backgroundSize:'cover', backgroundPosition:'center', backgroundRepeat:'no-repeat', width:'100%', height:'100vh' }}>
        <div className="footer-cta-content">
          <h2 className="footer-cta-title">NERIX, la solution intelligente à vos défis numériques</h2>
          <p className="footer-cta-text">Une idée ? Un besoin ? Écrivez-nous dès maintenant pour discuter de votre projet.</p>
          <a href="https://wa.me/2250503775033" className="footer-cta-button">Nous contacter <i className="fas fa-arrow-right"></i></a>
        </div>
      </section>

      <WhatsAppFloat />
      <BackToTop />
    </>
  )
}
