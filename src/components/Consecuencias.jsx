import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Droplets,
  Layers,
  Leaf,
  Recycle,
  Search,
  TriangleAlert,
  Truck,
  Users,
  Wind,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import './Consecuencias.css'

/**
 * Consecuencias — efectos de la brecha de reciclaje y acciones ciudadanas.
 * Los contenidos son cualitativos y se apoyan en fuentes distritales y nacionales.
 * No se presentan cifras nuevas ni se atribuye la vida útil de Doña Juana
 * exclusivamente al reciclaje.
 */

const FUENTES = {
  uaespSeparacion:
    'https://www.uaesp.gov.co/noticias/asofrain-y-la-uaesp-impulsan-la-correcta-separacion-residuos-usaquen',
  alcaldiaRecicladores:
    'https://bogota.gov.co/mi-ciudad/habitat/recicladora-de-oficio-invita-separar-los-residuos-de-correcta-manera',
  sdaGlosario: 'https://www.ambientebogota.gov.co/web/transparencia/glosario',
  oabEnergia:
    'https://oab.ambientebogota.gov.co/te-contamos-como-bogota-transformara-sus-residuos-en-energia/',
  minAmbiente:
    'https://www.minambiente.gov.co/wp-content/uploads/2023/07/Informe-al-Congreso-Sector-Ambiente-2022-2023.pdf',
}

const AMBIENTALES = [
  {
    id: 'relleno',
    icono: Layers,
    titulo: 'Mayor presión sobre el relleno sanitario',
    texto:
      'Cada material que pudo aprovecharse y no se recuperó ocupa espacio en una celda. Papel, plástico, vidrio o metal se suman al flujo ordinario y llegan a la disposición final cuando no encuentran una ruta de recuperación.',
    destacada: true,
  },
  {
    id: 'materiales',
    icono: Recycle,
    titulo: 'Pérdida de materiales aprovechables',
    texto:
      'Mezclarlos con lo ordinario o entregarlos sucios y húmedos reduce su calidad. Lo que pudo volver a una cadena productiva deja de circular y se convierte en un residuo que debe enterrarse.',
  },
  {
    id: 'transporte',
    icono: Truck,
    titulo: 'Más transporte y disposición',
    texto:
      'Un residuo que no se aprovecha debe ser recolectado, trasladado y dispuesto. Más volumen hacia disposición final significa más recorridos y más gestión del sitio receptor.',
  },
  {
    id: 'riesgos',
    icono: TriangleAlert,
    titulo: 'Riesgos por un manejo inadecuado',
    texto:
      'La descomposición de los residuos y una disposición sin controles pueden generar lixiviados, gases y malos olores. Por eso el manejo técnico del relleno requiere captación y tratamiento.',
  },
  {
    id: 'afectaciones',
    icono: Wind,
    titulo: 'Posibles afectaciones al suelo, agua y aire',
    texto:
      'Los lixiviados pueden incidir sobre el subsuelo y cuerpos de agua cercanos; el metano y otros gases aportan al efecto invernadero. Reducir lo que se entierra ayuda, aunque no es la única medida.',
  },
]

const ACCIONES = [
  {
    id: 'separar',
    icono: Check,
    titulo: 'Separar correctamente',
    texto:
      'Usa dos bolsas: blanca para materiales reciclables y negra para los no aprovechables o contaminados.',
  },
  {
    id: 'limpios',
    icono: Droplets,
    titulo: 'Entregarlos limpios y secos',
    texto:
      'Retira líquidos y restos de comida, y aplasta botellas y latas antes de entregarlas.',
  },
  {
    id: 'reducir',
    icono: Leaf,
    titulo: 'Reducir el consumo innecesario',
    texto:
      'Comprar solo lo necesario y preferir opciones reutilizables evita residuos antes de que existan.',
  },
  {
    id: 'apoyar',
    icono: Users,
    titulo: 'Apoyar a los recicladores',
    texto:
      'Reconoce su trabajo, entrega el material directamente cuando sea posible y respalda sus organizaciones.',
  },
  {
    id: 'consultar',
    icono: Search,
    titulo: 'Consultar alternativas de aprovechamiento',
    texto:
      'Pilas, cables y electrodomésticos tienen puntos autorizados: infórmate antes de disponerlos.',
  },
]

function Consecuencias() {
  return (
    <section id="consecuencias" className="seccion consec" aria-labelledby="consec-titulo">
      <div className="seccion__contenido">
        {/* A. Introducción */}
        <header className="consec__cabecera">
          <div className="consec__cabecera-texto">
            <p className="consec__etiqueta">
              <span aria-hidden="true" /> A · Consecuencias
            </p>
            <h1 id="consec-titulo" className="consec__titulo">
              Lo que no recuperamos también tiene consecuencias
            </h1>
            <p className="consec__lede">
              Cuando papel, cartón, plástico, vidrio o metal se mezclan con los
              residuos ordinarios, o llegan sucios y húmedos, dejan de circular
              en la cadena productiva. Lo que no se separa en la fuente no
              desaparece: se transporta, se compacta y termina en la disposición
              final.
            </p>
            <p className="consec__entradilla">
              La brecha de reciclaje no es solo una diferencia de porcentajes.
              Se traduce en materiales perdidos y en más carga para el sistema.
            </p>
            <p className="consec__fuente-corta">
              Fuentes:{' '}
              <a href={FUENTES.uaespSeparacion} target="_blank" rel="noopener noreferrer">
                UAESP, junio de 2025
              </a>{' '}
              y{' '}
              <a href={FUENTES.alcaldiaRecicladores} target="_blank" rel="noopener noreferrer">
                Alcaldía Mayor de Bogotá, febrero de 2026
              </a>
              .
            </p>
          </div>

          <aside className="consec__nota-editorial" aria-label="Idea clave de la sección">
            <span className="consec__numero" aria-hidden="true">
              04
            </span>
            <p className="consec__nota-titulo">Separar es prevenir.</p>
            <p>
              Un aprovechable bien separado deja de ser basura: vuelve a ser un
              material con valor. Uno mal separado se convierte en carga para
              el relleno.
            </p>
            <span className="consec__nota-pie" aria-hidden="true">
              RE·CICLA · observatorio ciudadano
            </span>
          </aside>
        </header>

        {/* B. Consecuencias ambientales */}
        <section className="consec__ambientales" aria-labelledby="consec-ambientales-titulo">
          <div className="consec__apartado-cabecera">
            <p className="consec__etiqueta">B · Consecuencias ambientales</p>
            <h2 id="consec-ambientales-titulo" className="consec__titulo-seccion">
              Cinco efectos de dejar escapar materiales aprovechables
            </h2>
            <p>
              La separación insuficiente no solo reduce el aprovechamiento:
              transforma lo que pudo recuperarse en un residuo que debe
              gestionarse como disposición final.
            </p>
          </div>

          <ul className="consec__tarjetas">
            {AMBIENTALES.map(({ id, icono: Icono, titulo, texto, destacada }) => (
              <li
                key={id}
                className={`consec__tarjeta${destacada ? ' consec__tarjeta--destacada' : ''}`}
              >
                <span className="consec__icono" aria-hidden="true">
                  <Icono size={22} />
                </span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ul>

          <p className="consec__nota-fuente">
            Fuentes:{' '}
            <a href={FUENTES.uaespSeparacion} target="_blank" rel="noopener noreferrer">
              UAESP
            </a>
            ,{' '}
            <a href={FUENTES.alcaldiaRecicladores} target="_blank" rel="noopener noreferrer">
              Alcaldía Mayor
            </a>{' '}
            y{' '}
            <a href={FUENTES.oabEnergia} target="_blank" rel="noopener noreferrer">
              Observatorio Ambiental de Bogotá
            </a>
            . El{' '}
            <a href={FUENTES.sdaGlosario} target="_blank" rel="noopener noreferrer">
              glosario de la SDA
            </a>{' '}
            precisa los conceptos de aprovechamiento y disposición final.
          </p>
        </section>

        {/* C. Consecuencias sociales */}
        <section className="consec__sociales" aria-labelledby="consec-sociales-titulo">
          <div className="consec__sociales-intro">
            <p className="consec__etiqueta consec__etiqueta--clara">
              C · Consecuencias sociales
            </p>
            <h2 id="consec-sociales-titulo" className="consec__titulo-seccion">
              Detrás de cada material recuperado hay trabajo digno
            </h2>
            <p>
              La recuperación no es solo un proceso técnico: es trabajo. En
              Bogotá, las personas del Registro Único de Recicladores de Oficio
              recorren la ciudad para recuperar materiales que, de otro modo, se
              enterrarían.
            </p>
            <p>
              La Alcaldía Mayor reporta más de 26.000 personas registradas y
              recuerda que separar bien facilita su labor y sostiene sus
              ingresos. Una separación incorrecta, en cambio, les quita
              materiales y dignidad a su oficio.
            </p>
            <p className="consec__fuente-corta consec__fuente-corta--clara">
              Fuente:{' '}
              <a href={FUENTES.alcaldiaRecicladores} target="_blank" rel="noopener noreferrer">
                Alcaldía Mayor de Bogotá, febrero de 2026
              </a>
              . <ArrowUpRight size={13} aria-hidden="true" />
            </p>
          </div>

          <div className="consec__sociales-lista">
            <article className="consec__social-item">
              <span className="consec__social-num" aria-hidden="true">
                01
              </span>
              <div>
                <h3>Quienes hacen posible la recuperación</h3>
                <p>
                  Los recicladores de oficio son actores fundamentales del
                  aprovechamiento. Su conocimiento define qué material puede
                  volver a una cadena productiva.
                </p>
              </div>
            </article>

            <article className="consec__social-item">
              <span className="consec__social-num" aria-hidden="true">
                02
              </span>
              <div>
                <h3>Cuando la separación falla</h3>
                <p>
                  Si los reciclables se mezclan con pañales, toallas higiénicas
                  o papeles sucios, el material se contamina y su recuperación
                  se dificulta o se pierde.
                </p>
              </div>
            </article>

            <article className="consec__social-item">
              <span className="consec__social-num" aria-hidden="true">
                03
              </span>
              <div>
                <h3>Reconocer y fortalecer su trabajo</h3>
                <p>
                  Apoyar sus organizaciones y los pilotos de recolección
                  selectiva ayuda a consolidar un modelo sostenible de gestión
                  basado en economía circular.
                </p>
              </div>
            </article>

            <article className="consec__social-item">
              <span className="consec__social-num" aria-hidden="true">
                04
              </span>
              <div>
                <h3>La participación ciudadana</h3>
                <p>
                  El operador hace su parte y los recicladores hacen la suya.
                  Falta que en casa y en el trabajo separemos bien para que el
                  equipo funcione.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* D. Cadena de consecuencias */}
        <section className="consec__cadena" aria-labelledby="consec-cadena-titulo">
          <div className="consec__cadena-cabecera">
            <p className="consec__etiqueta">D · Cadena de consecuencias</p>
            <h2 id="consec-cadena-titulo" className="consec__titulo-seccion">
              De un residuo generado a más presión sobre Doña Juana
            </h2>
            <p>
              Esta secuencia muestra cómo una decisión aparentemente pequeña —
              separar o no separar— se propaga por todo el sistema de residuos.
            </p>
          </div>

          <figure className="consec__diagrama">
            <ol className="consec__cadena-nodos" aria-label="Cadena simplificada de consecuencias de la separación insuficiente">
              <li className="consec__nodo">
                <span className="consec__nodo-num" aria-hidden="true">
                  1
                </span>
                <strong>Residuos generados</strong>
                <span>La ciudad produce residuos todos los días.</span>
              </li>
              <li className="consec__nodo">
                <span className="consec__nodo-num" aria-hidden="true">
                  2
                </span>
                <strong>Separación insuficiente</strong>
                <span>Aprovechables se mezclan con lo ordinario o llegan sucios.</span>
              </li>
              <li className="consec__nodo">
                <span className="consec__nodo-num" aria-hidden="true">
                  3
                </span>
                <strong>Menor recuperación</strong>
                <span>Menos material vuelve a las cadenas productivas.</span>
              </li>
              <li className="consec__nodo">
                <span className="consec__nodo-num" aria-hidden="true">
                  4
                </span>
                <strong>Mayor disposición final</strong>
                <span>Más residuos requieren transporte y enterramiento.</span>
              </li>
              <li className="consec__nodo consec__nodo--final">
                <span className="consec__nodo-num" aria-hidden="true">
                  5
                </span>
                <strong>Mayor presión sobre Doña Juana</strong>
                <span>Aumenta la carga que debe gestionar el relleno.</span>
              </li>
            </ol>
            <figcaption>
              Representación editorial simplificada, no una medición ni un
              modelo predictivo.
            </figcaption>
          </figure>

          <p className="consec__aclaracion">
            <TriangleAlert size={18} aria-hidden="true" />
            <span>
              La vida útil de Doña Juana depende de múltiples factores:
              cantidad y composición de los residuos, cobertura del servicio,
              infraestructura de tratamiento y decisiones de planificación.
              Separar y aprovechar es una palanca importante, no una causa
              única.
            </span>
          </p>
        </section>

        {/* E. ¿Qué podemos cambiar? */}
        <section className="consec__cambiar" aria-labelledby="consec-cambiar-titulo">
          <div className="consec__cambiar-cabecera">
            <p className="consec__etiqueta">E · ¿Qué podemos cambiar?</p>
            <h2 id="consec-cambiar-titulo" className="consec__titulo-seccion">
              Cinco acciones que empiezan antes del contenedor
            </h2>
          </div>

          <ol className="consec__acciones">
            {ACCIONES.map(({ id, icono: Icono, titulo, texto }, indice) => (
              <li key={id} className="consec__accion">
                <span className="consec__accion-icono" aria-hidden="true">
                  <Icono size={20} />
                </span>
                <div>
                  <span className="consec__accion-paso" aria-hidden="true">
                    Paso {indice + 1}
                  </span>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="consec__cta">
            <p>
              ¿Quieres una guía paso a paso para separar en casa? Encuentra allí
              qué va en cada bolsa y cómo preparar los materiales.
            </p>
            <Link className="consec__enlace" to="/aprende-a-reciclar">
              Aprende a reciclar <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <footer className="consec__fuentes">
          <p className="consec__etiqueta">Fuentes consultadas</p>
          <ul>
            <li>
              <a href={FUENTES.uaespSeparacion} target="_blank" rel="noopener noreferrer">
                UAESP — Asofrain y la UAESP impulsan la correcta separación de residuos en Usaquén
              </a>
              <span> · junio de 2025; separación en la fuente, materiales limpios y secos y fortalecimiento de los recicladores. <ArrowUpRight size={13} aria-hidden="true" /></span>
            </li>
            <li>
              <a href={FUENTES.alcaldiaRecicladores} target="_blank" rel="noopener noreferrer">
                Alcaldía Mayor de Bogotá — Recicladora de oficio invita a separar los residuos de correcta manera
              </a>
              <span> · febrero de 2026; registro de recicladores, clasificación en dos bolsas y puntos autorizados. <ArrowUpRight size={13} aria-hidden="true" /></span>
            </li>
            <li>
              <a href={FUENTES.sdaGlosario} target="_blank" rel="noopener noreferrer">
                Secretaría Distrital de Ambiente — Glosario
              </a>
              <span> · definiciones institucionales de aprovechamiento y disposición final. <ArrowUpRight size={13} aria-hidden="true" /></span>
            </li>
            <li>
              <a href={FUENTES.oabEnergia} target="_blank" rel="noopener noreferrer">
                Observatorio Ambiental de Bogotá — Cómo Bogotá transformará sus residuos en energía
              </a>
              <span> · mayo de 2022; lixiviados, gases, emisiones y efectos de reducir lo enterrado. <ArrowUpRight size={13} aria-hidden="true" /></span>
            </li>
            <li>
              <a href={FUENTES.minAmbiente} target="_blank" rel="noopener noreferrer">
                Ministerio de Ambiente — Informe al Congreso, Sector Ambiente 2022–2023
              </a>
              <span> · marco nacional de gestión de residuos y aprovechamiento. <ArrowUpRight size={13} aria-hidden="true" /></span>
            </li>
          </ul>
        </footer>
      </div>
    </section>
  )
}

export default Consecuencias
