import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Contexto from './components/Contexto.jsx'
import BrechaReciclaje from './components/BrechaReciclaje.jsx'
import EvidenciaEmpirica from './components/EvidenciaEmpirica.jsx'
import DonaJuana from './components/DonaJuana.jsx'
import Consecuencias from './components/Consecuencias.jsx'
import Visualizaciones from './components/Visualizaciones.jsx'
import AprendeReciclar from './components/AprendeReciclar.jsx'
import EncuentraReciclaje from './components/EncuentraReciclaje.jsx'
import Reflexion from './components/Reflexion.jsx'
import Footer from './components/Footer.jsx'

/**
 * Cada ruta muestra únicamente su propia vista.
 * El orden de declaración respeta el orden acordado de secciones.
 * Los componentes siguen siendo los placeholders originales.
 */
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/contexto" element={<Contexto />} />
          <Route path="/brecha-reciclaje" element={<BrechaReciclaje />} />
          <Route path="/evidencia" element={<EvidenciaEmpirica />} />
          <Route path="/dona-juana" element={<DonaJuana />} />
          <Route path="/consecuencias" element={<Consecuencias />} />
          <Route path="/visualizaciones" element={<Visualizaciones />} />
          <Route path="/aprende-a-reciclar" element={<AprendeReciclar />} />
          <Route path="/encuentra-donde-reciclar" element={<EncuentraReciclaje />} />
          <Route path="/nuestra-propuesta" element={<Reflexion />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
