import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import fotoDonaJuana from '../assets/dona-juana-mochuelo.jpg'
import SeccionesInicio from './SeccionesInicio.jsx'
import './Hero.css'

function Hero() {
  return (
    <>
      <section id="inicio" className="seccion hero" aria-labelledby="hero-titulo">
      <div className="seccion__contenido hero__grid">
        <div className="hero__texto">
          <p className="hero__eyebrow">
            <span aria-hidden="true" /> Observatorio ciudadano · Bogotá D.C.
          </p>

          <p className="hero__identidad">RE·CICLA</p>
          <h1 id="hero-titulo" className="hero__titulo">
            La ciudad que entierra <em>lo que podría volver.</em>
          </h1>
          <p className="hero__frase">Entender nuestros residuos. Transformar nuestra ciudad.</p>

          <p className="hero__intro">
            Cada día, Bogotá genera residuos que podrían convertirse en materia
            prima, abono o energía. Sin embargo, una parte importante sigue
            llegando al relleno sanitario Doña Juana. A esa distancia entre lo
            que podemos aprovechar y lo que realmente recuperamos le decimos
            <strong> brecha de reciclaje</strong>.
          </p>

          <div className="hero__acciones">
            <Link className="hero__boton" to="/brecha-reciclaje">
              Explorar la problemática <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="hero__enlace-simple" to="/evidencia">
              Ver los datos <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <dl className="hero__cifras">
            <div>
              <dt>Residuos gestionados en 2025</dt>
              <dd>2,42 <span>millones de t</span></dd>
            </div>
            <div>
              <dt>Ingreso diario a Doña Juana · I trim. 2026</dt>
              <dd>6.769 <span>t/día</span></dd>
            </div>
          </dl>
          <p className="hero__nota-datos">
            Fuente: UAESP, abril de 2026. Consultada en noviembre de 2026.
          </p>
        </div>

        <figure className="hero__figura">
          <div className="hero__foto-marco">
            <img
              src={fotoDonaJuana}
              alt="Vista panorámica del relleno sanitario Doña Juana y de la ciudad de Bogotá desde Mochuelo"
              loading="eager"
              decoding="async"
            />
          </div>
          <span className="hero__sello" aria-hidden="true">01 / 10</span>
          <figcaption>
            <span className="hero__figcaption-titulo">El destino de lo que no se separa</span>
            Mochuelo, Bogotá · Fotografía: Daltonn123, CC BY-SA 4.0 (Wikimedia Commons).
          </figcaption>
        </figure>
      </div>
      </section>

      {/* La portada continúa con las tres secciones añadidas, sin tocar el Hero. */}
      <SeccionesInicio />
    </>
  )
}

export default Hero
