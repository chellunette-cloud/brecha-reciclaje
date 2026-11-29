import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

/**
 * Navegación general de la aplicación.
 * Drawer lateral de altura completa con rutas independientes:
 * cada enlace abre únicamente la vista correspondiente.
 */
const SECCIONES = [
  { id: 'inicio', etiqueta: 'Inicio', ruta: '/' },
  { id: 'contexto', etiqueta: 'Contexto', ruta: '/contexto' },
  { id: 'brecha-reciclaje', etiqueta: 'La brecha del reciclaje', ruta: '/brecha-reciclaje' },
  { id: 'evidencia', etiqueta: 'Evidencia empírica', ruta: '/evidencia' },
  { id: 'dona-juana', etiqueta: 'Doña Juana', ruta: '/dona-juana' },
  { id: 'consecuencias', etiqueta: 'Consecuencias', ruta: '/consecuencias' },
  { id: 'visualizaciones', etiqueta: 'Visualizaciones', ruta: '/visualizaciones' },
  { id: 'aprende-reciclar', etiqueta: 'Aprende a reciclar', ruta: '/aprende-a-reciclar' },
  {
    id: 'encuentra-reciclaje',
    etiqueta: 'Encuentra dónde reciclar',
    ruta: '/encuentra-donde-reciclar',
  },
  { id: 'reflexion', etiqueta: 'Nuestra propuesta', ruta: '/nuestra-propuesta' },
]

function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const { pathname } = useLocation()

  // Cierra el drawer al cambiar de ruta (incluso con navegación directa).
  useEffect(() => {
    setAbierto(false)
  }, [pathname])

  // Bloquea el scroll de fondo, cierra con Escape y restaura todo al cerrar.
  useEffect(() => {
    if (!abierto) return undefined

    const desbordamientoAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const alPresionarTecla = (evento) => {
      if (evento.key === 'Escape') setAbierto(false)
    }
    document.addEventListener('keydown', alPresionarTecla)

    return () => {
      document.body.style.overflow = desbordamientoAnterior
      document.removeEventListener('keydown', alPresionarTecla)
    }
  }, [abierto])

  return (
    <>
      <header className="navbar">
        <Link className="navbar__boton-marca" to="/">
          RE·CICLA
        </Link>

        <button
          className="navbar__boton-menu"
          type="button"
          aria-label={abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          aria-expanded={abierto}
          aria-controls="panel-navegacion"
          onClick={() => setAbierto((valor) => !valor)}
        >
          {abierto ? <X size={26} /> : <Menu size={26} />}
        </button>
      </header>

      <button
        className={`navbar__velo ${abierto ? 'navbar__velo--visible' : ''}`}
        type="button"
        aria-label="Cerrar menú"
        aria-hidden={!abierto}
        tabIndex={abierto ? 0 : -1}
        onClick={() => setAbierto(false)}
      />

      <aside
        id="panel-navegacion"
        className={`navbar__panel ${abierto ? 'navbar__panel--abierto' : ''}`}
        aria-label="Menú de navegación"
        aria-hidden={!abierto}
      >
        <div className="navbar__panel-cabecera">
          <span className="navbar__panel-titulo">Explora RE·CICLA</span>
          <button
            className="navbar__boton-cerrar"
            type="button"
            aria-label="Cerrar menú de navegación"
            tabIndex={abierto ? 0 : -1}
            onClick={() => setAbierto(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav aria-label="Páginas de la aplicación">
          <ul className="navbar__lista">
            {SECCIONES.map((seccion, indice) => (
              <li key={seccion.id}>
                <NavLink
                  to={seccion.ruta}
                  end={seccion.ruta === '/'}
                  className={({ isActive }) =>
                    `navbar__enlace${isActive ? ' navbar__enlace--activo' : ''}`
                  }
                  tabIndex={abierto ? 0 : -1}
                  onClick={() => setAbierto(false)}
                >
                  <span className="navbar__indice">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  {seccion.etiqueta}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <p className="navbar__frase">
          Entender nuestros residuos. Transformar nuestra ciudad.
        </p>
      </aside>
    </>
  )
}

export default Navbar
