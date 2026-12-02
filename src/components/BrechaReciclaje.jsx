import {
  ArrowRight,
  Factory,
  Home,
  Info,
  Layers,
  Recycle,
  Route,
  Truck,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import './BrechaReciclaje.css'

const FACTORES = [
  {
    icono: Home,
    titulo: 'Separación en la fuente',
    texto:
      'Cuando papel, plástico o vidrio se mezclan con restos orgánicos, el material pierde calidad y su recuperación se complica desde el primer contenedor.',
  },
  {
    icono: Info,
    titulo: 'Información disponible',
    texto:
      'Saber qué material va en cada bolsa, entregarlo limpio y seco y conocer las rutas de recolección no es automático: requiere enseñanza sostenida y señales claras.',
  },
  {
    icono: Route,
    titulo: 'Infraestructura y rutas',
    texto:
      'La UAESP ha impulsado rutas selectivas no exclusivas, estaciones de clasificación y aprovechamiento (ECA) y centros de tratamiento (CTAS). Su cobertura determina cuánto material se puede recuperar.',
  },
  {
    icono: Users,
    titulo: 'Participación ciudadana',
    texto:
      'El trabajo de los recicladores de oficio sostiene la recuperación diaria. Separar en casa, entregar el material y apoyar las rutas selectivas es parte del mismo sistema.',
  },
]

const PASOS = [
  { etiqueta: 'En casa', icono: Home },
  { etiqueta: 'Bolsa blanca', icono: Recycle },
  { etiqueta: 'Recolección selectiva', icono: Truck },
  { etiqueta: 'Clasificación', icono: Layers },
  { etiqueta: 'Cadena productiva', icono: Factory },
]

function BrechaReciclaje() {
  return (
    <section
      id="brecha-reciclaje"
      className="seccion brecha"
      aria-labelledby="brecha-titulo"
    >
      <div className="seccion__contenido">
        <header className="brecha__cabecera">
          <p className="brecha__etiqueta">02 · El problema central</p>
          <div className="brecha__titulo-grid">
            <h2 id="brecha-titulo" className="brecha__titulo">
              <span className="brecha__titulo-linea">La brecha no es</span>{' '}
              <span className="brecha__titulo-enfasis">un solo eslabón roto.</span>
            </h2>
            <p className="brecha__definition">
              Llamamos <strong>brecha de reciclaje</strong> a la distancia entre
              lo que técnicamente podría aprovecharse y lo que realmente se
              separa, se recupera y vuelve a una cadena productiva.
            </p>
          </div>
        </header>

        <div className="brecha__potencial">
          <div className="brecha__potencial-principal">
            <div className="brecha__potencial-composicion">
              <p className="brecha__potencial-rubro">POTENCIAL DE APROVECHAMIENTO</p>
              <span className="brecha__potencial-cifra">
                <span className="brecha__potencial-numero">70</span>{' '}
                <span className="brecha__potencial-porcentaje">%</span>
              </span>
            </div>
          </div>
          <div className="brecha__potencial-texto">
            <p className="brecha__potencial-titulo">Un potencial, no una cifra de recuperación actual</p>
            <p>
              Un artículo del Portal Bogotá con información de la UAESP (3 de
              junio de 2026) señala que hasta el 70 % de los residuos podría
              aprovecharse si se separaran correctamente desde los hogares. Se
              trata de una estimación del potencial, no de lo que hoy se está
              recuperando.
            </p>
          </div>
        </div>

        <div className="brecha__cadena" aria-label="Etapas de la cadena de aprovechamiento">
          <p className="brecha__cadena-titulo">La cadena que debería cerrarse</p>
          <ol className="brecha__pasos">
            {PASOS.map((paso, indice) => {
              const Icono = paso.icono
              return (
                <li key={paso.etiqueta}>
                  <span className="brecha__paso-numero" aria-hidden="true">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  <span className="brecha__paso-icono" aria-hidden="true">
                    <Icono size={22} />
                  </span>
                  <span className="brecha__paso-texto">{paso.etiqueta}</span>
                </li>
              )
            })}
          </ol>
          <p className="brecha__cadena-nota">
            <span aria-hidden="true">↳</span> Cuando el material se mezcla o no
            encuentra una ruta de recolección, sale de la cadena antes de
            llegar a su reincorporación productiva.
          </p>
        </div>

        <div className="brecha__factores">
          <div className="brecha__factores-cabecera">
            <p className="brecha__etiqueta">Por qué ocurre</p>
            <h3>Cuatro factores que se refuerzan entre sí</h3>
            <p>
              La brecha no se explica solo por «falta de conciencia». También
              depende de cómo esté organizada la separación, la información, la
              infraestructura y la participación de quienes recuperen el
              material.
            </p>
          </div>

          <div className="brecha__tarjetas">
            {FACTORES.map((factor, indice) => {
              const Icono = factor.icono
              return (
                <article className="brecha__tarjeta" key={factor.titulo}>
                  <span className="brecha__tarjeta-indice">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  <span className="brecha__tarjeta-icono" aria-hidden="true">
                    <Icono size={24} />
                  </span>
                  <h4>{factor.titulo}</h4>
                  <p>{factor.texto}</p>
                </article>
              )
            })}
          </div>
        </div>

        <aside className="brecha__cierre">
          <p>
            Reducir la brecha exige actuar en varios frentes a la vez: separar
            mejor en casa, hacer visible el trabajo de los recicladores y
            fortalecer las rutas que devuelven el material al ciclo productivo.
          </p>
          <Link to="/aprende-a-reciclar">
            Cómo separar correctamente <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </aside>

        <footer className="brecha__fuentes">
          <p className="brecha__etiqueta">Fuentes consultadas</p>
          <ul>
            <li>
              <a href="https://bogota.gov.co/mi-ciudad/habitat/bogota-avanza-en-el-reciclaje-de-miles-de-toneladas-de-residuos" target="_blank" rel="noopener noreferrer">Portal Bogotá — Miles de toneladas ya no llegan a Doña Juana gracias al reciclaje</a> (junio de 2026; información de la UAESP).
            </li>
            <li>
              <a href="https://www.uaesp.gov.co/noticias/dia-mundial-del-reciclaje-bogota-se-transforma-gracias-quienes-separan-reciclan-y-cuidan" target="_blank" rel="noopener noreferrer">UAESP — Día Mundial del Reciclaje</a> (mayo de 2025).
            </li>
            <li>
              <a href="https://www.uaesp.gov.co/sites/default/files/20210420_Modelo_de_aprovechamiento.pdf" target="_blank" rel="noopener noreferrer">UAESP — Modelo de aprovechamiento</a> (marco del Decreto 596 de 2016).
            </li>
          </ul>
        </footer>
      </div>
    </section>
  )
}

export default BrechaReciclaje
