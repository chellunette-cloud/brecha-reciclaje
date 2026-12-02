import { ArrowRight, ArrowUpRight, Leaf, MapPin, Recycle, Route, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import fotoBogota from '../assets/bogota-cotidiana.jpg'
import fotoParticipacion from '../assets/participacion-reciclaje.jpg'
import './SeccionesInicio.css'

const DIMENSIONES = [
  {
    id: 'ambiental',
    numero: '01',
    icono: Leaf,
    titulo: 'Ambiental',
    texto:
      'Lo que no se aprovecha no desaparece: cambia de lugar y deja huellas en el suelo, el agua y el aire. Mirar ese recorrido ayuda a entender por qué importa el destino final.',
    ruta: '/dona-juana',
    enlace: 'Ver la dimensión ambiental',
  },
  {
    id: 'social',
    numero: '02',
    icono: Users,
    titulo: 'Social',
    texto:
      'Cada residuo pasa por manos, oficios y decisiones. El problema también tiene que ver con quiénes sostienen el sistema y quiénes cargan con sus efectos.',
    ruta: '/consecuencias',
    enlace: 'Ver la dimensión social',
  },
  {
    id: 'urbano',
    numero: '03',
    icono: MapPin,
    titulo: 'Urbano',
    texto:
      'Barrios, calles y recorridos ordenan la vida de la ciudad. La manera en que el material se mueve por esa red se vive de forma distinta en cada territorio.',
    ruta: '/visualizaciones',
    enlace: 'Ver la dimensión urbana',
  },
]

const ACCIONES = [
  {
    id: 'aprende',
    numero: '01',
    icono: Recycle,
    titulo: 'Aprende a reciclar',
    texto: 'Una guía para saber qué hacer con cada material y tomar mejores decisiones en casa.',
    ruta: '/aprende-a-reciclar',
  },
  {
    id: 'encuentra',
    numero: '02',
    icono: MapPin,
    titulo: 'Encuentra dónde reciclar',
    texto: 'Rutas, puntos y opciones cercanas para entregar lo que ya separaste.',
    ruta: '/encuentra-donde-reciclar',
  },
  {
    id: 'propuesta',
    numero: '03',
    icono: Route,
    titulo: 'Nuestra propuesta',
    texto: 'Una mirada a lo que proponemos cambiar y a cómo podríamos hacerlo juntos.',
    ruta: '/nuestra-propuesta',
  },
]

/**
 * Ampliación editorial de la portada. Se monta después del Hero sin tocar
 * su maquetación ni la navegación de la aplicación.
 */
function SeccionesInicio() {
  return (
    <>
      {/* 01 — Una ciudad que produce residuos */}
      <section
        id="ciudad-residuos"
        className="seccion portada-ciudad"
        aria-labelledby="ciudad-residuos-titulo"
      >
        <div className="seccion__contenido portada-ciudad__grid">
          <div className="portada-ciudad__texto">
            <p className="portada-etiqueta">
              <span aria-hidden="true" /> 01 · Una ciudad que produce residuos
            </p>
            <h2 id="ciudad-residuos-titulo" className="portada-ciudad__titulo">
              Lo cotidiano también <em>deja huella.</em>
            </h2>
            <p className="portada-ciudad__lede">
              La basura no empieza en el contenedor. Empieza antes: en una compra,
              en una comida, en una prenda que deja de usarse, en el empaque que
              acompaña el día.
            </p>
            <p className="portada-ciudad__cuerpo">
              En Bogotá, gestos pequeños se cruzan en cada esquina. Lo que se usa
              y se descarta se convierte en un flujo constante que la ciudad debe
              recoger, mover y llevar a algún destino. Mirarlo de cerca es el
              primer paso para dejar de verlo como algo invisible.
            </p>

            <aside className="portada-ciudad__nota">
              <p>Antes de hablar de reciclaje, hablemos de lo que usamos.</p>
            </aside>
          </div>

          <figure className="portada-ciudad__figura">
            <div className="portada-ciudad__foto">
              <img
                src={fotoBogota}
                alt="Vista urbana del barrio La Alameda, Bogotá"
                loading="lazy"
                decoding="async"
              />
              <span className="portada-ciudad__sello" aria-hidden="true">
                Ciudad · Uso · Descarte
              </span>
            </div>
            <figcaption>
              <span className="portada-ciudad__figcaption-titulo">
                Una calle de Bogotá
              </span>
              Barrio La Alameda, Bogotá · Fotografía: Felipe Restrepo Acosta,
              CC BY-SA 3.0 (Wikimedia Commons).
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 02 — El problema tiene varias dimensiones */}
      <section
        id="dimensiones-problema"
        className="seccion portada-dimensiones"
        aria-labelledby="dimensiones-problema-titulo"
      >
        <div className="seccion__contenido">
          <header className="portada-dimensiones__cabecera">
            <p className="portada-etiqueta">
              <span aria-hidden="true" /> 02 · El problema tiene varias dimensiones
            </p>
            <h2 id="dimensiones-problema-titulo" className="portada-dimensiones__titulo">
              Un problema con <em>muchas caras.</em>
            </h2>
            <p className="portada-dimensiones__lede">
              Reducirlo a una sola causa sería simplificarlo demasiado. Lo que
              ocurre con los residuos se lee en el ambiente, en las personas y
              en la forma en que se organiza la ciudad.
            </p>
          </header>

          <div className="portada-dimensiones__lista">
            {DIMENSIONES.map((dimension) => {
              const Icono = dimension.icono
              return (
                <article
                  key={dimension.id}
                  className={`portada-dimension portada-dimension--${dimension.id}`}
                >
                  <div className="portada-dimension__encabezado">
                    <span className="portada-dimension__numero" aria-hidden="true">
                      {dimension.numero}
                    </span>
                    <Icono size={28} aria-hidden="true" />
                  </div>
                  <h3>{dimension.titulo}</h3>
                  <p>{dimension.texto}</p>
                  <Link className="portada-dimension__enlace" to={dimension.ruta}>
                    {dimension.enlace} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 03 — Del conocimiento a la acción */}
      <section
        id="del-conocimiento-a-la-accion"
        className="seccion portada-acciones"
        aria-labelledby="acciones-titulo"
      >
        <div className="seccion__contenido portada-acciones__grid">
          <div className="portada-acciones__intro">
            <p className="portada-etiqueta portada-etiqueta--clara">
              <span aria-hidden="true" /> 03 · Del conocimiento a la acción
            </p>
            <h2 id="acciones-titulo" className="portada-acciones__titulo">
              Entender es empezar. <em>Participar es continuar.</em>
            </h2>
            <p className="portada-acciones__lede">
              El análisis ya no es el final del recorrido. Estos son los lugares
              de RE·CICLA donde comprender el problema se convierte en algo que
              puedes hacer, visitar o proponer.
            </p>
            <figure className="portada-acciones__foto">
              <img
                src={fotoParticipacion}
                alt="Ysidra Campos e Irán Parra inician su jornada como recicladores de base en el Recicentro de Tulcán, Ecuador"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Ysidra Campos e Irán Parra en el Recicentro de Tulcán ·
                Fotografía: © UNICEF/ECU/2022/Vega, CC BY 2.0 (Wikimedia Commons).
              </figcaption>
            </figure>
          </div>

          <div className="portada-acciones__lista">
            {ACCIONES.map((accion) => {
              const Icono = accion.icono
              return (
                <Link
                  key={accion.id}
                  className={`portada-accion portada-accion--${accion.id}`}
                  to={accion.ruta}
                >
                  <span className="portada-accion__icono">
                    <Icono size={23} aria-hidden="true" />
                  </span>
                  <span className="portada-accion__contenido">
                    <span className="portada-accion__numero">{accion.numero} / Acción</span>
                    <span className="portada-accion__titulo">{accion.titulo}</span>
                    <span className="portada-accion__texto">{accion.texto}</span>
                  </span>
                  <ArrowRight className="portada-accion__flecha" size={20} aria-hidden="true" />
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export default SeccionesInicio
