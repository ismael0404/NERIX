import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BackToTop from '../components/BackToTop'
import '../styles/service.css'

const services = [
  { icon: 'fa-globe', title: 'Développement Web', desc: 'Sites modernes, sécurisés et performants, adaptés à tous les supports avec responsive design. Intégration d\'API, gestion dynamique des données et optimisation SEO.', badges: ['HTML5','CSS3','JavaScript','PHP','Laravel','React.js'] },
  { icon: 'fa-mobile-alt', title: 'Applications Mobiles', desc: 'Applications intuitives et puissantes, compatibles Android/iOS. Interface utilisateur fluide, systèmes de notification, chat en temps réel et géolocalisation.', badges: ['React Native','Flutter','Firebase','Node.js','API Rest'] },
  { icon: 'fa-robot', title: 'Intelligence Artificielle', desc: 'Intégration d\'agents conversationnels, analyse de texte avec NLP, systèmes de recommandation et IA prédictive pour les données clients, ventes et risques.', badges: ['Python','TensorFlow','OpenAI','SpaCy','NLP'] },
  { icon: 'fa-shopping-cart', title: 'E-commerce & Site Vitrine', desc: 'Plateformes professionnelles prêtes à vendre avec paiements sécurisés, gestion de stocks, facturation et notification client. Sites vitrines avec storytelling.', badges: ['WordPress','Shopify','WooCommerce','Prestashop','Paiements'] },
  { icon: 'fa-paint-brush', title: 'Design UI/UX', desc: "Maquettes interactives, audit UX des plateformes existantes, création d'identités visuelles et prototypes cliquables pour une expérience utilisateur optimale.", badges: ['Figma','Adobe XD','Wireframes','Prototypes','A/B Testing'] },
  { icon: 'fa-database', title: 'Bases de Données', desc: 'Architecture de base de données relationnelle, systèmes CRUD avancés, administration de données volumineuses et sécurisation des accès.', badges: ['MySQL','PostgreSQL','MongoDB','CRUD','Sécurité'] },
  { icon: 'fa-network-wired', title: 'Réseaux & IOT', desc: 'Installation de réseaux Ethernet, VLAN et WiFi professionnels. Solutions IOT (capteurs, domotique, smart cities) et drones pour inspection, livraison, sécurité.', badges: ['Réseaux','VLAN','WiFi Pro','IOT','Drones'] },
  { icon: 'fa-flask', title: 'NERIX Lab', desc: 'Recherche & prototypage pour innover et tester les technologies émergentes. Création de prototypes techniques, tests, validation et Proof of Concept (POC).', badges: ['Prototypes','POC','Formations','Veille Tech','Innovation'] },
  { icon: 'fa-bullhorn', title: 'Communication Digitale', desc: 'Stratégie de communication ciblée, création de contenu (posts, visuels, vidéos, articles SEO), gestion de calendrier éditorial et community management.', badges: ['SEO','Social Media','Content','Community','KPIs'] },
  { icon: 'fa-shield-alt', title: 'Cybersécurité', desc: 'Analyse de vulnérabilités, sensibilisation à la sécurité numérique, mise en conformité RGPD et cryptage des données pour sécuriser vos échanges.', badges: ['Sécurité','RGPD','Cryptage','Audit','Protection'] },
  { icon: 'fa-cogs', title: 'Solutions Personnalisées', desc: "Développements sur mesure adaptés à votre secteur d'activité : e-learning, santé, transport, événementiel, projets publics ou ONG.", badges: ['Sur-mesure','E-learning','Santé','Transport','Événementiel'] },
]

const projects = [
  { img: '/assets/images/hexa.jpeg', title: 'HEXACORE', desc: 'Plateforme de gestion de projets & clients avec dashboards intelligents, assignation de tâches et reporting.', link: '/solutions#hexacore' },
  { img: '/assets/images/lifesaver (1).webp', title: 'LifeSaver', desc: "Application de secours en cas de danger avec bouton SOS, localisation et notification des secours.", link: '/solutions#lifesaver' },
  { img: '/assets/images/ety.jpg', title: 'NERIX.AI', desc: 'IA embarquée dans tous nos outils : chatbot, analyse de texte, recommandation et prévision.', link: '/solutions#ai' },
]

const benefits = [
  { icon: 'fa-search', title: 'Approche sur mesure', desc: 'Nous adaptons nos solutions à vos besoins spécifiques et à votre secteur d\'activité.' },
  { icon: 'fa-users', title: 'Équipe pluridisciplinaire', desc: 'Développeurs, designers, experts IA et IoT travaillent ensemble sur vos projets.' },
  { icon: 'fa-lock', title: 'Sécurité renforcée', desc: 'Nous intégrons la sécurité et la performance au cœur de chaque développement.' },
  { icon: 'fa-rocket', title: 'Accompagnement complet', desc: "De l'idée au déploiement, nous vous guidons à chaque étape de votre projet." },
]

export default function Services() {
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
      <section className="services-hero">
        <div className="hero-bg" id="heroBg" style={{ backgroundImage:"url('/assets/images/ff.jpg')", backgroundSize:'cover', backgroundPosition:'center', backgroundRepeat:'no-repeat', width:'100%', height:'100vh' }}></div>
        <div className="particles" id="particles"></div>
        <div className="hero-content">
          <h1 className="hero-title">Nos Services Technologiques</h1>
          <p className="hero-subtitle">Découvrez notre expertise pluridisciplinaire pour transformer vos idées en solutions digitales performantes</p>
        </div>
      </section>

      {/* Services Grid */}
      <div className="services-container">
        <div className="section-header">
          <h2 className="section-title">Ce que NERIX vous propose</h2>
          <p className="section-subtitle">Nous combinons technologie, créativité et intelligence pour bâtir des solutions numériques puissantes et adaptées aux réalités africaines et internationales</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon"><i className={`fas ${s.icon}`}></i></div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-description">{s.desc}</p>
              <div className="tech-badges">{s.badges.map(b => <span className="tech-badge" key={b}>{b}</span>)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Projects */}
      <section className="featured-projects">
        <div className="services-container">
          <div className="section-header">
            <h2 className="section-title">Nos projets phares</h2>
            <p className="section-subtitle">Découvrez quelques-unes de nos réalisations qui intègrent plusieurs de nos compétences</p>
          </div>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <div className="project-card" key={i}>
                <div className="project-image"><img src={p.img} alt={p.title} /></div>
                <div className="project-content">
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-description">{p.desc}</p>
                  <Link to={p.link} className="project-link">En savoir plus <i className="fas fa-arrow-right"></i></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="services-container">
          <div className="section-header">
            <h2 className="section-title">Pourquoi choisir NERIX ?</h2>
            <p className="section-subtitle">Notre approche unique et notre expertise font la différence</p>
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

      <BackToTop />
    </>
  )
}
