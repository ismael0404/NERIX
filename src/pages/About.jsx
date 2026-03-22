import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BackToTop from '../components/BackToTop'
import '../styles/apropos.css'

export default function About() {
  // Scroll reveal animation
  useEffect(() => {
    const sections = document.querySelectorAll('section')
    sections.forEach(s => {
      s.style.opacity = '0'
      s.style.transform = 'translateY(30px)'
      s.style.transition = 'all 0.6s ease-out'
    })
    const revealSections = () => {
      sections.forEach(s => {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.85) {
          s.style.opacity = '1'
          s.style.transform = 'translateY(0)'
        }
      })
    }
    window.addEventListener('scroll', revealSections)
    revealSections()
    return () => window.removeEventListener('scroll', revealSections)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-bg" id="heroBg" style={{
          backgroundImage: "url('/assets/images/uo.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          height: '100vh'
        }}></div>
        <div className="particles" id="particles"></div>
        <div className="hero-content">
          <h1 className="hero-title">NERIX : L'intelligence au cœur de la technologie</h1>
          <p className="hero-subtitle">Chez NERIX, nous construisons des solutions technologiques innovantes qui transforment le quotidien. Alliant créativité, IA, objets connectés et expertise numérique, nous développons l'avenir digital de l'Afrique et au-delà.</p>
        </div>
      </section>

      {/* Identity Section */}
      <section className="identity-section">
        <div className="section-container">
          <div className="identity-content">
            <div className="identity-text">
              <h2 className="section-title">Qui sommes-nous ?</h2>
              <p>NERIX est une entreprise de technologie numérique fondée pour répondre aux besoins croissants en solutions intelligentes, digitales et durables.</p>
              <p>Fondée par une équipe de passionnés de technologie, d'innovation et de résolution de problèmes, NERIX est basée en Afrique mais avec une vision internationale.</p>
              <p>Nous intervenons dans des secteurs comme l'éducation, la santé, la finance, la logistique, le e-commerce, l'énergie et les services publics.</p>
              <p>Nous concevons des produits numériques sur mesure et proposons des services de développement web et mobile, IA, IOT, robotique, design UI/UX, et bien plus.</p>
              <div className="slogan">"L'ingéniosité africaine au service du monde numérique."</div>
            </div>
            <div className="identity-image">
              <img src="/assets/images/ne.png" alt="Équipe NERIX" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section" style={{
        backgroundImage: "url('/assets/images/gg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        opacity: 0.85,
        height: '100vh'
      }}>
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Notre mission</h2>
          </div>
          <div className="mission-content">
            <div className="mission-statement">Offrir des solutions technologiques intelligentes, inclusives et accessibles qui répondent aux défis locaux et globaux à travers l'IA, l'IOT et la créativité.</div>
            <div className="mission-points">
              {[
                { icon: 'fa-globe-africa', title: 'Réduire la fracture technologique', desc: 'En Afrique en rendant la technologie accessible à tous.' },
                { icon: 'fa-rocket', title: 'Accélérer la digitalisation', desc: 'Des entreprises et institutions avec des solutions adaptées.' },
                { icon: 'fa-brain', title: 'Promouvoir l\'usage responsable', desc: 'Et intelligent de l\'intelligence artificielle.' },
                { icon: 'fa-graduation-cap', title: 'Favoriser l\'émergence de talents', desc: 'Tech grâce à nos projets open source et pédagogiques.' },
              ].map((p, i) => (
                <div className="mission-point" key={i}>
                  <div className="point-icon"><i className={`fas ${p.icon}`}></i></div>
                  <h3 className="point-title">{p.title}</h3>
                  <p className="point-description">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section" style={{
        backgroundImage: "url('/assets/images/vv.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        opacity: 0.85,
        height: '100vh'
      }}>
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Notre vision</h2>
          </div>
          <div className="vision-content">
            <div className="vision-statement">Être un leader africain reconnu dans l'innovation technologique, la recherche appliquée et le développement de produits numériques intelligents.</div>
            <div className="vision-points">
              {[
                { icon: 'fa-flag', title: 'Une Afrique productrice', desc: 'De technologie, et non juste consommatrice.' },
                { icon: 'fa-globe', title: 'Des plateformes pensées localement', desc: 'Mais conçues pour le monde entier.' },
                { icon: 'fa-hands-helping', title: 'Une technologie inclusive', desc: 'Utile et humaine au service de tous.' },
              ].map((p, i) => (
                <div className="vision-point" key={i}>
                  <div className="point-icon"><i className={`fas ${p.icon}`}></i></div>
                  <h3 className="point-title">{p.title}</h3>
                  <p className="point-description">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Nos valeurs</h2>
          </div>
          <div className="values-grid">
            {[
              { icon: 'fa-lightbulb', title: 'Innovation', desc: 'Nous repoussons les limites de la technologie pour chaque projet, en cherchant toujours des solutions créatives et avant-gardistes.' },
              { icon: 'fa-handshake', title: 'Collaboration', desc: 'Avec nos clients, nos partenaires, et les communautés locales pour créer des solutions qui répondent aux vrais besoins.' },
              { icon: 'fa-shield-alt', title: 'Fiabilité', desc: 'Des solutions robustes, sécurisées, testées et durables qui garantissent la satisfaction et la confiance de nos clients.' },
              { icon: 'fa-heart', title: 'Impact Social', desc: 'Nos projets ont toujours une portée humaine et sociétale, visant à améliorer la vie des gens et des communautés.' },
              { icon: 'fa-bolt', title: 'Agilité', desc: "Capacité à s'adapter rapidement, apprendre et innover constamment dans un environnement technologique en évolution permanente." },
            ].map((v, i) => (
              <div className="value-card" key={i}>
                <div className="value-header">
                  <div className="value-icon"><i className={`fas ${v.icon}`}></i></div>
                  <h3 className="value-title">{v.title}</h3>
                </div>
                <p className="value-description">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="pillars-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Nos piliers technologiques</h2>
            <p className="section-subtitle">NERIX repose sur 5 piliers complémentaires qui font notre force</p>
          </div>
          <div className="pillars-grid">
            {[
              { num: 1, icon: 'fa-code', title: 'Développement Web & Mobile', desc: 'Sites modernes, applications mobiles performantes, outils sur mesure pour répondre à tous vos besoins digitaux.' },
              { num: 2, icon: 'fa-brain', title: 'Intelligence Artificielle', desc: 'Génération de texte, NLP, chatbots, IA prédictive et automatisation pour des solutions intelligentes.' },
              { num: 3, icon: 'fa-wifi', title: 'IOT & Réseaux', desc: 'Solutions connectées (capteurs, domotique, drones, robotique) pour un monde plus intelligent.' },
              { num: 4, icon: 'fa-paint-brush', title: 'Design UI/UX', desc: 'Interfaces modernes, tests utilisateurs et prototypage rapide pour des expériences utilisateur exceptionnelles.' },
              { num: 5, icon: 'fa-chart-line', title: 'Conseil & Stratégie Digitale', desc: "Accompagnement stratégique, communication et calendrier éditorial pour une présence digitale impactante." },
              { num: 6, icon: 'fa-helicopter', title: 'Drone & Technologies Aériennes', desc: 'Conception, pilotage et innovation en systèmes de drones autonomes pour la surveillance, la livraison et la recherche scientifique.' },
              { num: 7, icon: 'fa-shopping-cart', title: 'Vente Électronique', desc: 'Conception et gestion de plateformes e-commerce innovantes pour la vente de produits et services en ligne, avec une expérience utilisateur fluide et moderne dont NerixTechStore' },
            ].map((p) => (
              <div className="pillar-card" key={p.num}>
                <div className="pillar-number">{p.num}</div>
                <div className="pillar-icon"><i className={`fas ${p.icon}`}></i></div>
                <h3 className="pillar-title">{p.title}</h3>
                <p className="pillar-description">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Nos réalisations phares</h2>
            <p className="section-subtitle">Découvrez quelques-uns de nos projets emblématiques</p>
          </div>
          <div className="projects-grid">
            {[
              { img: '/assets/images/hexa.jpeg', title: 'HEXACORE', desc: 'Plateforme de gestion intelligente de projets & données avec dashboards personnalisés et outils collaboratifs.', link: '/solutions#hexacore' },
              { img: '/assets/images/lifesaver (1).webp', title: 'LifeSaver', desc: "Application de secours géolocalisée avec bouton SOS et notification des services d'urgence.", link: '/solutions#lifesaver' },
              { img: '/assets/images/jj.jpg', title: 'NERIX.AI', desc: "Solutions d'intelligence artificielle embarquées pour l'analyse de données et l'automatisation.", link: '/solutions#ai' },
              { img: '/assets/images/qq.jpg', title: 'NERIX Connect', desc: 'Pôle réseaux et objets connectés pour des solutions IOT innovantes.', link: '/solutions#connect' },
              { img: '/assets/images/ee.jpg', title: 'NERIX Lab', desc: "Pôle de prototypage et test d'innovations technologiques émergentes.", link: '/solutions#lab' },
            ].map((proj, i) => (
              <div className="project-card" key={i}>
                <div className="project-image"><img src={proj.img} alt={proj.title} /></div>
                <div className="project-content">
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-description">{proj.desc}</p>
                  <Link to={proj.link} className="project-link">En savoir plus <i className="fas fa-arrow-right"></i></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Notre équipe</h2>
            <p className="section-subtitle">Une équipe jeune, pluridisciplinaire, créative et technique</p>
          </div>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo"><img src="/assets/images/bn.jpg" alt="Directrice Technique" /></div>
              <h3 className="member-name">ADJE ANGE</h3>
              <p className="member-role">CTO NERIX</p>
              <p className="member-bio">"La technologie doit servir à résoudre des problèmes concrets."</p>
              <div className="member-social">
                <a href="https://www.linkedin.com/in/ange-emmanuel-stephane-adjé-0015472b9" target="_blank" rel="noreferrer"><i className="fab fa-linkedin-in"></i></a>
                <a href="mailto:NerixInnov@gmail.com"><i className="fas fa-envelope"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Pourquoi nous faire confiance ?</h2>
          </div>
          <div className="trust-points">
            {[
              { icon: 'fa-user-tie', text: "Une approche personnalisée à chaque projet, adaptée à vos besoins spécifiques et à votre secteur d'activité." },
              { icon: 'fa-headset', text: "Une écoute active de vos besoins et une réactivité forte tout au long du projet." },
              { icon: 'fa-network-wired', text: "Un réseau d'experts techniques, créatifs et stratégiques pour répondre à tous vos défis." },
              { icon: 'fa-map-marked-alt', text: "Une forte expérience dans l'écosystème numérique africain et ses spécificités." },
              { icon: 'fa-medal', text: "Une culture de l'excellence, de la documentation et du suivi client rigoureux." },
            ].map((t, i) => (
              <div className="trust-point" key={i}>
                <div className="trust-icon"><i className={`fas ${t.icon}`}></i></div>
                <p className="trust-text">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="partners-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Nos partenaires & clients</h2>
            <p className="section-subtitle">Nous collaborons avec des entreprises innovantes et des institutions engagées</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ensemble, donnons vie à vos idées</h2>
          <p className="cta-text">Vous avez un projet ? Parlons-en dès aujourd'hui pour construire la solution technologique qui répondra à vos besoins.</p>
          <div className="cta-buttons">
            <Link to="/contact" className="cta-button primary">Nous contacter <i className="fas fa-arrow-right"></i></Link>
            <Link to="/services" className="cta-button secondary">Découvrir nos services <i className="fas fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      <BackToTop />
    </>
  )
}
