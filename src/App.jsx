import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

const Home      = lazy(() => import('./pages/Home'))
const About     = lazy(() => import('./pages/About'))
const Solutions = lazy(() => import('./pages/Solutions'))
const Services  = lazy(() => import('./pages/Services'))
const Contact   = lazy(() => import('./pages/Contact'))
const Careers   = lazy(() => import('./pages/Careers'))
const Shop      = lazy(() => import('./pages/Shop'))

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<div style={{minHeight:'100vh',background:'#0a0a1a'}}></div>}>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/about"     element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/services"  element={<Services />} />
          <Route path="/contact"   element={<Contact />} />
          <Route path="/careers"   element={<Careers />} />
          <Route path="/shop"      element={<Shop />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}

export default App
