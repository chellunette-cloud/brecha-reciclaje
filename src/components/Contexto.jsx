import { Recycle, Trash2, Truck, Waves } from 'lucide-react'
import fotoBotes from '../assets/botes-el-tunal.jpg'
import './Contexto.css'

function Contexto() {
  return (
    <section id="contexto" className="seccion contexto" aria-labelledby="contexto-titulo">
      <div className="seccion__contenido">
        <header className="contexto__cabecera">
          <p className="contexto__etiqueta">01 · El contexto</p>
          <h2 id="contexto-titulo" className="contexto__titulo">
            Bogotá y sus residuos: <em>tres momentos, una sola cadena.</em>
          </h2>
          <p className="contexto__lede">
            Hablar de reciclaje no es hablar solo de basura. Es hablar de lo que
            producimos, de lo que logramos recuperar y de lo que termina en
            disposición final. Separar esos tres momentos permite entender dónde
            se abre la brecha.
          </p>
        </header>

        <div className="contexto__momentos">
          <article className="contexto__momento contexto__momento--generar">
            <span className="contexto__icono"><Waves size={22} aria-hidden="true" /></span>
            <p className="contexto__numero">01 / Generar</p>
            <h3>Una ciudad que produce más cada año</h3>
            <p>
              El Distrito gestionó <strong>2,29 millones de toneladas</strong> de
              residuos sólidos en 2024 y <strong>2,42 millones</strong> en 2025,
              un incremento superior al 5 %. En el primer trimestre de 2026
              ingresaron al relleno <strong>608.100 toneladas</strong>, en
              promedio 6.769 toneladas diarias.
            </p>
            <p className="contexto__fuente-corta">UAESP, abril de 2026.</p>
          </article>

          <article className="contexto__momento contexto__momento--aprovechar">
            <span className="contexto__icono"><Recycle size={22} aria-hidden="true" /></span>
            <p className="contexto__numero">02 / Aprovechar</p>
            <h3>Recuperar antes de enterrar</h3>
            <p>
              La planta de tratamiento del relleno ha permitido evitar cerca de{' '}
              <strong>235.500 toneladas</strong> de disposición final desde
              enero de 2024. El promedio mensual evitado pasó de 7.350 toneladas
              en 2024 a 10.400 en 2026.
            </p>
            <p className="contexto__fuente-corta">
              UAESP, abril de 2026. Cifra correspondiente a la estrategia de
              tratamiento y valorización del relleno.
            </p>
          </article>

          <article className="contexto__momento contexto__momento--disponer">
            <span className="contexto__icono"><Truck size={22} aria-hidden="true" /></span>
            <p className="contexto__numero">03 / Disponer</p>
            <h3>Lo que no se recupera sigue el camino al relleno</h3>
            <p>
              Durante 2026 se disponen diariamente cerca de{' '}
              <strong>5.680 toneladas</strong> del servicio ordinario y unas{' '}
              <strong>1.089 toneladas</strong> de puntos críticos y arrojo
              clandestino. Solo en 2025 se recolectaron 351.666 toneladas desde
              esos puntos.
            </p>
            <p className="contexto__fuente-corta">UAESP, abril de 2026.</p>
          </article>
        </div>

        <div className="contexto__retrato">
          <figure className="contexto__figura">
            <img
              src={fotoBotes}
              alt="Contenedores de residuos en el parque El Tunal, Bogotá"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Contenedores en el parque El Tunal · Fotografía: EEIM, CC BY-SA
              3.0 (Wikimedia Commons).
            </figcaption>
          </figure>

          <div className="contexto__recicladores">
            <p className="contexto__etiqueta">Quienes sostienen la cadena</p>
            <h3>Los recicladores de oficio</h3>
            <p>
              Antes de que el material llegue a una planta, alguien lo separa,
              lo clasifica y lo saca del flujo de disposición. En mayo de 2025
              la UAESP reportaba <strong>26.519 personas inscritas</strong> en
              el Registro Único de Recicladores de Oficio (RURO); más de
              10.600 eran mujeres y el 54 % de las organizaciones estaban
              lideradas por ellas.
            </p>
            <div className="contexto__cifras">
              <div className="contexto__cifra">
                <span className="contexto__cifra-valor">26.519</span>
                <span className="contexto__cifra-texto">
                  Recicladores registrados. Personas vinculadas al RURO.
                </span>
              </div>
              <div className="contexto__cifra">
                <span className="contexto__cifra-valor">10.600+</span>
                <span className="contexto__cifra-texto">
                  Mujeres recicladoras registradas en Bogotá.
                </span>
              </div>
            </div>
            <p>
              El Distrito también ha probado rutas selectivas no exclusivas con
              58 organizaciones y una cobertura prevista de 250.000 usuarios,
              una señal de que separar en casa y reconocer este trabajo son
              partes del mismo problema.
            </p>
            <p className="contexto__fuente-corta">UAESP, mayo de 2025.</p>
          </div>
        </div>

        <aside className="contexto__practica" aria-label="Separación en la fuente">
          <div>
            <p className="contexto__etiqueta">En casa</p>
            <h3>La separación en la fuente es el primer eslabón</h3>
            <p>
              La Alcaldía ha divulgado una guía sencilla: en bolsa blanca,
              material aprovechable limpio y seco —papel, cartón, plástico,
              vidrio, metal, tetra pack—; en bolsa negra, residuos ordinarios
              como restos de comida, pañales o papel higiénico.
            </p>
            <div className="contexto__bolsas">
              <div className="contexto__bolsa contexto__bolsa--blanca">
                <span className="contexto__bolsa-icono" aria-hidden="true">
                  <Recycle size={20} />
                </span>
                <p className="contexto__bolsa-titulo">Bolsa blanca</p>
                <p className="contexto__bolsa-texto">
                  Materiales aprovechables limpios y secos: papel, cartón,
                  plástico, vidrio, metales y Tetra Pak.
                </p>
              </div>
              <div className="contexto__bolsa contexto__bolsa--negra">
                <span className="contexto__bolsa-icono" aria-hidden="true">
                  <Trash2 size={20} />
                </span>
                <p className="contexto__bolsa-titulo">Bolsa negra</p>
                <p className="contexto__bolsa-texto">
                  Residuos no aprovechables: restos de comida, pañales y papel
                  higiénico.
                </p>
              </div>
            </div>
          </div>
          <p className="contexto__practica-nota">
            Guía publicada por la Alcaldía de Bogotá en una pieza divulgativa
            ciudadana (contenido original de 2019). Consultada en noviembre de
            2026.
          </p>
        </aside>

        <footer className="contexto__fuentes">
          <p className="contexto__etiqueta">Fuentes consultadas</p>
          <ul>
            <li>
              <a href="https://www.uaesp.gov.co/noticias/aumenta-la-produccion-residuos-solidos-bogota" target="_blank" rel="noopener noreferrer">UAESP — Aumenta la producción de residuos sólidos en Bogotá</a> (abril de 2026).
            </li>
            <li>
              <a href="https://www.uaesp.gov.co/noticias/dia-mundial-del-reciclaje-bogota-se-transforma-gracias-quienes-separan-reciclan-y-cuidan" target="_blank" rel="noopener noreferrer">UAESP — Día Mundial del Reciclaje</a> (mayo de 2025).
            </li>
            <li>
              <a href="https://bogota.gov.co/yo-participo/blogs/basura-en-bogota-una-responsabilidad-de-todos-los-ciudadanos" target="_blank" rel="noopener noreferrer">Alcaldía de Bogotá — Reciclaje, el primer paso responsable</a> (contenido de 2019).
            </li>
          </ul>
        </footer>
      </div>
    </section>
  )
}

export default Contexto
