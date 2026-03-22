import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-column">
          <h3>À propos de NERIX</h3>
          <p>NERIX combine technologie, créativité et intelligence pour bâtir des solutions numériques puissantes et adaptées aux réalités africaines et internationales.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.tiktok.com/@nerix54" target="_blank" rel="noreferrer"><i className="fab fa-tiktok"></i></a>
            <a href="https://www.linkedin.com/in/ange-emmanuel-stephane-adjé-0015472b9" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Nos Services</h3>
          <Link to="/services">Développement Web</Link>
          <Link to="/services">Applications Mobiles</Link>
          <Link to="/services">Intelligence Artificielle</Link>
          <Link to="/services">E-commerce</Link>
          <Link to="/services">Design UI/UX</Link>
        </div>

        <div className="footer-column">
          <h3>Solutions</h3>
          <Link to="/solutions">HEXACORE</Link>
          <Link to="/solutions">LifeSaver</Link>
          <Link to="/solutions">NERIX Lab</Link>
          <Link to="/solutions">NERIX Connect</Link>
          <Link to="/solutions">NERIX.AI</Link>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <p><i className="fas fa-map-marker-alt"></i> Abidjan, Côte d'Ivoire</p>
          <a href="tel:+2250575776919"><i className="fas fa-phone"></i> +225 05 75 77 69 19</a>
          <a href="tel:+2250503705533"><i className="fas fa-phone"></i> +225 05 03 70 55 33</a>
          <a href="tel:+2250556130245"><i className="fas fa-phone"></i> +225 05 56 13 02 45</a>
          <a href="mailto:NerixInnov@gmail.com"><i className="fas fa-envelope"></i> NerixInnov@gmail.com</a>
        </div>
      </div>

      <div className="copyright">
        <p>&copy; 2025 NERIX. Tous droits réservés.</p>
      </div>
    </footer>
  )
}
