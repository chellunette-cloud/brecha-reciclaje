import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Droplets,
  Factory,
  Layers,
  MapPin,
  Ruler,
  Truck,
  Wind,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import fotoDonaJuana from '../assets/dona-juana-mochuelo.jpg'
import './DonaJuana.css'

/**
 * Doña Juana — el destino final de los residuos que no se recuperan.
 * Las cifras se toman de fuentes distritales identificadas al pie de la sección.
 */
function DonaJuana() {
  return (
    <section id="dona-juana" className="seccion dona" aria-labelledby="dona-titulo">
      <div className="seccion__contenido">
        {/* A. Introducción visual */}
        <header className="dona__cabecera">
          <div className="dona__cabecera-texto">
            <p className="dona__etiqueta">
              <span aria-hidden="true" /> 03 · El destino final
            </p>
            <h1 id="dona-titulo" className="dona__titulo">
              Doña Juana: el destino de <em>lo que no recuperamos.</em>
            </h1>
            <p className="dona__lede">
              Un relleno sanitario no es un lugar donde la basura «desaparece».
              Es una obra de ingeniería preparada para recibir, compactar y
              tratar los residuos que la ciudad ya no puede aprovechar. En
              Bogotá, ese lugar es Doña Juana: el punto al que llega lo que no
              se separa, no se recupera o no encuentra otra salida.
            </p>
            <p className="dona__entradilla">
              Entender cómo funciona ayuda a comprender por qué la brecha de
              reciclaje tiene un efecto directo sobre su vida útil.
            </p>
          </div>

          <figure className="dona__figura-principal">
            <div className="dona__foto-principal">
              <img
                src={fotoDonaJuana}
                alt="Vista panorámica del relleno sanitario Doña Juana y de la ciudad de Bogotá desde Mochuelo"
                loading="lazy"
                decoding="async"
              />
              <span className="dona__sello" aria-hidden="true">
                Mochuelo · Ciudad Bolívar
              </span>
            </div>
            <figcaption>
              El relleno sanitario visto desde Mochuelo · Fotografía:{' '}
              <a
                href="https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_desde_Mochuelo.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Daltonn123, CC BY-SA 4.0
              </a>
              , 12 de octubre de 2023.
            </figcaption>
          </figure>
        </header>

        {/* B. Ubicación y contexto */}
        <section className="dona__ubicacion" aria-labelledby="dona-ubicacion-titulo">
          <div className="dona__ubicacion-intro">
            <p className="dona__etiqueta">Ubicación y contexto</p>
            <h2 id="dona-ubicacion-titulo" className="dona__titulo-seccion">
              Un sitio en el sur que sostiene a toda la ciudad
            </h2>
            <p>
              La UAESP lo describe como la principal obra de ingeniería de
              Bogotá para la disposición final de los desechos. Está en la
              localidad de Ciudad Bolívar, cerca de Mochuelo Alto y Mochuelo
              Bajo, y recibe los residuos de Bogotá D.C. y de varios municipios
              vecinos. Su función es dar un destino controlado a lo que no puede
              volver a una cadena productiva.
            </p>
            <p className="dona__fuente-corta">
              Fuente:{' '}
              <a
                href="https://www.uaesp.gov.co/especiales/relleno/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Especial UAESP — Relleno Sanitario Doña Juana
              </a>
              .
            </p>
          </div>

          <dl className="dona__datos-lugar">
            <div className="dona__dato-lugar">
              <dt>
                <MapPin size={18} aria-hidden="true" /> Localidad
              </dt>
              <dd>Ciudad Bolívar · Mochuelo Alto y Bajo</dd>
            </div>
            <div className="dona__dato-lugar">
              <dt>
                <Ruler size={18} aria-hidden="true" /> Área total
              </dt>
              <dd>623 hectáreas</dd>
            </div>
            <div className="dona__dato-lugar">
              <dt>
                <CalendarDays size={18} aria-hidden="true" /> Inicio de operaciones
              </dt>
              <dd>1 de noviembre de 1988</dd>
            </div>
            <div className="dona__dato-lugar">
              <dt>
                <Truck size={18} aria-hidden="true" /> Residuos que recibe
              </dt>
              <dd>
                Bogotá D.C. y los municipios de Cáqueza, Choachí, Chipaque,
                Fosca, Gutiérrez, Ubaque y Une
              </dd>
            </div>
          </dl>

          <figure className="dona__figura-detalle">
            <img
              src={fotoDonaJuana}
              alt="Detalle del paisaje de Mochuelo junto al relleno sanitario Doña Juana"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Otro encuadre de la misma fotografía documental. Crédito:
              Daltonn123, CC BY-SA 4.0 (Wikimedia Commons).
            </figcaption>
          </figure>
        </section>

        {/* C. Qué ocurre en el relleno */}
        <section className="dona__anatomia" aria-labelledby="dona-anatomia-titulo">
          <div className="dona__anatomia-texto">
            <p className="dona__etiqueta">No es un botadero</p>
            <h2 id="dona-anatomia-titulo" className="dona__titulo-seccion">
              Lo que ocurre después de enterrar
            </h2>
            <p>
              Según la UAESP, Doña Juana se diferencia de un botadero porque
              está diseñado para tratar cada residuo que llega y también lo que
              se produce después de la disposición: adecuación de suelos,
              filtros, canales de conducción, compactación, coberturas con cal y
              arcilla, y chimeneas subterráneas para aprovechar los gases como
              energía eléctrica.
            </p>
            <ul className="dona__sistemas">
              <li>
                <span className="dona__icono dona__icono--lixiviados">
                  <Droplets size={20} aria-hidden="true" />
                </span>
                <span>
                  <strong>Lixiviados.</strong> Los líquidos que producen los
                  residuos se conducen y se tratan en una planta dedicada.
                </span>
              </li>
              <li>
                <span className="dona__icono dona__icono--gas">
                  <Wind size={20} aria-hidden="true" />
                </span>
                <span>
                  <strong>Biogás.</strong> El gas generado en la masa de
                  residuos se captura y se valoriza energéticamente.
                </span>
              </li>
              <li>
                <span className="dona__icono dona__icono--celda">
                  <Layers size={20} aria-hidden="true" />
                </span>
                <span>
                  <strong>Celdas y coberturas.</strong> El material se compacta
                  y se cubre con cal y arcilla para controlar el sitio.
                </span>
              </li>
            </ul>
          </div>

          <figure className="dona__diagrama">
            <svg
              className="dona__diagrama-svg"
              viewBox="0 0 560 320"
              role="img"
              aria-labelledby="dona-diagrama-titulo dona-diagrama-desc"
            >
              <title id="dona-diagrama-titulo">Esquema simplificado del relleno sanitario</title>
              <desc id="dona-diagrama-desc">
                Corte ilustrativo con cobertura de cal y arcilla, residuos compactados,
                filtros y canales para lixiviados, y chimeneas subterráneas que captan biogás.
              </desc>

              <rect className="dona__svg-cielo" x="0" y="0" width="560" height="320" rx="18" />
              <path
                className="dona__svg-tierra"
                d="M0 132 C110 118 190 146 292 130 C390 114 470 142 560 126 L560 320 L0 320 Z"
              />
              <path
                className="dona__svg-cobertura"
                d="M0 132 C110 118 190 146 292 130 C390 114 470 142 560 126 L560 150 C470 166 390 138 292 154 C190 170 110 142 0 156 Z"
              />
              <path
                className="dona__svg-residuos"
                d="M0 156 C110 142 190 170 292 154 C390 138 470 166 560 150 L560 286 L0 286 Z"
              />
              <path
                className="dona__svg-base"
                d="M0 286 L560 286 L560 302 L0 302 Z"
              />

              <g className="dona__svg-lineas">
                <path d="M18 226 C120 210 220 238 318 220 C410 204 480 228 542 216" />
                <path d="M30 262 C140 248 230 270 330 254 C420 240 490 262 540 252" />
              </g>

              <g className="dona__svg-chimenea">
                <rect x="176" y="92" width="15" height="150" rx="7" />
                <circle cx="183.5" cy="84" r="13" />
                <path d="M183 68 C172 54 194 48 183 32" />
              </g>
              <g className="dona__svg-chimenea">
                <rect x="408" y="104" width="15" height="140" rx="7" />
                <circle cx="415.5" cy="96" r="13" />
                <path d="M415 80 C404 66 426 60 415 44" />
              </g>

              <g className="dona__svg-filtro">
                <path d="M60 292 L60 262 M44 276 L76 276" />
                <path d="M496 292 L496 266 M480 279 L512 279" />
              </g>

              <g className="dona__svg-etiquetas">
                <path d="M196 116 L252 92 L338 92" />
                <text x="346" y="96">Chimeneas de biogás</text>
                <path d="M92 150 L92 74 L214 74" />
                <text x="222" y="78">Coberturas con cal y arcilla</text>
                <path d="M300 206 L300 246 L356 246" />
                <text x="364" y="250">Residuos compactados</text>
                <path d="M64 276 L64 220 L150 220" />
                <text x="158" y="224">Filtros y canales de lixiviados</text>
              </g>
            </svg>
            <figcaption>
              Esquema editorial basado en la descripción técnica publicada por
              la UAESP. No está a escala.
            </figcaption>
          </figure>
        </section>

        {/* D. La brecha se traduce en disposición final */}
        <section className="dona__brecha" aria-labelledby="dona-brecha-titulo">
          <div className="dona__brecha-cabecera">
            <p className="dona__etiqueta">Importancia en la problemática</p>
            <h2 id="dona-brecha-titulo" className="dona__titulo-seccion">
              Cada tonelada que no se recupera <em>sigue su camino al relleno.</em>
            </h2>
          </div>

          <div className="dona__brecha-cuerpo">
            <div className="dona__brecha-texto">
              <p>
                La recuperación de materiales y la disposición final compiten
                por el mismo residuo. Cuando papel, plástico, vidrio o metal se
                mezclan con lo ordinario, o cuando no existe una ruta que los
                reciba, dejan de ser aprovechables y se suman al flujo que debe
                enterrarse. Por eso la brecha de reciclaje no es solo una
                diferencia de porcentajes: se mide también en toneladas que
                llegan a Doña Juana.
              </p>
              <p>
                En el primer trimestre de 2026 ingresaron al relleno{' '}
                <strong>608.100 toneladas</strong> de residuos, en promedio{' '}
                <strong>6.769 toneladas diarias</strong>, un 5 % más que en el
                mismo periodo de 2025.
              </p>
              <p className="dona__fuente-corta">
                Fuente:{' '}
                <a
                  href="https://www.uaesp.gov.co/noticias/aumenta-la-produccion-residuos-solidos-bogota"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  UAESP, abril de 2026
                </a>
                .
              </p>
            </div>

            <figure
              className="dona__barras"
              aria-label="Durante 2026, de un promedio de 6.769 toneladas diarias, 5.680 corresponden al servicio ordinario y 1.089 a puntos críticos y arrojo clandestino"
            >
              <figcaption className="dona__barras-titulo">
                Ingreso diario promedio · 2026
              </figcaption>

              <div className="dona__barra dona__barra--ordinario" aria-hidden="true">
                <span className="dona__barra-etiqueta">Servicio ordinario</span>
                <span className="dona__barra-linea" />
                <span className="dona__barra-valor">5.680 t</span>
              </div>
              <div className="dona__barra dona__barra--criticos" aria-hidden="true">
                <span className="dona__barra-etiqueta">Puntos críticos</span>
                <span className="dona__barra-linea" />
                <span className="dona__barra-valor">1.089 t</span>
              </div>

              <p className="dona__barras-nota">
                5.680 t del servicio ordinario + 1.089 t de puntos críticos y
                arrojo clandestino = 6.769 t/día reportadas por la UAESP.
              </p>
            </figure>
          </div>

          <blockquote className="dona__cita">
            <p>
              Recuperar material antes del contenedor es la forma más directa
              de quitar presión a la celda de relleno.
            </p>
            <cite>— RE·CICLA, observatorio ciudadano</cite>
          </blockquote>
        </section>

        {/* Indicadores verificados */}
        <section className="dona__indicadores" aria-labelledby="dona-indicadores-titulo">
          <div className="dona__indicadores-cabecera">
            <p className="dona__etiqueta">Datos verificables</p>
            <h2 id="dona-indicadores-titulo" className="dona__titulo-seccion">
              Cuatro números para dimensionar el destino final
            </h2>
            <p>
              Todas las cifras proceden de información pública de la UAESP. Se
              presentan con su periodo para evitar leerlas como valores
              permanentes.
            </p>
          </div>

          <div className="dona__indicadores-grid">
            <article className="dona__indicador dona__indicador--destacado">
              <span className="dona__indicador-valor">6.769</span>
              <span className="dona__indicador-unidad">toneladas / día</span>
              <h3>Ingreso diario al relleno</h3>
              <p>Promedio del primer trimestre de 2026.</p>
              <span className="dona__indicador-fuente">UAESP · abril de 2026</span>
            </article>

            <article className="dona__indicador">
              <span className="dona__indicador-valor">608.100</span>
              <span className="dona__indicador-unidad">toneladas</span>
              <h3>Ingreso total en el trimestre</h3>
              <p>Servicio ordinario y atención de puntos críticos, I trim. 2026.</p>
              <span className="dona__indicador-fuente">UAESP · abril de 2026</span>
            </article>

            <article className="dona__indicador">
              <span className="dona__indicador-valor">235.500</span>
              <span className="dona__indicador-unidad">toneladas evitadas</span>
              <h3>Desviadas de disposición final</h3>
              <p>Acumulado desde enero de 2024 gracias a la planta de tratamiento y valorización del relleno.</p>
              <span className="dona__indicador-fuente">UAESP · abril de 2026</span>
            </article>

            <article className="dona__indicador">
              <span className="dona__indicador-valor">351.666</span>
              <span className="dona__indicador-unidad">toneladas</span>
              <h3>Desde puntos críticos</h3>
              <p>Recolectadas en 2025 en distintas localidades de Bogotá.</p>
              <span className="dona__indicador-fuente">UAESP · abril de 2026</span>
            </article>
          </div>

          <p className="dona__indicadores-nota">
            <Factory size={17} aria-hidden="true" /> La UAESP también reporta
            valorización energética del biogás generado en el relleno y un plan
            distrital orientado a reducir la disposición en celda mediante el
            PGIRS.
          </p>
        </section>

        {/* E. Cierre y transición */}
        <aside className="dona__transicion" aria-labelledby="dona-transicion-titulo">
          <div>
            <p className="dona__etiqueta dona__etiqueta--clara">Lo que sigue</p>
            <h2 id="dona-transicion-titulo">
              Enterrar no es el final <em>de la historia.</em>
            </h2>
            <p>
              Cada tonelada dispuesta deja huellas en el ambiente y en las
              comunidades cercanas. La siguiente sección sigue ese rastro para
              entender las consecuencias de la brecha.
            </p>
          </div>
          <Link className="dona__enlace-siguiente" to="/consecuencias">
            Ver consecuencias <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </aside>

        <footer className="dona__fuentes">
          <p className="dona__etiqueta">Fuentes consultadas</p>
          <ul>
            <li>
              <a
                href="https://www.uaesp.gov.co/especiales/relleno/"
                target="_blank"
                rel="noopener noreferrer"
              >
                UAESP — Especial Relleno Sanitario Doña Juana
              </a>
              <span> · ubicación, área, inicio de operaciones y descripción técnica.</span>
            </li>
            <li>
              <a
                href="https://www.uaesp.gov.co/noticias/aumenta-la-produccion-residuos-solidos-bogota"
                target="_blank"
                rel="noopener noreferrer"
              >
                UAESP — Aumenta la producción de residuos sólidos en Bogotá
              </a>
              <span> · abril de 2026; todas las cifras de tonelaje.</span>
            </li>
            <li>
              <a
                href="https://bogota.gov.co/mi-ciudad/planeacion/informacion-sobre-el-relleno-dona-juana"
                target="_blank"
                rel="noopener noreferrer"
              >
                Secretaría Distrital de Planeación — Información sobre el relleno Doña Juana
              </a>
              <span> · mayo de 2021; enfoque de separación, aprovechamiento y valorización.</span>
            </li>
            <li>
              <a
                href="https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_desde_Mochuelo.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Wikimedia Commons — Panorámica desde Mochuelo
              </a>
              <span> · Daltonn123, CC BY-SA 4.0. <ArrowUpRight size={13} aria-hidden="true" /></span>
            </li>
          </ul>
        </footer>
      </div>
    </section>
  )
}

export default DonaJuana
