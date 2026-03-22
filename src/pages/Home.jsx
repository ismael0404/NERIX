import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import LoadingScreen from '../components/LoadingScreen'
import BackToTop from '../components/BackToTop'
import '../styles/main.css'

export default function Home() {
  const canvasRef = useRef(null)
  const solutionsBtnRef = useRef(null)
  const contactBtnRef = useRef(null)

  // Particle canvas animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let width, height

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * devicePixelRatio
      canvas.height = height * devicePixelRatio
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(devicePixelRatio, devicePixelRatio)
    }
    window.addEventListener('resize', resize)
    resize()

    const PARTICLE_COUNT = 60
    const MAX_DISTANCE = 150
    const PARTICLE_RADIUS_MIN = 4
    const PARTICLE_RADIUS_MAX = 7
    const REPULSION_RADIUS = 180
    const REPULSION_FORCE = 0.15

    class Particle {
      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.radius = Math.random() * (PARTICLE_RADIUS_MAX - PARTICLE_RADIUS_MIN) + PARTICLE_RADIUS_MIN
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.opacity = Math.random() * 0.5 + 0.3
        this.colorAngle = Math.random() * 360
      }
      update(mouse) {
        this.colorAngle = (this.colorAngle + 0.2) % 360
        if (mouse.active) {
          let dx = this.x - mouse.x, dy = this.y - mouse.y
          let dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < REPULSION_RADIUS) {
            let force = (REPULSION_RADIUS - dist) / REPULSION_RADIUS * REPULSION_FORCE
            this.vx += (dx / dist) * force
            this.vy += (dy / dist) * force
            this.opacity = Math.min(0.8, this.opacity + 0.01)
          } else {
            this.opacity = Math.max(0.3, this.opacity - 0.005)
          }
        }
        this.x += this.vx
        this.y += this.vy
        if (this.x < this.radius) { this.x = this.radius; this.vx *= -0.7 }
        else if (this.x > width - this.radius) { this.x = width - this.radius; this.vx *= -0.7 }
        if (this.y < this.radius) { this.y = this.radius; this.vy *= -0.7 }
        else if (this.y > height - this.radius) { this.y = height - this.radius; this.vy *= -0.7 }
        this.vy *= 0.98
      }
      draw(ctx) {
        const hue = (this.colorAngle + 180) % 360
        const gradient = ctx.createRadialGradient(this.x, this.y, this.radius * 0.3, this.x, this.y, this.radius)
        gradient.addColorStop(0, `hsla(${hue}, 80%, 60%, ${this.opacity})`)
        gradient.addColorStop(1, `hsla(${(hue + 60) % 360}, 80%, 60%, ${this.opacity * 0.5})`)
        ctx.beginPath()
        ctx.fillStyle = gradient
        ctx.shadowColor = `hsla(${hue}, 80%, 60%, 0.4)`
        ctx.shadowBlur = 8
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle())
    const mouse = { x: 0, y: 0, active: false }
    const onMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true }
    const onMouseOut = () => { mouse.active = false }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseout', onMouseOut)

    function animate() {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) { p.update(mouse); p.draw(ctx) }
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        for (let j = i + 1; j < PARTICLE_COUNT; j++) {
          const p1 = particles[i], p2 = particles[j]
          const dx = p1.x - p2.x, dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < MAX_DISTANCE) {
            ctx.strokeStyle = `hsla(${(p1.colorAngle + p2.colorAngle) / 2}, 70%, 60%, ${(1 - dist / MAX_DISTANCE) * 0.3})`
            ctx.lineWidth = 1.5
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  // Button parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight
      if (solutionsBtnRef.current) {
        solutionsBtnRef.current.style.transform = `translate(${(x - 0.5) * 15}px, ${(y - 0.5) * 15}px) rotate(${(x - 0.5) * 2}deg)`
      }
      if (contactBtnRef.current) {
        contactBtnRef.current.style.transform = `translate(${(0.5 - x) * 15}px, ${(0.5 - y) * 15}px) rotate(${(0.5 - x) * 2}deg)`
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      <LoadingScreen />

      <div className="video-background">
        <video autoPlay muted loop id="bgVideo">
          <source src="/assets/videos/backg.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>

        <canvas id="particle-canvas" ref={canvasRef}></canvas>

        <div className="hero-content">
          <h1>NERIX</h1>
          <p>
            Chez NERIX, nous bâtissons un écosystème numérique intelligent, inclusif et éthique, propulsé par le code, l'IA avancée et le design de pointe.
            Nous plaçons l'innovation au service de votre IT pour transformer vos systèmes en leviers de performance durable.
            Nos solutions allient haute technologie, impact sociétal et accessibilité.
            Ensemble, créons un futur où le digital est synonyme de progrès humain.
          </p>

          <div className="btn-container">
            <Link to="/solutions" className="btn btn-primary" ref={solutionsBtnRef} id="solutionsBtn">Nos Solutions</Link>
            <Link to="/contact" className="btn btn-secondary" ref={contactBtnRef} id="contactBtn">Nous Contacter</Link>
          </div>
        </div>
      </div>

      <BackToTop />
    </>
  )
}
