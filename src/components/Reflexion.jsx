import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ExternalLink,
  GraduationCap,
  Home,
  Info,
  Leaf,
  MapPin,
  Recycle,
  RotateCcw,
  Share2,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import './Reflexion.css'

/**
 * Reflexión — propuesta ciudadana de RE·CICLA.
 *
 * El contenido es cualitativo: no introduce cifras nuevas ni promete una
 * reducción medible de residuos. La ruta de cambio se presenta como un
 * esquema conceptual de contribución, no como una predicción sobre la vida
 * útil de Doña Juana.
 */

const LINEAS = [
  {
    id: 'informar',
    numero: '01',
    icono: Info,
    titulo: 'Informar',
    texto:
      'Explicamos la problemática, sus consecuencias y la situación de Doña Juana con un lenguaje comprensible y fuentes verificables. Saber qué ocurre con lo que desechamos es el primer paso para decidir mejor.',
    beneficio:
      'Menos dudas y decisiones más fundamentadas sobre el manejo de los residuos.',
    relacion:
      'Los recorridos de Contexto, Brecha, Evidencia, Doña Juana y Visualizaciones reúnen ese información.',
    enlace: { ruta: '/brecha-reciclaje', texto: 'Ver la brecha' },
    variant: 'informar',
  },
  {
    id: 'educar',
    numero: '02',
    icono: GraduationCap,
    titulo: 'Educar',
    texto:
      'Enseñamos a separar correctamente desde casa, a reconocer los materiales aprovechables y a evitar errores frecuentes. El buscador, los filtros, el clasificador y el cuestionario convierten la lectura en práctica.',
    beneficio:
      'Menos materiales recuperables mezclados con el flujo ordinario de residuos.',
    relacion:
      'Aprende a reciclar permite consultar materiales, probar el clasificador y verificar lo aprendido.',
    enlace: { ruta: '/aprende-a-reciclar', texto: 'Ir a Aprende a reciclar' },
    variant: 'educar',
  },
  {
    id: 'conectar',
    numero: '03',
    icono: MapPin,
    titulo: 'Conectar',
    texto:
      'Mostramos puntos y programas de recolección para que cada persona pueda buscar una alternativa adecuada según el material que tiene, su localidad y el tipo de servicio disponible.',
    beneficio:
      'Más oportunidades de que lo separado encuentre una ruta de aprovechamiento o gestión adecuada.',
    relacion:
      'Encuentra dónde reciclar reúne búsqueda, filtros combinables, mapa de puntos con coordenadas y enlaces a las fuentes.',
    enlace: {
      ruta: '/encuentra-donde-reciclar',
      texto: 'Ir a Encuentra dónde reciclar',
    },
    variant: 'conectar',
  },
]

const MOMENTOS = [
  {
    id: 'casa',
    etiqueta: 'En casa',
    numero: '01',
    icono: Home,
    acciones: [
      'Separar los residuos desde el origen.',
      'Mantener los materiales aprovechables limpios y secos cuando corresponda.',
      'Reducir el consumo innecesario.',
      'Reutilizar antes de desechar.',
    ],
    nota: 'Cada hogar tiene condiciones distintas: aplica lo que sea posible.',
  },
  {
    id: 'comunidad',
    etiqueta: 'En la comunidad',
    numero: '02',
    icono: Users,
    acciones: [
      'Compartir información clara sobre separación.',
      'Promover hábitos de reciclaje en hogares y espacios comunes.',
      'Reconocer y respetar el trabajo de los recicladores de oficio.',
    ],
    nota: 'La información se sostiene cuando se comparte y se practica.',
  },
  {
    id: 'ciudad',
    etiqueta: 'En la ciudad',
    numero: '03',
    icono: Building2,
    acciones: [
      'Consultar puntos y programas de recolección antes de disponer un residuo.',
      'Participar en iniciativas ciudadanas de separación y aprovechamiento.',
      'Apoyar el aprovechamiento responsable de materiales.',
    ],
    nota: 'Estas acciones aportan, pero no sustituyen las responsabilidades institucionales.',
  },
]

const PASOS = [
  {
    id: 'informacion',
    titulo: 'Información',
    detalle: 'Entender qué pasa con lo que desechamos.',
  },
  {
    id: 'separacion',
    titulo: 'Separación correcta',
    detalle: 'Clasificar en el origen y evitar mezclar materiales.',
  },
  {
    id: 'recuperacion',
    titulo: 'Recuperación',
    detalle: 'Entregarlos en condiciones adecuadas.',
  },
  {
    id: 'aprovechamiento',
    titulo: 'Aprovechamiento',
    detalle: 'Dar una segunda oportunidad a lo que aún sirve.',
  },
  {
    id: 'disposicion',
    titulo: 'Menor presión final',
    detalle: 'Reducir lo que llega a la disposición final.',
  },
]

const COMPROMISOS = [
  {
    id: 'separar',
    etiqueta: 'Separar mis residuos',
    icono: Recycle,
  },
  {
    id: 'aprender',
    etiqueta: 'Aprender qué materiales son aprovechables',
    icono: Leaf,
  },
  {
    id: 'consultar',
    etiqueta: 'Consultar dónde entregar mis reciclables',
    icono: MapPin,
  },
  {
    id: 'no-mezclar',
    etiqueta: 'Evitar mezclar residuos limpios con orgánicos',
    icono: Check,
  },
  {
    id: 'compartir',
    etiqueta: 'Compartir información con mi comunidad',
    icono: Share2,
  },
]

function Reflexion() {
  const [seleccionados, setSeleccionados] = useState([])

  const alternar = (id) => {
    setSeleccionados((actuales) =>
      actuales.includes(id)
        ? actuales.filter((item) => item !== id)
        : [...actuales, id],
    )
  }

  const limpiar = () => setSeleccionados([])

  const resumen = COMPROMISOS.filter((compromiso) =>
    seleccionados.includes(compromiso.id),
  )

  return (
    <section id="reflexion" className="seccion reflexion" aria-labelledby="titulo-reflexion">
      <div className="seccion__contenido">
        {/* A. Introducción */}
        <header className="reflexion__intro">
          <div className="reflexion__intro-texto">
            <p className="reflexion__etiqueta">
              <span aria-hidden="true" /> Nuestra propuesta · Reflexión
            </p>
            <h2 id="titulo-reflexion" className="reflexion__titulo">
              El cambio también comienza en nuestras manos.
            </h2>
            <p className="reflexion__lede">
              La brecha de reciclaje no se resuelve únicamente con infraestructura.
              También requiere información clara, separación adecuada,
              participación ciudadana y fortalecimiento del aprovechamiento.
            </p>
            <p className="reflexion__entradilla">
              RE·CICLA no promete una cifra de reducción: propone un camino para
              que cada decisión cotidiana tenga mejor dirección.
            </p>
          </div>

          <div className="reflexion__composicion" aria-hidden="true">
            <svg
              className="reflexion__manos"
              viewBox="0 0 320 300"
              role="presentation"
              focusable="false"
            >
              <circle cx="160" cy="150" r="118" className="reflexion__manos-circulo" />
              <path
                className="reflexion__manos-trazo"
                d="M54 221c30-28 58-44 88-48 20-3 40 3 59 18 15 12 30 17 48 15"
              />
              <path
                className="reflexion__manos-mano"
                d="M98 236c-12-10-15-25-8-36 6-9 17-9 24-2l16 15 18-35c4-8 14-11 22-7 8 4 11 13 7 21l-16 34 26-11c9-4 18 0 21 9 3 8-1 16-9 20l-58 27c-15 7-33 4-43-8z"
              />
              <path
                className="reflexion__manos-hoja"
                d="M176 155c6-35 34-61 70-64-2 36-28 62-63 66l-7-2z"
              />
              <path
                className="reflexion__manos-tallo"
                d="M171 162c18-15 38-29 64-42"
              />
              <path
                className="reflexion__manos-flecha"
                d="M226 104l10 16-19 1"
              />
              <circle cx="89" cy="92" r="6" className="reflexion__manos-punto" />
              <circle cx="250" cy="218" r="9" className="reflexion__manos-punto" />
            </svg>
            <div className="reflexion__composicion-pie">
              <span>Informar</span>
              <span>Separar</span>
              <span>Aprovechar</span>
            </div>
          </div>
        </header>

        {/* B. Nuestra propuesta */}
        <section className="reflexion__bloque" aria-labelledby="titulo-propuesta">
          <div className="reflexion__cabecera-bloque">
            <span className="reflexion__numero-bloque" aria-hidden="true">
              01
            </span>
            <div>
              <p className="reflexion__kicker">Nuestra propuesta</p>
              <h3 id="titulo-propuesta" className="reflexion__titulo-bloque">
                Tres líneas de acción
              </h3>
            </div>
            <p className="reflexion__cabecera-nota">
              RE·CICLA es una herramienta educativa: acompaña decisiones, no
              reemplaza la recolección pública ni las políticas ambientales.
            </p>
          </div>

          <ol className="reflexion__lineas">
            {LINEAS.map((linea) => {
              const Icono = linea.icono
              return (
                <li
                  key={linea.id}
                  className={`reflexion__linea reflexion__linea--${linea.variant}`}
                >
                  <div className="reflexion__linea-marca">
                    <span className="reflexion__linea-numero">{linea.numero}</span>
                    <span className="reflexion__linea-icono">
                      <Icono size={26} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="reflexion__linea-cuerpo">
                    <h4>{linea.titulo}</h4>
                    <p>{linea.texto}</p>
                    <p className="reflexion__linea-beneficio">
                      <strong>Beneficio esperado:</strong> {linea.beneficio}
                    </p>
                    <p className="reflexion__linea-relacion">
                      <strong>En RE·CICLA:</strong> {linea.relacion}{' '}
                      <Link to={linea.enlace.ruta}>
                        {linea.enlace.texto}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </p>
                    {linea.id === 'informar' && (
                      <p className="reflexion__fuentes">
                        <strong>Fuentes oficiales consultables:</strong>{' '}
                        <a
                          href="https://bogota.gov.co/mi-ciudad/habitat/asi-puedes-separar-residuos-segun-el-color-de-las-bolsas-en-bogota"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Separación por colores
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                        {' · '}
                        <a
                          href="https://visorgeo.ambientebogota.gov.co/posconsumo/minimo/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visor de posconsumo
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                        {' · '}
                        <a
                          href="https://www.uaesp.gov.co/ecopuntos"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Ecopuntos UAESP
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        {/* C. Plan de acción ciudadano */}
        <section className="reflexion__bloque" aria-labelledby="titulo-plan">
          <div className="reflexion__cabecera-bloque">
            <span className="reflexion__numero-bloque" aria-hidden="true">
              02
            </span>
            <div>
              <p className="reflexion__kicker">Plan de acción ciudadano</p>
              <h3 id="titulo-plan" className="reflexion__titulo-bloque">
                Tres momentos, una misma cadena
              </h3>
            </div>
            <p className="reflexion__cabecera-nota">
              Son aportes posibles en distintos espacios; por sí solos no
              garantizan una reducción cuantificada de residuos.
            </p>
          </div>

          <ol className="reflexion__momentos">
            {MOMENTOS.map((momento) => {
              const Icono = momento.icono
              return (
                <li key={momento.id} className="reflexion__momento">
                  <div className="reflexion__momento-cabecera">
                    <span className="reflexion__momento-icono">
                      <Icono size={24} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="reflexion__momento-numero">{momento.numero}</span>
                    <h4>{momento.etiqueta}</h4>
                  </div>
                  <ul className="reflexion__momento-lista">
                    {momento.acciones.map((accion) => (
                      <li key={accion}>
                        <Check size={15} aria-hidden="true" />
                        <span>{accion}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="reflexion__momento-nota">{momento.nota}</p>
                </li>
              )
            })}
          </ol>
        </section>

        {/* D. ¿Cómo funciona el cambio? */}
        <section className="reflexion__bloque reflexion__bloque--flujo" aria-labelledby="titulo-flujo">
          <div className="reflexion__cabecera-bloque">
            <span className="reflexion__numero-bloque" aria-hidden="true">
              03
            </span>
            <div>
              <p className="reflexion__kicker">¿Cómo funciona el cambio?</p>
              <h3 id="titulo-flujo" className="reflexion__titulo-bloque">
                Una ruta conceptual de contribución
              </h3>
            </div>
          </div>

          <ol className="reflexion__flujo">
            {PASOS.map((paso, indice) => (
              <li key={paso.id} className="reflexion__paso">
                <span className="reflexion__paso-indice" aria-hidden="true">
                  {String(indice + 1).padStart(2, '0')}
                </span>
                <h4>{paso.titulo}</h4>
                <p>{paso.detalle}</p>
                {indice < PASOS.length - 1 && (
                  <span className="reflexion__paso-flecha" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                )}
              </li>
            ))}
          </ol>

          <p className="reflexion__flujo-nota">
            Este esquema describe una contribución posible, no una predicción.
            La vida útil de Doña Juana depende de diversos factores: generación,
            cobertura de recolección, aprovechamiento, disposición y decisiones
            institucionales, entre otros.
          </p>
        </section>

        {/* E. Compromiso ciudadano interactivo */}
        <section className="reflexion__bloque" aria-labelledby="titulo-compromiso">
          <div className="reflexion__cabecera-bloque">
            <span className="reflexion__numero-bloque" aria-hidden="true">
              04
            </span>
            <div>
              <p className="reflexion__kicker">Compromiso ciudadano</p>
              <h3 id="titulo-compromiso" className="reflexion__titulo-bloque">
                Elige lo que puedes incorporar
              </h3>
            </div>
            <p className="reflexion__cabecera-nota">
              No guardamos esta selección ni solicitamos datos personales.
            </p>
          </div>

          <div className="reflexion__compromiso">
            <fieldset className="reflexion__acciones">
              <legend className="visualmente-oculto">
                Acciones que te comprometes a incorporar en tu vida cotidiana
              </legend>
              {COMPROMISOS.map((compromiso) => {
                const Icono = compromiso.icono
                const activo = seleccionados.includes(compromiso.id)
                return (
                  <button
                    key={compromiso.id}
                    type="button"
                    className={`reflexion__accion${activo ? ' reflexion__accion--activa' : ''}`}
                    aria-pressed={activo}
                    onClick={() => alternar(compromiso.id)}
                  >
                    <span className="reflexion__accion-icono">
                      {activo ? (
                        <Check size={18} aria-hidden="true" />
                      ) : (
                        <Icono size={18} aria-hidden="true" />
                      )}
                    </span>
                    <span>{compromiso.etiqueta}</span>
                  </button>
                )
              })}
            </fieldset>

            <aside className="reflexion__resumen" aria-live="polite">
              <div className="reflexion__resumen-cabecera">
                <span>Mi resumen</span>
                <button
                  type="button"
                  onClick={limpiar}
                  disabled={seleccionados.length === 0}
                  className="reflexion__limpiar"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Quitar selección
                </button>
              </div>

              <p className="reflexion__resumen-conteo">
                {resumen.length === 0 ? (
                  <>Aún no has elegido acciones.</>
                ) : (
                  <>
                    Has elegido{' '}
                    <strong>{resumen.length}</strong>{' '}
                    {resumen.length === 1 ? 'acción' : 'acciones'}.
                  </>
                )}
              </p>

              <div
                className="reflexion__barra"
                role="progressbar"
                aria-label="Acciones elegidas"
                aria-valuemin={0}
                aria-valuemax={COMPROMISOS.length}
                aria-valuenow={resumen.length}
              >
                <span
                  style={{
                    width: `${(resumen.length / COMPROMISOS.length) * 100}%`,
                  }}
                />
              </div>

              {resumen.length === 0 ? (
                <p className="reflexion__resumen-vacio">
                  Selecciona las acciones que estés dispuesto a intentar.
                </p>
              ) : (
                <ul className="reflexion__resumen-lista">
                  {resumen.map((compromiso) => (
                    <li key={compromiso.id}>
                      <Check size={14} aria-hidden="true" />
                      {compromiso.etiqueta}
                    </li>
                  ))}
                </ul>
              )}

              <p className="reflexion__resumen-pie">
                Solo vive en esta página mientras la visitas.
              </p>
            </aside>
          </div>
        </section>

        {/* F. Mensaje final */}
        <section className="reflexion__cierre" aria-labelledby="titulo-cierre">
          <div className="reflexion__cierre-texto">
            <p className="reflexion__kicker reflexion__kicker--claro">
              Responsabilidad compartida
            </p>
            <h3 id="titulo-cierre">
              Bogotá no necesita solamente generar menos residuos: necesita
              aprovechar mejor aquello que todavía puede tener una segunda
              oportunidad.
            </h3>
          </div>
          <div className="reflexion__cierre-acciones">
            <p>Sigue usando RE·CICLA: aprende, consulta y comparte.</p>
            <Link to="/aprende-a-reciclar" className="reflexion__enlace-principal">
              Seguir aprendiendo
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/encuentra-donde-reciclar" className="reflexion__enlace-secundario">
              Encontrar dónde reciclar
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <svg
            className="reflexion__cierre-sello"
            viewBox="0 0 200 200"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="100" cy="100" r="94" />
            <circle cx="100" cy="100" r="70" />
            <path d="M100 52c27 0 49 22 49 49s-22 49-49 49-49-22-49-49 22-49 49-49z" />
            <path d="M80 112c8-19 23-30 45-32-1 22-15 36-36 38l-9-6z" />
          </svg>
        </section>
      </div>
    </section>
  )
}

export default Reflexion
