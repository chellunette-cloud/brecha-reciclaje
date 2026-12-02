import { ArrowRight, ArrowUp, Recycle, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Footer.css'

/**
 * Footer global de RE·CICLA.
 * Se renderiza fuera de Routes en App.jsx, por lo que debe funcionar
 * indistintamente en todas las rutas de la aplicación.
 */

const ENLACES = [
  { etiqueta: 'Inicio', ruta: '/' },
  { etiqueta: 'Doña Juana', ruta: '/dona-juana' },
  { etiqueta: 'Consecuencias', ruta: '/consecuencias' },
  { etiqueta: 'Visualizaciones', ruta: '/visualizaciones' },
  { etiqueta: 'Aprende a reciclar', ruta: '/aprende-a-reciclar' },
  { etiqueta: 'Encuentra dónde reciclar', ruta: '/encuentra-donde-reciclar' },
  { etiqueta: 'Nuestra propuesta', ruta: '/nuestra-propuesta' },
]

const CREDITOS_GRAFICOS = [
  'Mochuelo y Doña Juana: Daltonn123, CC BY-SA 4.0 (Wikimedia Commons).',
  'Contenedores en El Tunal: EEIM, CC BY-SA 3.0 (Wikimedia Commons).',
  'Calle de La Alameda: Felipe Restrepo Acosta, CC BY-SA 3.0 (Wikimedia Commons).',
  'Recicentro de Tulcán: © UNICEF/ECU/2022/Vega, CC BY 2.0 (Wikimedia Commons).',
  'Composiciones y símbolos vectoriales: elaborados en SVG y CSS para RE·CICLA.',
]

function Footer() {
  const anio = new Date().getFullYear()

  return (
    <footer id="pie-pagina" className="seccion pie" aria-labelledby="pie-titulo">
      <div className="seccion__contenido">
        <div className="pie__principal">
          <section className="pie__identidad" aria-labelledby="pie-titulo">
            <div className="pie__simbolo" aria-hidden="true">
              <svg viewBox="0 0 160 160" focusable="false" role="presentation">
                <circle cx="80" cy="80" r="72" className="pie__simbolo-circulo" />
                <path
                  d="M39 85c8-24 29-41 55-40 13 0 25 4 34 12"
                  className="pie__simbolo-arco"
                />
                <path d="M128 67l-1 18-17-6" className="pie__simbolo-punta" />
                <path
                  d="M121 86c-8 24-29 40-55 39-13 0-24-4-33-12"
                  className="pie__simbolo-arco pie__simbolo-arco--segundo"
                />
                <path d="M32 105l1-18 17 6" className="pie__simbolo-punta" />
                <path
                  d="M80 113c0-22 14-38 35-41-2 22-16 37-35 41z"
                  className="pie__simbolo-hoja"
                />
                <path d="M78 114c8-11 18-20 32-28" className="pie__simbolo-tallo" />
              </svg>
              <span className="pie__simbolo-sello">
                <Recycle size={15} aria-hidden="true" />
                Recuperar
              </span>
            </div>

            <p className="pie__etiqueta">
              <span aria-hidden="true" /> Cierre de la experiencia
            </p>
            <h2 id="pie-titulo" className="pie__nombre">
              RE·CICLA
            </h2>
            <p className="pie__frase">
              Una ciudad que aprovecha sus residuos construye un futuro con más
              oportunidades.
            </p>
            <p className="pie__lema">
              Entender nuestros residuos. Transformar nuestra ciudad.
            </p>
          </section>

          <nav className="pie__navegacion" aria-label="Enlaces del pie de página">
            <p className="pie__columna-titulo">Explora</p>
            <ul className="pie__lista">
              {ENLACES.map((enlace) => (
                <li key={enlace.ruta}>
                  <Link to={enlace.ruta} className="pie__enlace">
                    {enlace.etiqueta}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className="pie__proyecto" aria-labelledby="pie-proyecto-titulo">
            <p className="pie__columna-titulo">Sobre el proyecto</p>
            <h3 id="pie-proyecto-titulo">Aprender para aprovechar mejor</h3>
            <p>
              RE·CICLA es un proyecto académico que busca sensibilizar sobre la
              brecha de reciclaje en Bogotá y promover hábitos responsables de
              separación y aprovechamiento de residuos.
            </p>
            <p className="pie__fuentes">
              Las fuentes institucionales y su fecha de consulta se detallan al
              final de cada sección.
            </p>
          </section>

          <aside className="pie__mensaje" aria-labelledby="pie-mensaje-titulo">
            <span className="pie__mensaje-icono">
              <Users size={22} aria-hidden="true" />
            </span>
            <p className="pie__columna-titulo pie__columna-titulo--clara">
              Mensaje ciudadano
            </p>
            <h3 id="pie-mensaje-titulo">Responsabilidad compartida</h3>
            <p>
              Reducir la brecha no depende solo de la ciudadanía: requiere
              instituciones que garanticen el servicio, recicladores de oficio
              reconocidos y comunidades que sepan separar y entregar sus
              materiales.
            </p>
          </aside>
        </div>

        <section className="pie__creditos" aria-labelledby="pie-creditos-titulo">
          <div className="pie__creditos-generales">
            <p className="pie__columna-titulo">Créditos</p>
            <h3 id="pie-creditos-titulo">Proyecto académico RE·CICLA</h3>
            <p>Bogotá, Colombia.</p>
            <p>
              Reconocimiento al trabajo de los recicladores de oficio, pieza
              clave para que los materiales vuelvan a circular.
            </p>
          </div>

          <ul className="pie__creditos-lista" aria-label="Créditos de recursos gráficos">
            {CREDITOS_GRAFICOS.map((credito) => (
              <li key={credito}>{credito}</li>
            ))}
          </ul>
        </section>

        <div className="pie__inferior">
          <p>© {anio} RE·CICLA · Proyecto académico · Bogotá, Colombia</p>
          <Link to="/" className="pie__volver">
            <ArrowUp size={15} aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
