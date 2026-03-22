import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navRef = useRef(null)
  const burgerRef = useRef(null)

  // Close menu/dropdown on route change
  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [location])

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (window.innerWidth > 992) return
      if (
        navRef.current && !navRef.current.contains(e.target) &&
        burgerRef.current && !burgerRef.current.contains(e.target)
      ) {
        setMenuOpen(false)
        setDropdownOpen(false)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  const isActive = (path) => location.pathname === path ? 'active' : ''

  const handleDropdownLinkClick = (e, to) => {
    if (window.innerWidth <= 992) {
      e.preventDefault()
      setDropdownOpen((prev) => !prev)
    }
  }

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="logo">
        <img src="/assets/images/ri.png" alt="Logo" className="logo-img" />
      </Link>

      <nav className={`nav-links${menuOpen ? ' active' : ''}`} ref={navRef}>
        <Link to="/" className={isActive('/')}>Accueil</Link>

        <div className={`dropdown${dropdownOpen ? ' active' : ''}`}>
          <Link
            to="/solutions"
            onClick={handleDropdownLinkClick}
            className={isActive('/solutions')}
          >
            Solutions <i className="fas fa-chevron-down"></i>
          </Link>
          <div className="dropdown-content">
            <Link to="/solutions#lifesaver">LIFESAVER</Link>
            <Link to="/solutions#hexacore">HEXACORE</Link>
            <Link to="/solutions#lab">NERIX LAB</Link>
            <Link to="/solutions#connect">NERIX CONNECT</Link>
            <Link to="/solutions#ai">NERIX.AI</Link>
          </div>
        </div>

        <Link to="/services" className={isActive('/services')}>Services</Link>
        <Link to="/about" className={isActive('/about')}>À propos</Link>
        <Link to="/contact" className={isActive('/contact')}>Contact</Link>
        <Link to="/careers" className={isActive('/careers')}>Carrières</Link>
        <Link to="/shop" className={isActive('/shop')}>TechStore</Link>
      </nav>

      <div
        ref={burgerRef}
        className={`burger${menuOpen ? ' active' : ''}`}
        onClick={() => {
          setMenuOpen((prev) => !prev)
          if (menuOpen) setDropdownOpen(false)
        }}
      >
        <div></div>
        <div></div>
        <div></div>
      </div>
    </header>
  )
}
