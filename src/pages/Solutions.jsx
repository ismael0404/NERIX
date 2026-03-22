import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import BackToTop from '../components/BackToTop'
import '../styles/solutions.css'

export default function Solutions() {
  const location = useLocation()

  // Scroll to hash anchor on mount/hash change
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const el = document.querySelector(location.hash)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [location.hash])

  // Scroll reveal
  useEffect(() => {
    const sections = document.querySelectorAll('section')
    sections.forEach(s => {
      s.style.opacity = '0'
      s.style.transform = 'translateY(30px)'
      s.style.transition = 'all 0.6s ease-out'
    })
    const reveal = () => {
      sections.forEach(s => {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.85) {
          s.style.opacity = '1'; s.style.transform = 'translateY(0)'
        }
      })
    }
    window.addEventListener('scroll', reveal)
    reveal()
    return () => window.removeEventListener('scroll', reveal)
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="solution-hero">
        <div className="hero-bg" id="heroBg" style={{
          backgroundImage: "url('/assets/images/mmm.jpg')",
          backgroundSize: 'cover', backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat', width: '100%', height: '100vh'
        }}></div>
        <div className="particles" id="particles-js"></div>
        <div className="hero-content">
          <h1 className="hero-title">Nos Solutions Technologiques</h1>
          <p className="hero-subtitle">Découvrez en détail nos innovations conçues pour transformer votre entreprise et répondre aux défis technologiques actuels</p>
        </div>
      </section>

      {/* Solution Navigation */}
      <nav className="solution-nav">
        <ul className="solution-nav-list">
          {[
            { hash: '#connect', icon: 'fa-link', label: 'NERIX Connect' },
            { hash: '#ai', icon: 'fa-brain', label: 'NERIX.AI' },
            { hash: '#lifesaver', icon: 'fa-heartbeat', label: 'LifeSaver' },
            { hash: '#hexacore', icon: 'fa-cubes', label: 'HEXACORE' },
            { hash: '#lab', icon: 'fa-flask', label: 'NERIX Lab' },
          ].map((item) => (
            <li className="solution-nav-item" key={item.hash}>
              <a href={item.hash} className={`solution-nav-link${location.hash === item.hash ? ' active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.querySelector(item.hash)
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  window.history.pushState(null, '', item.hash)
                }}>
                <i className={`fas ${item.icon}`}></i>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* NERIX Connect */}
      <section id="connect" className="solution-section">
        <div className="solution-header">
          <div className="solution-icon"><i className="fas fa-link floating"></i></div>
          <div>
            <h2 className="solution-title">NERIX Connect</h2>
            <p className="solution-subtitle">Services Web & Réseau pour Entreprises</p>
          </div>
        </div>
        <div className="solution-content">
          <div>
            <div className="solution-description">
              <p>NERIX Connect est bien plus qu'une simple plateforme de services numériques. C'est un écosystème complet conçu pour répondre aux besoins croissants des PME, institutions et collectivités en matière d'infrastructure numérique et de connectivité.</p>
              <p>Notre solution combine puissance technologique et simplicité d'utilisation pour offrir une expérience sans friction à nos clients.</p>
            </div>
            <div className="solution-features">
              {[
                { icon: 'fa-laptop-code', title: 'Développement Web & Mobile', items: ['Sites vitrine sur-mesure avec gestion de contenu intuitive', 'Boutiques e-commerce avec paiements sécurisés et gestion de stocks', 'Applications mobiles hybrides (iOS/Android) performantes', 'Interfaces administrateur complètes avec tableaux de bord analytiques', 'Intégration API avec vos systèmes existants'] },
                { icon: 'fa-network-wired', title: 'Infrastructure Réseau', items: ['Audit complet de votre infrastructure existante', 'Conception de réseaux locaux sécurisés (LAN/VLAN)', "Mise en place de pare-feu et systèmes de prévention d'intrusion", 'Configuration de réseaux sans fil haute performance', 'Solutions de connectivité inter-sites sécurisées'] },
                { icon: 'fa-cloud', title: 'Hébergement & Cloud', items: ['Hébergement web haute disponibilité avec SSL inclus', 'Solutions cloud scalables avec stockage sécurisé', "Sauvegardes automatiques et plan de reprise d'activité", 'Enregistrement et gestion de noms de domaine', 'Services email professionnels avec antispam'] },
              ].map((cat, i) => (
                <div className="feature-category" key={i}>
                  <h3 className="feature-category-title"><i className={`fas ${cat.icon}`}></i> {cat.title}</h3>
                  <ul className="feature-list">{cat.items.map((item, j) => <li className="feature-item" key={j}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="tech-stack">
              <h3 className="tech-stack-title">Technologies Clés</h3>
              <div className="tech-badges">
                {[['fa-html5','HTML5'],['fa-css3-alt','CSS3'],['fa-js','JavaScript'],['fa-react','React'],['fa-laravel','Laravel'],['fa-database fa','MySQL'],['fa-server fa','Docker'],['fa-router fa','MikroTik']].map(([icon,label])=>(
                  <span className="tech-badge" key={label}><i className={`fa${icon.startsWith('fa-') && !icon.includes(' fa') ? 'b' : 's'} ${icon.split(' ')[0]}`}></i> {label}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="solution-image"><img src="/assets/images/qq.jpg" alt="NERIX Connect Interface" /></div>
        </div>
        <div className="use-cases">
          <h3 className="use-cases-title">Cas d'Utilisation Concrets</h3>
          <div className="use-cases-grid">
            {[
              { icon: 'fa-store', title: 'Boutique en ligne clé en main', desc: 'Pour un client souhaitant lancer son commerce électronique avec gestion des stocks, paiements en ligne et suivi des commandes.' },
              { icon: 'fa-city', title: 'Réseau municipal sécurisé', desc: 'Pour une mairie nécessitant interconnecter ses services avec une infrastructure réseau fiable et sécurisée.' },
              { icon: 'fa-school', title: 'Plateforme éducative', desc: 'Pour une école désirant une plateforme avec cours en ligne, gestion des étudiants et espace collaboratif.' },
            ].map((uc, i) => (
              <div className="use-case-card" key={i}>
                <div className="use-case-icon"><i className={`fas ${uc.icon}`}></i></div>
                <h4 className="use-case-title">{uc.title}</h4>
                <p className="use-case-description">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NERIX.AI */}
      <section id="ai" className="solution-section">
        <div className="solution-header">
          <div className="solution-icon"><i className="fas fa-brain floating"></i></div>
          <div>
            <h2 className="solution-title">NERIX.AI</h2>
            <p className="solution-subtitle">Intelligence Artificielle au service du quotidien</p>
          </div>
        </div>
        <div className="solution-content">
          <div>
            <div className="solution-description">
              <p>NERIX.AI représente le cœur intelligent de notre écosystème technologique. Cette plateforme d'intelligence artificielle modulaire alimente toutes nos autres solutions tout en étant disponible comme produit autonome.</p>
              <p>Nous développons des modèles spécialement adaptés aux besoins africains, avec une attention particulière aux défis linguistiques et contextuels de la région.</p>
            </div>
            <div className="solution-features">
              {[
                { icon: 'fa-language', title: 'Traitement du Langage Naturel (NLP)', items: ['Chatbots multilingues avec compréhension contextuelle', 'Analyse de sentiment et classification de texte', 'Traduction automatique incluant des langues locales', 'Résumé automatique de documents longs', 'Reconnaissance vocale et synthèse de la parole'] },
                { icon: 'fa-eye', title: 'Vision par Ordinateur', items: ["Reconnaissance faciale avec détection d'émotions", "Détection d'objets et classification d'images", 'Lecture automatique de documents (OCR amélioré)', 'Analyse vidéo en temps réel', "Applications médicales (détection d'anomalies)"] },
                { icon: 'fa-chart-line', title: 'Analyse Prédictive', items: ['Modèles de prévision pour les ventes et tendances', "Détection d'anomalies dans les données financières", "Optimisation des chaînes d'approvisionnement", 'Recommandations personnalisées', 'Maintenance prédictive pour équipements industriels'] },
              ].map((cat, i) => (
                <div className="feature-category" key={i}>
                  <h3 className="feature-category-title"><i className={`fas ${cat.icon}`}></i> {cat.title}</h3>
                  <ul className="feature-list">{cat.items.map((item, j) => <li className="feature-item" key={j}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="tech-stack">
              <h3 className="tech-stack-title">Technologies Clés</h3>
              <div className="tech-badges">
                {['Python','TensorFlow','PyTorch','spaCy','OpenCV','FastAPI'].map(t => <span className="tech-badge" key={t}>{t}</span>)}
              </div>
            </div>
          </div>
          <div className="solution-image"><img src="/assets/images/jj.jpg" alt="NERIX.AI Dashboard" /></div>
        </div>
        <div className="use-cases">
          <h3 className="use-cases-title">Applications Concrètes</h3>
          <div className="use-cases-grid">
            {[
              { icon: 'fa-headset', title: 'Assistant Client Multilingue', desc: "Pour une banque nécessitant un chatbot comprenant le français, l'anglais et des langues locales pour le service client." },
              { icon: 'fa-camera', title: 'Surveillance Intelligente', desc: "Pour un aéroport désirant détecter automatiquement les comportements suspects ou objets abandonnés." },
              { icon: 'fa-file-invoice', title: 'Traitement Automatique de Documents', desc: "Pour une administration devant digitaliser et classifier des milliers de documents papier." },
            ].map((uc, i) => (
              <div className="use-case-card" key={i}>
                <div className="use-case-icon"><i className={`fas ${uc.icon}`}></i></div>
                <h4 className="use-case-title">{uc.title}</h4>
                <p className="use-case-description">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LifeSaver */}
      <section id="lifesaver" className="solution-section">
        <div className="solution-header">
          <div className="solution-icon"><i className="fas fa-heartbeat floating"></i></div>
          <div>
            <h2 className="solution-title">LifeSaver</h2>
            <p className="solution-subtitle">Plateforme intelligente de secours & santé</p>
          </div>
        </div>
        <div className="solution-content">
          <div>
            <div className="solution-description">
              <p>LifeSaver est bien plus qu'une application de santé - c'est un écosystème complet qui relie les citoyens, les services de secours et les établissements de santé en temps réel.</p>
              <p>Notre solution combine matériel connecté, applications mobiles et intelligence artificielle pour sauver des vies et améliorer la prise en charge médicale.</p>
            </div>
            <div className="solution-features">
              {[
                { icon: 'fa-bell', title: "Système d'Urgence", items: ["Alerte d'urgence en un clic avec géolocalisation précise","Bouton physique connecté pour les personnes âgées","Notification simultanée aux secours, proches et hôpitaux","Directives en temps réel jusqu'à l'arrivée des secours","Intégration avec les centres d'appels d'urgence locaux"] },
                { icon: 'fa-file-medical', title: 'Dossier Médical', items: ['Fiche médicale numérique accessible en situation d\'urgence','Historique médical complet et sécurisé','Alertes pour allergies et contre-indications médicamenteuses','Carte LifeSaver avec QR code d\'identification','Partage contrôlé des données avec professionnels de santé'] },
                { icon: 'fa-chart-bar', title: 'Santé Publique', items: ['Cartographie en temps réel des urgences médicales',"Détection précoce d'épidémies via l'IA",'Statistiques anonymisées pour la recherche médicale','Optimisation des ressources hospitalières','Système d\'alerte pour les crises sanitaires'] },
              ].map((cat, i) => (
                <div className="feature-category" key={i}>
                  <h3 className="feature-category-title"><i className={`fas ${cat.icon}`}></i> {cat.title}</h3>
                  <ul className="feature-list">{cat.items.map((item, j) => <li className="feature-item" key={j}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="tech-stack">
              <h3 className="tech-stack-title">Technologies Clés</h3>
              <div className="tech-badges">
                {['React Native','Firebase','Google Maps API','QR Code API','IoT Hardware'].map(t => <span className="tech-badge" key={t}>{t}</span>)}
              </div>
            </div>
          </div>
          <div className="solution-image"><img src="/assets/images/lifesaver (1).webp" alt="LifeSaver Application" /></div>
        </div>
        <div className="use-cases">
          <h3 className="use-cases-title">Scénarios d'Urgence</h3>
          <div className="use-cases-grid">
            {[
              { icon: 'fa-car-crash', title: 'Accident de la Route', desc: 'Alerte automatique aux secours avec position exacte et informations médicales des victimes.' },
              { icon: 'fa-heart', title: 'Arrêt Cardiaque', desc: 'Guidage pas à pas pour la RCP et localisation des défibrillateurs les plus proches.' },
              { icon: 'fa-allergies', title: 'Réaction Allergique', desc: "Alerte aux urgences avec accès immédiat au protocole de soins du patient." },
            ].map((uc, i) => (
              <div className="use-case-card" key={i}>
                <div className="use-case-icon"><i className={`fas ${uc.icon}`}></i></div>
                <h4 className="use-case-title">{uc.title}</h4>
                <p className="use-case-description">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HEXACORE */}
      <section id="hexacore" className="solution-section">
        <div className="solution-header">
          <div className="solution-icon"><i className="fas fa-cubes floating"></i></div>
          <div>
            <h2 className="solution-title">HEXACORE</h2>
            <p className="solution-subtitle">Système digital modulaire pour entreprises</p>
          </div>
        </div>
        <div className="solution-content">
          <div>
            <div className="solution-description">
              <p>HEXACORE représente l'aboutissement de notre vision pour la digitalisation des entreprises africaines. Cette plateforme tout-en-un offre une suite complète de modules interconnectés qui s'adaptent à la croissance de votre organisation.</p>
              <p>Contrairement aux solutions rigides du marché, HEXACORE évolue avec votre entreprise, vous permettant d'activer ou désactiver des modules selon vos besoins actuels.</p>
            </div>
            <div className="solution-features">
              {[
                { icon: 'fa-users', title: 'Gestion Relation Client (CRM)', items: ['Suivi 360° des clients et prospects','Automatisation des campagnes marketing','Gestion des pipelines de vente','Analyse prédictive des comportements clients','Intégration avec canaux sociaux et email'] },
                { icon: 'fa-boxes', title: 'Gestion des Opérations (ERP)', items: ['Gestion des stocks en temps réel',"Chaîne d'approvisionnement intelligente",'Suivi de production et contrôle qualité','Maintenance des équipements','Planification des ressources'] },
                { icon: 'fa-money-bill-wave', title: 'Finance & Comptabilité', items: ['Facturation électronique et gestion des paiements','Comptabilité automatique avec rapports fiscaux','Gestion des dépenses et notes de frais','Prévisions financières et analyse des performances','Intégration avec les systèmes bancaires'] },
              ].map((cat, i) => (
                <div className="feature-category" key={i}>
                  <h3 className="feature-category-title"><i className={`fas ${cat.icon}`}></i> {cat.title}</h3>
                  <ul className="feature-list">{cat.items.map((item, j) => <li className="feature-item" key={j}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="tech-stack">
              <h3 className="tech-stack-title">Technologies Clés</h3>
              <div className="tech-badges">
                {['Laravel','React.js','MySQL','Node.js','GraphQL'].map(t => <span className="tech-badge" key={t}>{t}</span>)}
              </div>
            </div>
          </div>
          <div className="solution-image"><img src="/assets/images/hexa.jpeg" alt="HEXACORE Interface" /></div>
        </div>
        <div className="use-cases">
          <h3 className="use-cases-title">Modules Disponibles</h3>
          <div className="use-cases-grid">
            {[
              { icon: 'fa-truck', title: 'Gestion Logistique', desc: 'Optimisation des routes de livraison et suivi en temps réel des marchandises.' },
              { icon: 'fa-user-tie', title: 'Ressources Humaines', desc: 'Gestion des employés, paie, congés et évaluations de performance.' },
              { icon: 'fa-chart-pie', title: 'Business Intelligence', desc: 'Tableaux de bord interactifs et analyses prédictives pour la prise de décision.' },
            ].map((uc, i) => (
              <div className="use-case-card" key={i}>
                <div className="use-case-icon"><i className={`fas ${uc.icon}`}></i></div>
                <h4 className="use-case-title">{uc.title}</h4>
                <p className="use-case-description">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NERIX Lab */}
      <section id="lab" className="solution-section">
        <div className="solution-header">
          <div className="solution-icon"><i className="fas fa-flask floating"></i></div>
          <div>
            <h2 className="solution-title">NERIX Lab</h2>
            <p className="solution-subtitle">Drones, IoT & Robotique</p>
          </div>
        </div>
        <div className="solution-content">
          <div>
            <div className="solution-description">
              <p>NERIX Lab est notre laboratoire d'innovation où nous repoussons les limites des technologies émergentes. Ce département combine recherche appliquée et développement pratique pour créer des solutions concrètes aux défis africains.</p>
              <p>Nos prototypes deviennent souvent des produits à part entière, comme nos drones de surveillance ou nos capteurs agricoles intelligents.</p>
            </div>
            <div className="solution-features">
              {[
                { icon: 'fa-drone', title: 'Systèmes Drone', items: ['Drones autonomes pour la surveillance de territoires','Cartographie aérienne et modélisation 3D','Livraison médicale en zones reculées',"Inspection d'infrastructures (lignes électriques, ponts)",'Agriculture de précision (analyse des cultures)'] },
                { icon: 'fa-wifi', title: "Internet des Objets (IoT)", items: ["Capteurs environnementaux (qualité de l'air, eau)",'Suivi d\'actifs en temps réel (géolocalisation)','Maisons et villes intelligentes','Monitoring industriel (température, vibration)','Solutions énergétiques intelligentes'] },
                { icon: 'fa-robot', title: 'Robotique Autonome', items: ['Assistants robotisés pour personnes âgées','Nettoyage et maintenance automatique','Logistique et gestion d\'entrepôt','Robots éducatifs pour l\'enseignement STEM','Prototypes pour l\'agriculture automatisée'] },
              ].map((cat, i) => (
                <div className="feature-category" key={i}>
                  <h3 className="feature-category-title"><i className={`fas ${cat.icon}`}></i> {cat.title}</h3>
                  <ul className="feature-list">{cat.items.map((item, j) => <li className="feature-item" key={j}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="tech-stack">
              <h3 className="tech-stack-title">Technologies Clés</h3>
              <div className="tech-badges">
                {['C++','Python','ROS','TensorFlow Lite','LoRa'].map(t => <span className="tech-badge" key={t}>{t}</span>)}
              </div>
            </div>
          </div>
          <div className="solution-image"><img src="/assets/images/ee.jpg" alt="NERIX Lab Prototypes" /></div>
        </div>
        <div className="use-cases">
          <h3 className="use-cases-title">Projets en Cours</h3>
          <div className="use-cases-grid">
            {[
              { icon: 'fa-seedling', title: 'Drone Agricole Intelligent', desc: "Pour l'analyse des cultures et l'application ciblée d'engrais/pesticides." },
              { icon: 'fa-hand-holding-medical', title: 'Robot Assistant Médical', desc: 'Pour le transport autonome de médicaments dans les hôpitaux.' },
              { icon: 'fa-water', title: 'Réseau de Capteurs Hydriques', desc: "Pour le monitoring de la qualité de l'eau en temps réel." },
            ].map((uc, i) => (
              <div className="use-case-card" key={i}>
                <div className="use-case-icon"><i className={`fas ${uc.icon}`}></i></div>
                <h4 className="use-case-title">{uc.title}</h4>
                <p className="use-case-description">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BackToTop />
    </>
  )
}
