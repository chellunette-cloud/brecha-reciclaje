import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronRight,
  ExternalLink,
  Info,
  Leaf,
  Recycle,
  RotateCcw,
  Search,
  Trash2,
  TriangleAlert,
  Trophy,
} from 'lucide-react'
import './AprendeReciclar.css'

/**
 * Aprende a reciclar — herramienta educativa de separación en la fuente.
 * Categorías y colores conforme a la Resolución 2184 de 2019 (art. 4).
 * Los ejemplos y recomendaciones se apoyan en fuentes distritales y nacionales.
 */

const FUENTES = {
  resolucion: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=90298',
  resolucionPdf: 'https://www.minambiente.gov.co/wp-content/uploads/2021/08/resolucion-2184-de-2019.pdf',
  minambienteFaq: 'https://www.minambiente.gov.co/preguntas-frecuentes/#pregunta-24',
  oabTipos:
    'https://oab.ambientebogota.gov.co/que-tipos-de-residuos-generamos-en-bogota-y-como-se-aprovechan/',
  alcaldiaColores:
    'https://bogota.gov.co/mi-ciudad/habitat/asi-puedes-separar-residuos-segun-el-color-de-las-bolsas-en-bogota',
  uaespCarrera:
    'https://www.uaesp.gov.co/noticias/distrito-se-suma-la-carrera-verde-2026-pedagogia-separacion-y-aprovechamiento-residuos',
  aseoBogota:
    'https://aseobogota.uaesp.gov.co/articulo.php?slug=que-esta-permitido-y-que-no-al-sacar-la-basura-en-bogota&from=noticias',
}

const CATEGORIAS = [
  {
    id: 'blanco',
    nombre: 'Residuos aprovechables',
    bolsa: 'Bolsa blanca',
    color: '#ffffff',
    colorTexto: '#23483c',
    icono: Recycle,
    descripcion:
      'Materiales que pueden volver a una cadena productiva. Deben entregarse limpios y secos para que los recicladores de oficio puedan aprovecharlos.',
    ejemplos: ['Plástico', 'Vidrio de envases', 'Metales', 'Papel', 'Cartón', 'Multicapa limpio'],
    preparacion: [
      'Enjuaga y deja secar los envases.',
      'Mantén papel y cartón limpios, sin restos de comida.',
      'Presenta la bolsa de manera que el reciclador pueda acceder a ella.',
    ],
    errores: ['Mezclarlos con comida o líquidos.', 'Entregar envases sucios o mojados.'],
  },
  {
    id: 'negro',
    nombre: 'Residuos no aprovechables',
    bolsa: 'Bolsa negra',
    color: '#202420',
    colorTexto: '#f7f4ec',
    icono: Trash2,
    descripcion:
      'Residuos ordinarios que no tienen una ruta de aprovechamiento en el servicio de aseo. Deben ir cerrados en bolsa negra para su disposición final.',
    ejemplos: [
      'Papel higiénico usado',
      'Servilletas usadas',
      'Papel y cartón contaminados con comida',
      'Residuos sanitarios no peligrosos',
    ],
    preparacion: [
      'No mezcles aquí materiales limpios que puedan aprovecharse.',
      'Cierra bien la bolsa antes de presentarla.',
      'Respeta los días y horarios de recolección de tu localidad.',
    ],
    errores: ['Depositar papel limpio que debía ir en bolsa blanca.', 'Mezclar pilas o medicamentos con la basura ordinaria.'],
  },
  {
    id: 'verde',
    nombre: 'Residuos orgánicos aprovechables',
    bolsa: 'Bolsa verde',
    color: '#2f7d4f',
    colorTexto: '#ffffff',
    icono: Leaf,
    descripcion:
      'Restos de alimentos que pueden tratarse y transformarse. La Resolución 2184 de 2019 los ubica en el color verde dentro del código nacional.',
    ejemplos: [
      'Cáscaras de frutas',
      'Sobras de comida',
      'Peladuras de verduras',
      'Semillas y huesos de alimentos',
    ],
    preparacion: [
      'Sepáralos desde la cocina, antes de mezclarlos con otros residuos.',
      'Evita mezclar plásticos, vidrio o metal con los orgánicos.',
      'Usa la bolsa verde y sigue las indicaciones del operador de aseo.',
    ],
    errores: ['Incluir envases o plásticos en la bolsa verde.', 'Mezclar orgánicos con materiales limpios de bolsa blanca.'],
  },
]

const CATEGORIA_ESPECIAL = {
  id: 'especial',
  nombre: 'Manejo especial',
  bolsa: 'No va en bolsa convencional',
  color: '#d98268',
  colorTexto: '#17352b',
  icono: TriangleAlert,
  descripcion:
    'No pertenece a las tres bolsas del código de colores. Estos residuos requieren puntos posconsumo, gestores autorizados o Ecopuntos según el caso.',
}

const RESIDUOS = [
  {
    id: 'botella-plastica',
    nombre: 'Botella plástica limpia',
    categoria: 'blanco',
    icono: Recycle,
    explicacion:
      'Es un material aprovechable. Al estar limpia, puede entregarse en bolsa blanca para su recuperación.',
    preparacion: 'Enjuaga, deja secar y aplasta si es posible.',
    aviso: '',
  },
  {
    id: 'lata-aluminio',
    nombre: 'Lata de aluminio',
    categoria: 'blanco',
    icono: Recycle,
    explicacion: 'El aluminio es un metal aprovechable que se entrega en bolsa blanca.',
    preparacion: 'Enjuaga, seca y aplasta la lata.',
    aviso: '',
  },
  {
    id: 'papel-limpio',
    nombre: 'Papel limpio y seco',
    categoria: 'blanco',
    icono: Recycle,
    explicacion:
      'El papel limpio es aprovechable. Si se moja o se contamina con comida, pierde calidad para su recuperación.',
    preparacion: 'Mantenlo seco y separado de los restos de alimentos.',
    aviso: 'Si está sucio o húmedo, dispónelo en bolsa negra.',
  },
  {
    id: 'cascaras-frutas',
    nombre: 'Cáscaras de frutas',
    categoria: 'verde',
    icono: Leaf,
    explicacion:
      'Son residuos orgánicos aprovechables. Corresponden a la bolsa verde del código nacional de colores.',
    preparacion: 'Sepáralas en la cocina y evita mezclarlas con plásticos o vidrio.',
    aviso: '',
  },
  {
    id: 'restos-comida',
    nombre: 'Restos de comida',
    categoria: 'verde',
    icono: Leaf,
    explicacion:
      'Las sobras de comida son orgánicos aprovechables y van en bolsa verde, según la Resolución 2184 de 2019.',
    preparacion: 'Retíralos de la fuente antes de mezclarlos con el resto de la basura.',
    aviso: '',
  },
  {
    id: 'servilleta-usada',
    nombre: 'Servilleta usada',
    categoria: 'negro',
    icono: Trash2,
    explicacion:
      'Aunque el papel limpio es aprovechable, la servilleta usada se clasifica como residuo ordinario no aprovechable.',
    preparacion: 'Dispónela en bolsa negra junto con los residuos ordinarios.',
    aviso: 'No la mezcles con papel limpio destinado a bolsa blanca.',
  },
  {
    id: 'papel-higienico',
    nombre: 'Papel higiénico',
    categoria: 'negro',
    icono: Trash2,
    explicacion:
      'El Observatorio Ambiental de Bogotá lo clasifica como ordinario no aprovechable. Va en bolsa negra.',
    preparacion: 'Deposítalo en bolsa negra y ciérrala correctamente.',
    aviso: '',
  },
  {
    id: 'vidrio-envases',
    nombre: 'Vidrio de envases',
    categoria: 'blanco',
    icono: Recycle,
    explicacion: 'Los envases de vidrio limpios son residuos aprovechables del bolsa blanca.',
    preparacion: 'Enjuaga el envase y déjalo secar antes de entregarlo.',
    aviso: '',
  },
  {
    id: 'carton-limpio',
    nombre: 'Cartón limpio',
    categoria: 'blanco',
    icono: Recycle,
    explicacion:
      'El cartón limpio y seco es un material aprovechable que debe entregarse en bolsa blanca.',
    preparacion: 'Mantenlo seco y aplástable para ocupar menos espacio.',
    aviso: 'Si tiene grasa o restos de comida, va en bolsa negra.',
  },
  {
    id: 'pilas',
    nombre: 'Pilas',
    categoria: 'especial',
    icono: TriangleAlert,
    explicacion:
      'Las pilas requieren un sistema posconsumo. La Alcaldía de Bogotá advierte que nunca deben ir en la bolsa negra.',
    preparacion: 'Guárdalas separadas y llévalas a un punto autorizado o gestor habilitado.',
    aviso: 'No las mezcles con residuos ordinarios ni las abandones en la calle.',
  },
  {
    id: 'medicamentos',
    nombre: 'Medicamentos vencidos',
    categoria: 'especial',
    icono: TriangleAlert,
    explicacion:
      'El Observatorio Ambiental de Bogotá los incluye dentro de los residuos posconsumo con manejo especial.',
    preparacion: 'Conserva el envase cuando sea posible y entrégalo en un punto autorizado.',
    aviso: 'No los deposites en ninguna de las tres bolsas convencionales.',
  },
  {
    id: 'celulares-computadores',
    nombre: 'Aparatos electrónicos',
    categoria: 'especial',
    icono: TriangleAlert,
    explicacion:
      'Son residuos electrónicos con manejo diferenciado. La Alcaldía Mayor los señala como residuos peligrosos que no van en bolsa negra.',
    preparacion: 'Llévalos a puntos especializados o gestores autorizados.',
    aviso: 'No los abandones en contenedores, andenes ni zonas verdes.',
  },
]

const FILTROS = [
  { id: 'todas', nombre: 'Todos' },
  ...CATEGORIAS.map((categoria) => ({
    id: categoria.id,
    nombre: categoria.bolsa.replace('Bolsa ', 'Bolsa '),
  })),
  { id: 'especial', nombre: 'Manejo especial' },
]

const ERRORES = [
  {
    id: 'mezclar',
    titulo: 'Mezclar aprovechables con restos de comida',
    texto:
      'Un envase limpio se convierte en residuo no aprovechable si se contamina con alimentos.',
    correction: 'Sepáralo antes y mantenlo limpio y seco en bolsa blanca.',
  },
  {
    id: 'sucios',
    titulo: 'Entregar materiales sucios o mojados',
    texto:
      'El papel, el cartón y los envases húmedos pierden calidad y dificultan el trabajo de los recicladores.',
    correction: 'Enjuaga, seca y aplasta los envases antes de entregarlos.',
  },
  {
    id: 'especiales',
    titulo: 'Poner residuos especiales en bolsas convencionales',
    texto:
      'Pilas, medicamentos y electrónicos pueden afectar la salud y el ambiente si se mezclan con la basura.',
    correction: 'Llévalos a puntos posconsumo, Ecopuntos o gestores autorizados.',
  },
  {
    id: 'origen',
    titulo: 'No separar desde el origen',
    texto:
      'Separar en la calle o junto al camión es tardío: los materiales ya se mezclaron y pierden oportunidad.',
    correction: 'Coloca las tres bolsas en casa y usa la correcta desde el primer momento.',
  },
]

const PREGUNTAS = [
  {
    id: 'p1',
    enunciado: 'Una botella plástica limpia y seca, ¿en qué bolsa se deposita?',
    opciones: [
      { id: 'blanca', texto: 'Bolsa blanca' },
      { id: 'verde', texto: 'Bolsa verde' },
      { id: 'negra', texto: 'Bolsa negra' },
      { id: 'especial', texto: 'Punto de manejo especial' },
    ],
    respuesta: 'blanca',
    explicacion: 'El plástico limpio es un residuo aprovechable y va en bolsa blanca.',
  },
  {
    id: 'p2',
    enunciado: 'Las cáscaras de frutas y las sobras de comida corresponden a:',
    opciones: [
      { id: 'blanca', texto: 'Residuos aprovechables en bolsa blanca' },
      { id: 'verde', texto: 'Residuos orgánicos aprovechables en bolsa verde' },
      { id: 'negra', texto: 'Residuos no aprovechables en bolsa negra' },
      { id: 'especial', texto: 'Residuos de manejo especial' },
    ],
    respuesta: 'verde',
    explicacion: 'La Resolución 2184 de 2019 asigna el color verde a los orgánicos aprovechables.',
  },
  {
    id: 'p3',
    enunciado: 'Un papel higiénico usado, ¿dónde debe disponerse?',
    opciones: [
      { id: 'blanca', texto: 'Bolsa blanca, porque es papel' },
      { id: 'verde', texto: 'Bolsa verde, porque es orgánico' },
      { id: 'negra', texto: 'Bolsa negra, porque no es aprovechable' },
      { id: 'especial', texto: 'Punto posconsumo' },
    ],
    respuesta: 'negra',
    explicacion: 'El OAB Bogotá clasifica el papel higiénico usado como ordinario no aprovechable.',
  },
  {
    id: 'p4',
    enunciado: 'Las pilas usadas requieren:',
    opciones: [
      { id: 'blanca', texto: 'Bolsa blanca junto con envases limpios' },
      { id: 'verde', texto: 'Bolsa verde junto con orgánicos' },
      { id: 'negra', texto: 'Bolsa negra con residuos ordinarios' },
      { id: 'especial', texto: 'Un punto autorizado o gestor habilitado' },
    ],
    respuesta: 'especial',
    explicacion: 'Las pilas no van en bolsa negra: tienen un sistema posconsumo especial.',
  },
  {
    id: 'p5',
    enunciado: '¿Cuál es la mejor forma de presentar los materiales aprovechables?',
    opciones: [
      { id: 'limpios', texto: 'Limpios y secos en bolsa blanca' },
      { id: 'mojados', texto: 'Mojados en bolsa verde' },
      { id: 'mezclados', texto: 'Mezclados con restos de comida en bolsa blanca' },
      { id: 'compactador', texto: 'Dentro del camión compactador, sin separar' },
    ],
    respuesta: 'limpios',
    explicacion: 'La UAESP recomienda entregar el material aprovechable limpio y seco en bolsa blanca.',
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

function ContenedorIlustrado({ categoria, icono: Icono, pequeno = false }) {
  return (
    <div
      className={`aprende__bin aprende__bin--${categoria.id}${
        pequeno ? ' aprende__bin--pequeno' : ''
      }`}
      style={{ '--color-categoria': categoria.color, '--color-texto-categoria': categoria.colorTexto }}
      aria-hidden="true"
    >
      <span className="aprende__bin-tapa" />
      <span className="aprende__bin-cuerpo">
        <Icono size={pequeno ? 20 : 30} />
      </span>
      <span className="aprende__bin-base" />
    </div>
  )
}

function AprendeReciclar() {
  const [consulta, setConsulta] = useState('')
  const [filtro, setFiltro] = useState('todas')
  const [seleccionadoId, setSeleccionadoId] = useState(null)

  const [indice, setIndice] = useState(0)
  const [respuesta, setRespuesta] = useState(null)
  const [respondida, setRespondida] = useState(false)
  const [puntaje, setPuntaje] = useState(0)
  const [terminado, setTerminado] = useState(false)

  const textoNormalizado = consulta.trim().toLowerCase()
  const resultados = RESIDUOS.filter((residuo) => {
    const coincideTexto = residuo.nombre.toLowerCase().includes(textoNormalizado)
    const coincideFiltro = filtro === 'todas' || residuo.categoria === filtro
    return coincideTexto && coincideFiltro
  })

  const seleccionado = RESIDUOS.find((residuo) => residuo.id === seleccionadoId)
  const categoriaSeleccionada = seleccionado
    ? seleccionado.categoria === 'especial'
      ? CATEGORIA_ESPECIAL
      : CATEGORIAS.find((categoria) => categoria.id === seleccionado.categoria)
    : null

  const pregunta = PREGUNTAS[indice]
  const esCorrecta = respuesta === pregunta.respuesta

  function comprobarRespuesta() {
    if (!respuesta || respondida) return
    if (esCorrecta) setPuntaje((puntos) => puntos + 1)
    setRespondida(true)
  }

  function siguientePregunta() {
    if (indice < PREGUNTAS.length - 1) {
      setIndice((actual) => actual + 1)
      setRespuesta(null)
      setRespondida(false)
    } else {
      setTerminado(true)
    }
  }

  function reiniciarQuiz() {
    setIndice(0)
    setRespuesta(null)
    setRespondida(false)
    setPuntaje(0)
    setTerminado(false)
  }

  return (
    <section
      id="aprende-a-reciclar"
      className="seccion aprende"
      aria-labelledby="aprende-titulo"
    >
      <div className="seccion__contenido">
        {/* A. Introducción */}
        <header className="aprende__cabecera">
          <div className="aprende__cabecera-texto">
            <p className="aprende__etiqueta">
              <span aria-hidden="true" /> 07 · Aprende a reciclar
            </p>
            <h1 id="aprende-titulo" className="aprende__titulo">
              Reciclar empieza <em>en casa</em>
            </h1>
            <p className="aprende__lede">
              Separar correctamente los residuos desde el hogar facilita su
              aprovechamiento, ayuda a los recicladores de oficio y disminuye
              la cantidad de materiales que terminan en disposición final.
            </p>
            <p className="aprende__entradilla">
              Tres bolsas, una decisión diaria y una ciudad que se ve mejor.
            </p>
            <p className="aprende__fuente-corta">
              Código de colores vigente según el{' '}
              <Fuente href={FUENTES.resolucion}>artículo 4 de la Resolución 2184 de 2019</Fuente>.
            </p>
          </div>

          <div
            className="aprende__escena"
            role="img"
            aria-label="Ilustración de las tres bolsas de separación: blanca, verde y negra"
          >
            <div className="aprende__escena-brillo" aria-hidden="true" />
            <div className="aprende__escena-bines">
              <ContenedorIlustrado categoria={CATEGORIAS[0]} icono={Recycle} />
              <ContenedorIlustrado categoria={CATEGORIAS[2]} icono={Leaf} />
              <ContenedorIlustrado categoria={CATEGORIAS[1]} icono={Trash2} />
            </div>
            <p className="aprende__escena-pie" aria-hidden="true">
              Blanca · Verde · Negra
            </p>
          </div>
        </header>

        {/* B. Aprende a separar */}
        <section className="aprende__categorias" aria-labelledby="aprende-categorias-titulo">
          <div className="aprende__apartado-cabecera">
            <p className="aprende__etiqueta">A · Aprende a separar</p>
            <h2 id="aprende-categorias-titulo" className="aprende__titulo-seccion">
              Tres bolsas con un propósito claro
            </h2>
            <p>
              Estas categorías son las definidas en el código de colores
              adoptado en Colombia para la separación en la fuente. Bogotá las
              promueve en su pedagogía ciudadana actual.
            </p>
          </div>

          <div className="aprende__tarjetas-categoria">
            {CATEGORIAS.map((categoria, indice) => {
              const Icono = categoria.icono
              return (
                <article
                  key={categoria.id}
                  className={`aprende__categoria aprende__categoria--${categoria.id}`}
                  style={{
                    '--color-categoria': categoria.color,
                    '--color-texto-categoria': categoria.colorTexto,
                  }}
                >
                  <header className="aprende__categoria-cabecera">
                    <ContenedorIlustrado categoria={categoria} icono={Icono} pequeno />
                    <div>
                      <p className="aprende__categoria-bolsa">{categoria.bolsa}</p>
                      <h3>{categoria.nombre}</h3>
                    </div>
                  </header>

                  <p className="aprende__categoria-descripcion">{categoria.descripcion}</p>

                  <div className="aprende__categoria-bloque">
                    <h4>
                      <Check size={15} aria-hidden="true" /> Ejemplos cotidianos
                    </h4>
                    <ul>
                      {categoria.ejemplos.map((ejemplo) => (
                        <li key={ejemplo}>{ejemplo}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="aprende__categoria-bloque">
                    <h4>
                      <Info size={15} aria-hidden="true" /> Cómo prepararlos
                    </h4>
                    <ul>
                      {categoria.preparacion.map((paso) => (
                        <li key={paso}>{paso}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="aprende__categoria-bloque aprende__categoria-bloque--errores">
                    <h4>
                      <TriangleAlert size={15} aria-hidden="true" /> Errores que debes evitar
                    </h4>
                    <ul>
                      {categoria.errores.map((error) => (
                        <li key={error}>{error}</li>
                      ))}
                    </ul>
                  </div>

                  <span className="aprende__categoria-num" aria-hidden="true">
                    0{indice + 1}
                  </span>
                </article>
              )
            })}
          </div>

          <aside className="aprende__advertencia" aria-labelledby="aprende-especial-titulo">
            <span className="aprende__advertencia-icono" aria-hidden="true">
              <TriangleAlert size={24} />
            </span>
            <div>
              <h3 id="aprende-especial-titulo">
                Advertencia: no todo cabe en estas tres bolsas
              </h3>
              <p>
                Pilas, medicamentos vencidos, computadores, celulares, llantas,
                jeringas y escombros requieren un manejo especial. No deben
                depositarse indiscriminadamente en bolsas convencionales ni
                abandonarse en el espacio público.
              </p>
              <p className="aprende__advertencia-fuente">
                Fuentes:{' '}
                <Fuente href={FUENTES.alcaldiaColores}>Alcaldía Mayor de Bogotá</Fuente>,{' '}
                <Fuente href={FUENTES.oabTipos}>Observatorio Ambiental de Bogotá</Fuente> y{' '}
                <Fuente href={FUENTES.aseoBogota}>Aseo Bogotá · UAESP</Fuente>.
              </p>
            </div>
          </aside>
        </section>

        {/* C. Clasificador interactivo */}
        <section className="aprende__clasificador" aria-labelledby="aprende-clasificador-titulo">
          <div className="aprende__clasificador-cabecera">
            <p className="aprende__etiqueta">B · Clasificador interactivo</p>
            <h2 id="aprende-clasificador-titulo" className="aprende__titulo-seccion">
              ¿Dónde va este residuo?
            </h2>
            <p>
              Busca un residuo, elige un filtro y selecciona un resultado para
              conocer su categoría, preparación y recomendaciones.
            </p>
          </div>

          <div className="aprende__herramienta">
            <div className="aprende__controles">
              <label className="aprende__buscador">
                <span>Buscar residuo</span>
                <span className="aprende__campo">
                  <Search size={18} aria-hidden="true" />
                  <input
                    type="search"
                    value={consulta}
                    onChange={(evento) => setConsulta(evento.target.value)}
                    placeholder="Ej. botella, pilas, cartón…"
                    aria-describedby="aprende-buscar-ayuda"
                  />
                </span>
              </label>
              <p id="aprende-buscar-ayuda" className="aprende__ayuda">
                Puedes escribir una palabra parcial del nombre.
              </p>

              <div className="aprende__filtros" role="group" aria-label="Filtrar por categoría">
                {FILTROS.map((opcion) => (
                  <button
                    key={opcion.id}
                    type="button"
                    className={`aprende__filtro${
                      filtro === opcion.id ? ' aprende__filtro--activo' : ''
                    }`}
                    aria-pressed={filtro === opcion.id}
                    onClick={() => setFiltro(opcion.id)}
                  >
                    {opcion.nombre}
                  </button>
                ))}
              </div>

              <p className="aprende__contador" role="status">
                {resultados.length} {resultados.length === 1 ? 'resultado' : 'resultados'}
              </p>

              <ul className="aprende__resultados">
                {resultados.length === 0 && (
                  <li className="aprende__sin-resultados">
                    No encontramos residuos con ese nombre. Prueba con otra palabra.
                  </li>
                )}
                {resultados.map((residuo) => {
                  const Icono = residuo.icono
                  const categoria = residuo.categoria === 'especial'
                    ? CATEGORIA_ESPECIAL
                    : CATEGORIAS.find((item) => item.id === residuo.categoria)
                  return (
                    <li key={residuo.id}>
                      <button
                        type="button"
                        className={`aprende__resultado${
                          seleccionadoId === residuo.id ? ' aprende__resultado--activo' : ''
                        }`}
                        aria-pressed={seleccionadoId === residuo.id}
                        onClick={() => setSeleccionadoId(residuo.id)}
                      >
                        <span
                          className="aprende__resultado-icono"
                          style={{
                            '--color-categoria': categoria.color,
                            '--color-texto-categoria': categoria.colorTexto,
                          }}
                        >
                          <Icono size={18} aria-hidden="true" />
                        </span>
                        <span className="aprende__resultado-nombre">{residuo.nombre}</span>
                        <ChevronRight size={16} aria-hidden="true" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <aside className="aprende__detalle" aria-live="polite">
              {!seleccionado && (
                <div className="aprende__detalle-vacio">
                  <span aria-hidden="true">
                    <Recycle size={34} />
                  </span>
                  <h3>Selecciona un residuo</h3>
                  <p>
                    Aquí verás la categoría correcta, cómo prepararlo y si
                    necesita una recomendación especial.
                  </p>
                </div>
              )}

              {seleccionado && (
                <div
                  key={seleccionado.id}
                  className="aprende__detalle-contenido"
                  style={{
                    '--color-categoria': categoriaSeleccionada.color,
                    '--color-texto-categoria': categoriaSeleccionada.colorTexto,
                  }}
                >
                  <div className="aprende__detalle-encabezado">
                    <ContenedorIlustrado
                      categoria={categoriaSeleccionada}
                      icono={seleccionado.icono}
                      pequeno
                    />
                    <div>
                      <p className="aprende__detalle-bolsa">
                        <span>{categoriaSeleccionada.nombre}</span>
                        <span aria-hidden="true">·</span>
                        <span>{categoriaSeleccionada.bolsa}</span>
                      </p>
                      <h3>{seleccionado.nombre}</h3>
                    </div>
                  </div>

                  <div className="aprende__detalle-bloque">
                    <h4>¿Por qué?</h4>
                    <p>{seleccionado.explicacion}</p>
                  </div>

                  <div className="aprende__detalle-bloque">
                    <h4>Cómo prepararlo</h4>
                    <p>{seleccionado.preparacion}</p>
                  </div>

                  {seleccionado.aviso && (
                    <p className="aprende__detalle-aviso">
                      <TriangleAlert size={16} aria-hidden="true" />
                      {seleccionado.aviso}
                    </p>
                  )}
                </div>
              )}

              <p className="aprende__detalle-nota">
                Las recomendaciones concretas son pedagogía distrital; el
                código obligatorio de colores es el de la{' '}
                <Fuente href={FUENTES.resolucion}>Resolución 2184 de 2019</Fuente>.
              </p>
            </aside>
          </div>
        </section>

        {/* D. Errores comunes */}
        <section className="aprende__errores" aria-labelledby="aprende-errores-titulo">
          <div className="aprende__errores-cabecera">
            <p className="aprende__etiqueta">C · Errores que debemos evitar</p>
            <h2 id="aprende-errores-titulo" className="aprende__titulo-seccion">
              Pequeños descuidos, grandes pérdidas
            </h2>
            <p>
              Corregir estos hábitos mejora la calidad del material que reciben
              los recicladores y evita que residuos especiales se mezclen con
              la basura ordinaria.
            </p>
          </div>

          <ul className="aprende__lista-errores">
            {ERRORES.map((error, indice) => (
              <li key={error.id} className="aprende__error">
                <span className="aprende__error-num" aria-hidden="true">
                  0{indice + 1}
                </span>
                <div>
                  <h3>{error.titulo}</h3>
                  <p>{error.texto}</p>
                  <p className="aprende__error-correccion">
                    <Check size={16} aria-hidden="true" /> {error.correction}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* E. Reto interactivo */}
        <section className="aprende__reto" aria-labelledby="aprende-reto-titulo">
          <div className="aprende__reto-cabecera">
            <p className="aprende__etiqueta">D · Pequeño reto</p>
            <h2 id="aprende-reto-titulo" className="aprende__titulo-seccion">
              ¿Ya sabes separar?
            </h2>
            <p>Cinco preguntas rápidas para comprobar lo aprendido.</p>
          </div>

          {!terminado ? (
            <div className="aprende__quiz">
              <div className="aprende__quiz-progreso">
                <span>
                  Pregunta {indice + 1} de {PREGUNTAS.length}
                </span>
                <span className="aprende__quiz-barra" aria-hidden="true">
                  <span style={{ width: `${((indice + 1) / PREGUNTAS.length) * 100}%` }} />
                </span>
                <span className="aprende__quiz-puntaje">Puntuación: {puntaje}</span>
              </div>

              <fieldset className="aprende__quiz-campos" disabled={respondida}>
                <legend>{pregunta.enunciado}</legend>
                <div className="aprende__opciones">
                  {pregunta.opciones.map((opcion) => (
                    <label
                      key={opcion.id}
                      className={`aprende__opcion${
                        respuesta === opcion.id ? ' aprende__opcion--seleccionada' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name={`pregunta-${pregunta.id}`}
                        value={opcion.id}
                        checked={respuesta === opcion.id}
                        onChange={() => setRespuesta(opcion.id)}
                      />
                      <span>{opcion.texto}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {respondida && (
                <p
                  className={`aprende__feedback ${
                    esCorrecta ? 'aprende__feedback--bien' : 'aprende__feedback--revisar'
                  }`}
                  role="status"
                >
                  <strong>{esCorrecta ? '¡Correcto!' : 'No del todo.'}</strong>{' '}
                  {pregunta.explicacion}
                </p>
              )}

              <div className="aprende__quiz-acciones">
                <button
                  type="button"
                  className="aprende__boton aprende__boton--primario"
                  onClick={comprobarRespuesta}
                  disabled={!respuesta || respondida}
                >
                  Comprobar respuesta
                </button>
                <button
                  type="button"
                  className="aprende__boton aprende__boton--secundario"
                  onClick={siguientePregunta}
                  disabled={!respondida}
                >
                  {indice === PREGUNTAS.length - 1 ? 'Ver resultado' : 'Siguiente pregunta'}
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="aprende__puntaje" role="status">
              <span className="aprende__puntaje-icono" aria-hidden="true">
                <Trophy size={28} />
              </span>
              <p className="aprende__puntaje-etiqueta">Tu puntaje</p>
              <p className="aprende__puntaje-numero">
                {puntaje} <span>/ {PREGUNTAS.length}</span>
              </p>
              <p className="aprende__puntaje-texto">
                {puntaje === PREGUNTAS.length
                  ? '¡Excelente! Ya tienes las ideas claras para separar desde casa.'
                  : 'Buen intento. Revisa las respuestas y vuelve a practicar cuando quieras.'}
              </p>
              <button
                type="button"
                className="aprende__boton aprende__boton--primario"
                onClick={reiniciarQuiz}
              >
                <RotateCcw size={17} aria-hidden="true" /> Volver a intentarlo
              </button>
            </div>
          )}
        </section>

        {/* F. Cierre */}
        <section className="aprende__cierre" aria-labelledby="aprende-cierre-titulo">
          <div className="aprende__cierre-texto">
            <p className="aprende__etiqueta">E · Una decisión cotidiana</p>
            <h2 id="aprende-cierre-titulo" className="aprende__titulo-seccion">
              Peguen la separación en su rutina
            </h2>
            <p className="aprende__cierre-frase">
              “Una buena separación puede comenzar con una sola decisión cotidiana.”
            </p>
            <p>
              Cuando separias bien, haces más fácil el trabajo de quienes
              recuperan materiales y reduces lo que se envía a disposición
              final. El siguiente paso es encontrar dónde entregar lo que tu
              operador de aseo no recoge.
            </p>
            <Link className="aprende__enlace" to="/encuentra-donde-reciclar">
              Encuentra dónde reciclar <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="aprende__sello-cierre" aria-hidden="true">
            <Recycle size={34} />
            <span>Separar es comenzar</span>
          </div>
        </section>

        {/* Fuentes */}
        <footer className="aprende__fuentes">
          <h2 className="aprende__fuentes-titulo">Normativa y fuentes consultadas</h2>
          <ol>
            <li>
              <Fuente href={FUENTES.resolucion}>
                Alcaldía Mayor de Bogotá · Resolución 2184 de 2019, artículo 4
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.minambienteFaq}>
                Ministerio de Ambiente y Desarrollo Sostenible · Preguntas frecuentes, numeral 24
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.oabTipos}>
                Observatorio Ambiental de Bogotá · ¿Qué tipos de residuos generamos y cómo se aprovechan?
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.alcaldiaColores}>
                Alcaldía Mayor de Bogotá · Así puedes separar residuos según el color de las bolsas
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.uaespCarrera}>
                UAESP · Pedagogía en separación y aprovechamiento, abril de 2026
              </Fuente>
            </li>
            <li>
              <Fuente href={FUENTES.aseoBogota}>
                Aseo Bogotá · Qué está permitido y qué no al sacar la basura, julio de 2026
              </Fuente>
            </li>
          </ol>
        </footer>
      </div>
    </section>
  )
}

export default AprendeReciclar
