import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  ExternalLink,
  Info,
  Layers,
  Leaf,
  Recycle,
  TrendingUp,
  Truck,
} from 'lucide-react'
import './Visualizaciones.css'

/**
 * Visualizaciones — lectura guiada de la brecha de reciclaje en Bogotá.
 *
 * Todas las cifras son públicas y están fechadas. Se evita calcular una
 * "brecha" única porque las fuentes consultadas no publican un total de
 * aprovechamiento con el mismo alcance que la generación gestionada.
 */

const FUENTES = {
  uaespProduccion:
    'https://www.uaesp.gov.co/noticias/aumenta-la-produccion-residuos-solidos-bogota',
  contraloria:
    'https://www.contraloriabogota.gov.co/sites/default/files/2026-11/Informe%20ERNYA.pdf',
  ecopuntos2024:
    'https://www.uaesp.gov.co/noticias/7500-toneladas-residuos-especiales-fueron-recolectadas-los-ecopuntos-durante-2024',
  ecopuntos2025:
    'https://www.uaesp.gov.co/noticias/ecopuntos-moviles-recuperaron-mas-12956-toneladas-residuos-2025-7275-mas-2024',
  oabEnergia:
    'https://oab.ambientebogota.gov.co/te-contamos-como-bogota-transformara-sus-residuos-en-energia/',
  planInclusion: 'https://www.uaesp.gov.co/images/PLAN_DE_INCLUSION.pdf',
  datosAbiertos: 'https://datosabiertos.bogota.gov.co/dataset/gestion-residuos-punto-limpio',
}

const INDICADORES = [
  {
    id: 'generacion',
    etiqueta: 'Generación gestionada',
    valor: '2,42',
    unidad: 'millones de t/año',
    periodo: 'Año 2025',
    icono: Layers,
    texto:
      'Residuos del servicio ordinario y puntos críticos atendidos por el sistema distrital. No equivale a todos los flujos de residuos de la ciudad.',
    fuente: 'UAESP · Contraloría de Bogotá',
    href: FUENTES.uaespProduccion,
  },
  {
    id: 'disposicion',
    etiqueta: 'Disposición final',
    valor: '608.100',
    unidad: 't · 6.769 t/día',
    periodo: 'Enero – marzo de 2026',
    icono: Truck,
    texto:
      'Toneladas que ingresaron a Doña Juana en el primer trimestre de 2026. Es un dato de disposición, no de generación total ni de aprovechamiento.',
    fuente: 'UAESP',
    href: FUENTES.uaespProduccion,
  },
  {
    id: 'desvio',
    etiqueta: 'Desviado de disposición',
    valor: '235.500',
    unidad: 'toneladas acumuladas',
    periodo: 'Enero de 2024 – abril de 2026',
    icono: Recycle,
    texto:
      'Materiales tratados y valorizados en el Parque de Innovación Doña Juana que dejaron de enterrarse, según el reporte distrital.',
    fuente: 'UAESP',
    href: FUENTES.uaespProduccion,
  },
  {
    id: 'brecha',
    etiqueta: 'Brecha calculable',
    valor: '—',
    unidad: 'sin porcentaje estimado',
    periodo: 'No comparable con las fuentes consultadas',
    icono: Info,
    texto:
      'El total gestionado y los aprovechamientos documentados tienen alcances distintos. Por eso no se presenta una cifra ni un porcentaje de brecha.',
    fuente: 'Lectura metodológica',
    href: FUENTES.contraloria,
  },
]

const EVOLUCION = [
  {
    ano: 2024,
    valor: 7500,
    textoVisible: '≈ 7.500 t',
    descripcion:
      'La UAESP reportó aproximadamente 7.500 toneladas de residuos especiales recuperados en los Ecopuntos móviles durante 2024.',
    detalle:
      'Corresponde a la estrategia de Ecopuntos móviles: residuos especiales, de construcción y voluminosos separados en puntos de recepción. No es el aprovechamiento total de la ciudad.',
  },
  {
    ano: 2025,
    valor: 12956,
    textoVisible: '> 12.956 t',
    descripcion:
      'En 2025 los Ecopuntos móviles recuperaron más de 12.956 toneladas, un 72,75 % más que en 2024.',
    detalle:
      'La comparación es válida porque ambas cifras corresponden a la misma estrategia, la misma unidad (toneladas por año) y la misma fuente institucional.',
  },
]

const DESTINOS = [
  {
    id: 'aprovechables',
    titulo: 'Materiales aprovechables',
    icono: Recycle,
    ruta: ['Separación en la fuente', 'Rutas de recuperación', 'Nuevos materiales'],
    texto:
      'Papel, cartón, plástico, vidrio y metal limpios pueden ingresar a rutas de recolección diferenciada, acopio y procesamiento. Su valor depende de que lleguen separados y sin contaminar.',
  },
  {
    id: 'ordinarios',
    titulo: 'Residuos ordinarios',
    icono: Truck,
    ruta: ['Mezcla con lo ordinario', 'Recolección y transporte', 'Disposición final'],
    texto:
      'Cuando un material aprovechable se mezcla con basura ordinaria o llega sucio, pierde su oportunidad de recuperación y se gestiona como residuo que debe enterrarse.',
  },
]

function Fuente({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalLink size={12} aria-hidden="true" />
    </a>
  )
}

function Visualizaciones() {
  const [anoActivo, setAnoActivo] = useState(2025)
  const [destinoActivo, setDestinoActivo] = useState('aprovechables')

  const evolucionActiva = EVOLUCION.find((item) => item.ano === anoActivo)
  const destinoActivoDatos = DESTINOS.find((item) => item.id === destinoActivo)
  const IconoDestino = destinoActivoDatos.icono

  const maxEvolucion = Math.max(...EVOLUCION.map((item) => item.valor))

  const maxGrafico = 2.5
  const lineaBase = 232
  const alturaGrafico = 170
  const barrasGrafico = [
    { ano: '2024', valor: 2.29, x: 100, relleno: 'var(--verde-bosque)' },
    { ano: '2025', valor: 2.42, x: 330, relleno: 'url(#viz-franjas)' },
  ]

  return (
    <section id="visualizaciones" className="seccion viz" aria-labelledby="viz-titulo">
      <div className="seccion__contenido">
        {/* 1. Introducción */}
        <header className="viz__cabecera">
          <div className="viz__cabecera-texto">
            <p className="viz__etiqueta">
              <span aria-hidden="true" /> 06 · Visualizaciones
            </p>
            <h1 id="viz-titulo" className="viz__titulo">
              Bogotá en cifras: <em>entender la brecha</em>
            </h1>
            <p className="viz__lede">
              Los números ayudan a hacer visible lo que a veces pasa desapercibido:
              cada día entran residuos a la ciudad, una parte se recupera y otra
              considerable termina en disposición final. Esta página reúne cifras
              oficiales fechadas para leer esa diferencia con cuidado.
            </p>
            <p className="viz__entradilla">
              Aquí no hay un porcentaje inventado. Hay alertas metodológicas,
              periodos explícitos y fuentes que puedes consultar.
            </p>
          </div>

          <aside className="viz__nota-metodo" aria-label="Nota metodológica principal">
            <span className="viz__nota-numero" aria-hidden="true">
              01
            </span>
            <h2 className="viz__nota-titulo">Leer cifras es comparar bien</h2>
            <p>
              No es lo mismo generar, recolectar, aprovechar o disponer. Tampoco
              es igual toneladas diarias que toneladas anuales. Cada gráfico de
              esta sección indica su periodo, unidad y fuente.
            </p>
            <span className="viz__nota-pie" aria-hidden="true">
              RE·CICLA · observatorio ciudadano
            </span>
          </aside>
        </header>

        {/* 2. Indicadores principales */}
        <section className="viz__indicadores" aria-labelledby="viz-indicadores-titulo">
          <div className="viz__apartado-cabecera">
            <p className="viz__etiqueta">A · Indicadores principales</p>
            <h2 id="viz-indicadores-titulo" className="viz__titulo-seccion">
              Cuatro lecturas con fecha y fuente
            </h2>
            <p>
              Los tres primeros son datos publicados por entidades distritales.
              El cuarto es una advertencia: con las fuentes disponibles no es
              posible calcular una brecha única de generación frente a
              aprovechamiento.
            </p>
          </div>

          <ul className="viz__tarjetas-indicador">
            {INDICADORES.map((indicador) => {
              const Icono = indicador.icono
              return (
                <li key={indicador.id} className="viz__indicador">
                  <span className="viz__indicador-icono" aria-hidden="true">
                    <Icono size={21} />
                  </span>
                  <p className="viz__indicador-etiqueta">{indicador.etiqueta}</p>
                  <p className="viz__indicador-valor">{indicador.valor}</p>
                  <p className="viz__indicador-unidad">{indicador.unidad}</p>
                  <p className="viz__indicador-periodo">
                    <CalendarDays size={14} aria-hidden="true" /> {indicador.periodo}
                  </p>
                  <p className="viz__indicador-texto">{indicador.texto}</p>
                  <p className="viz__indicador-fuente">
                    Fuente: <Fuente href={indicador.href}>{indicador.fuente}</Fuente>
                  </p>
                </li>
              )
            })}
          </ul>

          <p className="viz__aclaracion">
            <Info size={17} aria-hidden="true" />
            <span>
              La cifra de 1.200 a 1.530 toneladas diarias de recuperación no se
              usa como dato actual. El valor de 1.200 t/día aparece en un{' '}
              <Fuente href={FUENTES.planInclusion}>documento antiguo de la UAESP</Fuente>{' '}
              como estimación de recuperación informal, y no encontramos una
              publicación oficial reciente que confirme el rango completo.
            </span>
          </p>
        </section>

        {/* 3. Comparación */}
        <section className="viz__comparacion" aria-labelledby="viz-comparacion-titulo">
          <div className="viz__comparacion-cabecera">
            <p className="viz__etiqueta">B · Generación y aprovechamiento</p>
            <h2 id="viz-comparacion-titulo" className="viz__titulo-seccion">
              La misma unidad, el mismo periodo: 2024 frente a 2025
            </h2>
            <p>
              Las barras comparan la generación gestionada por el sistema
              distrital en dos años consecutivos, en millones de toneladas por
              año. Al lado, se muestran los aprovechamientos documentados en
              Ecopuntos móviles, con un alcance distinto que no se suma ni se
              resta a las barras.
            </p>
          </div>

          <div className="viz__comparacion-cuerpo">
            <figure className="viz__figura">
              <svg
                className="viz__svg"
                viewBox="0 0 560 280"
                role="img"
                aria-labelledby="viz-comp-titulo viz-comp-desc"
              >
                <title id="viz-comp-titulo">
                  Generación gestionada de residuos en Bogotá, 2024 y 2025
                </title>
                <desc id="viz-comp-desc">
                  En 2024 se gestionaron 2,29 millones de toneladas y en 2025,
                  2,42 millones. Unidad: millones de toneladas por año. Fuente:
                  UAESP y Contraloría de Bogotá.
                </desc>
                <defs>
                  <pattern
                    id="viz-franjas"
                    width="12"
                    height="12"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect width="12" height="12" fill="var(--terracota)" />
                    <line x1="0" y1="0" x2="0" y2="12" stroke="var(--marfil)" strokeWidth="4" />
                  </pattern>
                </defs>

                {[0, 1, 2, 2.5].map((marca) => {
                  const y = lineaBase - (marca / maxGrafico) * alturaGrafico
                  return (
                    <g key={marca}>
                      <line
                        x1="62"
                        y1={y}
                        x2="520"
                        y2={y}
                        className="viz__rejilla"
                      />
                      <text x="50" y={y + 5} textAnchor="end" className="viz__eje-texto">
                        {marca === 2.5 ? '2,5' : String(marca).replace('.', ',')}
                      </text>
                    </g>
                  )
                })}

                {barrasGrafico.map((barra) => {
                  const altura = (barra.valor / maxGrafico) * alturaGrafico
                  return (
                    <g key={barra.ano}>
                      <rect
                        x={barra.x}
                        y={lineaBase - altura}
                        width="130"
                        height={altura}
                        rx="10"
                        fill={barra.relleno}
                        className="viz__barra"
                      />
                      <text
                        x={barra.x + 65}
                        y={lineaBase - altura - 12}
                        textAnchor="middle"
                        className="viz__valor-svg"
                      >
                        {String(barra.valor).replace('.', ',')}
                      </text>
                      <text
                        x={barra.x + 65}
                        y={lineaBase + 24}
                        textAnchor="middle"
                        className="viz__ano-svg"
                      >
                        {barra.ano}
                      </text>
                    </g>
                  )
                })}

                <text x="291" y="272" textAnchor="middle" className="viz__eje-titulo">
                  Millones de toneladas por año
                </text>
              </svg>
              <figcaption>
                Generación gestionada por el sistema distrital. Fuente:{' '}
                <Fuente href={FUENTES.uaespProduccion}>UAESP, abril de 2026</Fuente> y{' '}
                <Fuente href={FUENTES.contraloria}>Contraloría de Bogotá</Fuente>.
              </figcaption>
            </figure>

            <div className="viz__comparacion-notas">
              <div className="viz__leyenda">
                <h3>Leyenda</h3>
                <p>
                  <span className="viz__muestra viz__muestra--verde" aria-hidden="true" />
                  2024 · 2,29 millones de t/año
                </p>
                <p>
                  <span className="viz__muestra viz__muestra--rayas" aria-hidden="true" />
                  2025 · 2,42 millones de t/año
                </p>
              </div>

              <div className="viz__alcance">
                <h3>Aprovechamiento documentado — otro alcance</h3>
                <p>
                  <strong>2024:</strong> ≈ 7.500 t en Ecopuntos móviles.
                </p>
                <p>
                  <strong>2025:</strong> &gt; 12.956 t en Ecopuntos móviles.
                </p>
                <p className="viz__alcance-alerta">
                  Estas cifras corresponden solo a Ecopuntos móviles. No se
                  comparan directamente con las barras ni permiten afirmar un
                  porcentaje de brecha.
                </p>
                <p className="viz__fuente-corta">
                  Fuentes:{' '}
                  <Fuente href={FUENTES.ecopuntos2024}>UAESP, enero de 2025</Fuente> y{' '}
                  <Fuente href={FUENTES.ecopuntos2025}>UAESP, enero de 2026</Fuente>.
                </p>
              </div>

              <details className="viz__detalle">
                <summary>Cómo leer este gráfico</summary>
                <p>
                  Cada barra representa un año completo y usa la misma escala.
                  El cambio de 2,29 a 2,42 millones de toneladas muestra un
                  aumento en la generación gestionada. Las cifras de Ecopuntos
                  se mantienen aparte porque miden una estrategia específica.
                </p>
              </details>
            </div>
          </div>

          <table className="viz__sr-only">
            <caption>Generación gestionada de residuos, millones de toneladas por año</caption>
            <thead>
              <tr>
                <th scope="col">Año</th>
                <th scope="col">Millones de toneladas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">2024</th>
                <td>2,29</td>
              </tr>
              <tr>
                <th scope="row">2025</th>
                <td>2,42</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* 4. Evolución temporal */}
        <section className="viz__evolucion" aria-labelledby="viz-evolucion-titulo">
          <div className="viz__evolucion-cabecera">
            <div>
              <p className="viz__etiqueta viz__etiqueta--clara">C · Evolución temporal</p>
              <h2 id="viz-evolucion-titulo" className="viz__titulo-seccion">
                Una serie sí es comparable: los Ecopuntos móviles
              </h2>
              <p>
                En este caso hay dos años consecutivos, la misma unidad y la
                misma fuente. Selecciona un año para ver su lectura.
              </p>
            </div>

            <div
              className="viz__selector"
              role="group"
              aria-label="Seleccionar año de la serie de Ecopuntos móviles"
            >
              {EVOLUCION.map((item) => (
                <button
                  key={item.ano}
                  type="button"
                  className={`viz__selector-boton${
                    anoActivo === item.ano ? ' viz__selector-boton--activo' : ''
                  }`}
                  aria-pressed={anoActivo === item.ano}
                  onClick={() => setAnoActivo(item.ano)}
                >
                  {item.ano}
                </button>
              ))}
            </div>
          </div>

          <div className="viz__evolucion-cuerpo">
            <div className="viz__barras-evolucion" role="img" aria-label={evolucionActiva.descripcion}>
              {EVOLUCION.map((item) => (
                <div
                  key={item.ano}
                  className={`viz__fila-evolucion${
                    anoActivo === item.ano ? ' viz__fila-evolucion--activa' : ''
                  }`}
                >
                  <span className="viz__fila-ano">{item.ano}</span>
                  <div className="viz__fila-pista">
                    <span
                      className="viz__filla-relleno"
                      style={{ width: `${(item.valor / maxEvolucion) * 100}%` }}
                    />
                  </div>
                  <span className="viz__fila-valor">{item.textoVisible}</span>
                </div>
              ))}
            </div>

            <aside className="viz__evolucion-detalle" aria-live="polite">
              <p className="viz__detalle-anio">{evolucionActiva.ano}</p>
              <h3>{evolucionActiva.textoVisible} recuperadas</h3>
              <p>{evolucionActiva.descripcion}</p>
              <p className="viz__detalle-nota">{evolucionActiva.detalle}</p>
            </aside>
          </div>

          <p className="viz__evolucion-fuente">
            <TrendingUp size={16} aria-hidden="true" />
            Fuentes:{' '}
            <Fuente href={FUENTES.ecopuntos2024}>UAESP, 9 de enero de 2025</Fuente> y{' '}
            <Fuente href={FUENTES.ecopuntos2025}>UAESP, 29 de enero de 2026</Fuente>.
            Unidad: toneladas por año. No representa el aprovechamiento total de Bogotá.
          </p>
        </section>

        {/* 5. Destino de los residuos */}
        <section className="viz__destino" aria-labelledby="viz-destino-titulo">
          <div className="viz__destino-intro">
            <p className="viz__etiqueta viz__etiqueta--clara">D · Destino de los residuos</p>
            <h2 id="viz-destino-titulo" className="viz__titulo-seccion">
              Dos caminos para lo que sale de casa
            </h2>
            <p>
              Este es un esquema explicativo, no una distribución estadística.
              No muestra porcentajes porque las fuentes consultadas no publican
              una repartición completa y comparable de todos los materiales.
            </p>

            <div
              className="viz__tabs"
              role="group"
              aria-label="Seleccionar destino explicativo"
            >
              {DESTINOS.map((item) => {
                const Icono = item.icono
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`viz__tab${
                      destinoActivo === item.id ? ' viz__tab--activo' : ''
                    }`}
                    aria-pressed={destinoActivo === item.id}
                    onClick={() => setDestinoActivo(item.id)}
                  >
                    <Icono size={17} aria-hidden="true" />
                    {item.titulo}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="viz__destino-panel">
            <div className="viz__destino-activo" aria-live="polite">
              <span className="viz__destino-icono" aria-hidden="true">
                <IconoDestino size={24} />
              </span>
              <h3>{destinoActivoDatos.titulo}</h3>
              <p>{destinoActivoDatos.texto}</p>
            </div>

            <ol className="viz__ruta">
              {destinoActivoDatos.ruta.map((paso, indice) => (
                <li key={paso} className="viz__paso">
                  <span className="viz__paso-num" aria-hidden="true">
                    0{indice + 1}
                  </span>
                  <span>{paso}</span>
                </li>
              ))}
            </ol>

            <p className="viz__destino-aviso">
              <Info size={16} aria-hidden="true" />
              La diferencia entre ambos caminos empieza en la separación en la
              fuente y en el estado limpio y seco de los materiales.
            </p>
            <p className="viz__destino-fuente">
              Contexto:{' '}
              <Fuente href={FUENTES.oabEnergia}>Observatorio Ambiental de Bogotá</Fuente> y{' '}
              <Fuente href={FUENTES.datosAbiertos}>Datos Abiertos Bogotá · UAESP</Fuente>.
            </p>
          </div>
        </section>

        {/* 6. Reflexión final */}
        <section className="viz__reflexion" aria-labelledby="viz-reflexion-titulo">
          <div className="viz__reflexion-texto">
            <p className="viz__etiqueta">E · Reflexión final</p>
            <h2 id="viz-reflexion-titulo" className="viz__titulo-seccion">
              Recuperar materiales es desviar residuos del enterramiento
            </h2>
            <p className="viz__reflexion-grande">
              Detrás de cada tonelada que se recupera hay una decisión de
              separación, una ruta de recolección y el trabajo de quienes hacen
              del reciclaje un oficio.
            </p>
            <p>
              Las cifras muestran presión sobre el sistema y muestran también
              oportunidades: separar mejor, entregar limpio y seco, y apoyar las
              rutas de aprovechamiento ayuda a que menos materiales terminen en
              disposición final.
            </p>
            <Link className="viz__enlace" to="/aprende-a-reciclar">
              Aprender a reciclar mejor <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="viz__sello" aria-hidden="true">
            <Leaf size={32} />
            <span>Lo que se recupera vuelve a circular</span>
          </div>
        </section>

        {/* Fuentes */}
        <footer className="viz__fuentes">
          <h2 className="viz__fuentes-titulo">Fuentes consultadas</h2>
          <ol>
            <li>
              <Fuente href={FUENTES.uaespProduccion}>
                UAESP — “Aumenta la producción de residuos sólidos en Bogotá”, abril de 2026
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.contraloria}>
                Contraloría de Bogotá — Informe ERNYA, noviembre de 2026
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.ecopuntos2024}>
                UAESP — “7.500 toneladas de residuos especiales fueron recolectadas en los Ecopuntos durante 2024”
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.ecopuntos2025}>
                UAESP — “Ecopuntos móviles recuperaron más de 12.956 toneladas en 2025, un 72,75 % más que en 2024”
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.oabEnergia}>
                Observatorio Ambiental de Bogotá — “Te contamos cómo Bogotá transformará sus residuos en energía”
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.planInclusion}>
                UAESP — Plan de inclusión de la población recicladora (documento histórico)
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.datosAbiertos}>
                Datos Abiertos Bogotá — Gestión Residuos Punto Limpio, UAESP
              </Fuente>
            </li>
          </ol>
        </footer>
      </div>
    </section>
  )
}

export default Visualizaciones
