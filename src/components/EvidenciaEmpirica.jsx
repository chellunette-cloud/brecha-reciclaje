import { ExternalLink, Home, IdCard, Info, Users } from 'lucide-react'
import './EvidenciaEmpirica.css'

function EvidenciaEmpirica() {
  return (
    <section
      id="evidencia"
      className="seccion evidencia"
      aria-labelledby="evidencia-titulo"
    >
      <div className="seccion__contenido">
        <header className="evidencia__cabecera">
          <p className="evidencia__etiqueta">03 · Evidencia empírica</p>
          <h2 id="evidencia-titulo" className="evidencia__titulo">
            <span className="evidencia__titulo-linea">Los números</span>{' '}
            <span className="evidencia__titulo-linea">detrás de</span>{' '}
            <span className="evidencia__titulo-enfasis">la brecha.</span>
          </h2>
          <p className="evidencia__lede">
            Las cifras oficiales permiten dimensionar el problema, pero no todas
            miden lo mismo: unas describen toneladas gestionadas, otras expresan&nbsp;
            <em>potenciales</em> de aprovechamiento y otras son autoinformes de
            hace varios años. Aquí cada dato conserva su fecha y su
            alcance.
          </p>
        </header>

        <div className="evidencia__tendencia">
          <div className="evidencia__tendencia-cabecera">
            <div>
              <p className="evidencia__etiqueta">Volumen gestionado</p>
              <h3>Más residuos, año tras año</h3>
            </div>
            <p className="evidencia__tendencia-delta">+ superior al 5 %</p>
          </div>

          <div className="evidencia__barras">
            <div className="evidencia__barra-fila">
              <span className="evidencia__barra-anio">2024</span>
              <div className="evidencia__barra-pista">
                <div
                  className="evidencia__barra evidencia__barra--2024"
                  style={{ width: '94.6%' }}
                >
                  <span>2,29 M t</span>
                </div>
              </div>
            </div>
            <div className="evidencia__barra-fila">
              <span className="evidencia__barra-anio">2025</span>
              <div className="evidencia__barra-pista">
                <div
                  className="evidencia__barra evidencia__barra--2025"
                  style={{ width: '100%' }}
                >
                  <span>2,42 M t</span>
                </div>
              </div>
            </div>
          </div>
          <p className="evidencia__nota">
            Millones de toneladas de residuos sólidos gestionados por el
            Distrito, incluido el servicio ordinario y la atención de puntos
            críticos. Longitud de barras proporcional al valor máximo. Fuente:
            UAESP, abril de 2026.
          </p>
        </div>

        <div className="evidencia__diario">
          <div className="evidencia__diario-texto">
            <p className="evidencia__etiqueta">Primer trimestre de 2026</p>
            <h3>
              <span className="evidencia__diario-numero">6.769</span>{' '}
              <span className="evidencia__diario-unidad">toneladas al día</span>
            </h3>
            <p>
              En 90 días ingresaron al relleno sanitario{' '}
              <strong>608.100 toneladas</strong> entre servicio ordinario y
              atención de puntos críticos y clandestinos. El promedio diario se
              compone así:
            </p>
          </div>
          <div className="evidencia__apilada" aria-label="Composición del ingreso diario en 2026: 5.680 toneladas del servicio ordinario y 1.089 toneladas de puntos críticos">
            <div className="evidencia__apilada-ordinario" style={{ width: '84%' }} aria-hidden="true" />
            <div className="evidencia__apilada-critico" style={{ width: '16%' }} aria-hidden="true" />
          </div>
          <ul className="evidencia__leyenda">
            <li><i aria-hidden="true" /> <strong>5.680 t · ordinario</strong> <span>(84 % del total)</span></li>
            <li><i aria-hidden="true" /> <strong>1.089 t · puntos críticos</strong> <span>(16 % del total)</span></li>
          </ul>
          <p className="evidencia__nota">
            Porcentajes de la barra redondeados a partir de las cifras de la
            UAESP (abril de 2026): 5.680 + 1.089 = 6.769 t/día.
          </p>
        </div>

        <div className="evidencia__indicadores">
          <article>
            <span>351.666 t</span>
            <p>Recolectadas en puntos críticos y arrojo clandestino durante 2025.</p>
            <small>UAESP · abril 2026</small>
          </article>
          <article>
            <span>235.500 t</span>
            <p>Evitadas en disposición final desde enero de 2024 mediante tratamiento y valorización.</p>
            <small>UAESP · abril 2026</small>
          </article>
          <article>
            <span>7.350 → 10.400 t</span>
            <p>Promedio mensual evitado en 2024 frente a 2026.</p>
            <small>UAESP · abril 2026</small>
          </article>
        </div>

        <div className="evidencia__potencial">
          <div className="evidencia__potencial-real">
            <p className="evidencia__etiqueta">Lo que se reportó</p>
            <p className="evidencia__cifra-grande">≈ 1.200 t/día · 16 %</p>
            <p>
              Material aprovechado según una pieza divulgativa de la Alcaldía
              con cifras de 2016–2018. No es comparable directamente con la
              serie 2024–2026.
            </p>
          </div>
          <div className="evidencia__potencial-estimado">
            <p className="evidencia__etiqueta">Lo que podría aprovecharse</p>
            <p className="evidencia__cifra-grande">Hasta 70 %</p>
            <p>
              Estimación divulgada por el Portal Bogotá con información de la
              UAESP (junio de 2026) si la separación desde los hogares fuera
              correcta. Es un potencial, no una tasa observada.
            </p>
          </div>
          <p className="evidencia__potencial-separador" aria-hidden="true">vs.</p>
        </div>

        <aside className="evidencia__pendiente" aria-labelledby="evidencia-pendiente-titulo">
          <Info size={22} aria-hidden="true" />
          <div>
            <h3 id="evidencia-pendiente-titulo">Dato pendiente de verificación</h3>
            <p>
              El rango preliminar de <strong>1.200 a 1.530 toneladas diarias</strong>{' '}
              de material recuperado no se publica en las fuentes oficiales
              revisadas con unidad, periodo y metodología conjuntos. Por eso no
              se presenta como cifra confirmada: haría falta localizar el
              informe original o la serie oficial de la UAESP que lo sustente.
            </p>
          </div>
        </aside>

        <div className="evidencia__sociales">
          <div className="evidencia__social evidencia__social--registro">
            <span className="evidencia__social-icono">
              <Users size={20} aria-hidden="true" />
            </span>
            <p className="evidencia__etiqueta">Recicladores de oficio</p>
            <p className="evidencia__cifra-grande">26.519</p>
            <p>Personas inscritas en el RURO en mayo de 2025.</p>
          </div>
          <div className="evidencia__social evidencia__social--mujeres">
            <span className="evidencia__social-icono">
              <IdCard size={20} aria-hidden="true" />
            </span>
            <p className="evidencia__etiqueta">Mujeres en el registro</p>
            <p className="evidencia__cifra-grande">+10.600</p>
            <p>El 54 % de las organizaciones eran lideradas por mujeres.</p>
          </div>
          <div className="evidencia__social evidencia__social--habitos">
            <span className="evidencia__social-icono">
              <Home size={20} aria-hidden="true" />
            </span>
            <p className="evidencia__etiqueta">Hábitos declarados</p>
            <p className="evidencia__cifra-grande">62 %</p>
            <p>
              Hogares que reportaban clasificar residuos en la Encuesta de
              Calidad de Vida del DANE de 2018. Es un auto informe, no una
              medición de toneladas recuperadas.
            </p>
          </div>
        </div>

        <footer className="evidencia__fuentes">
          <p className="evidencia__etiqueta">Fuentes consultadas · noviembre de 2026</p>
          <ul>
            <li>
              <a href="https://www.uaesp.gov.co/noticias/aumenta-la-produccion-residuos-solidos-bogota" target="_blank" rel="noopener noreferrer">
                UAESP — Aumenta la producción de residuos sólidos en Bogotá <ExternalLink size={13} aria-hidden="true" />
              </a>
              <span>Abril de 2026 · báscula del relleno sanitario Doña Juana.</span>
            </li>
            <li>
              <a href="https://www.uaesp.gov.co/noticias/dia-mundial-del-reciclaje-bogota-se-transforma-gracias-quienes-separan-reciclan-y-cuidan" target="_blank" rel="noopener noreferrer">
                UAESP — Día Mundial del Reciclaje <ExternalLink size={13} aria-hidden="true" />
              </a>
              <span>Mayo de 2025 · RURO y rutas selectivas.</span>
            </li>
            <li>
              <a href="https://bogota.gov.co/mi-ciudad/habitat/bogota-avanza-en-el-reciclaje-de-miles-de-toneladas-de-residuos" target="_blank" rel="noopener noreferrer">
                Portal Bogotá — Miles de toneladas ya no llegan a Doña Juana <ExternalLink size={13} aria-hidden="true" />
              </a>
              <span>Junio de 2026 · contenido curado a partir de información de la UAESP.</span>
            </li>
            <li>
              <a href="https://bogota.gov.co/yo-participo/blogs/basura-en-bogota-una-responsabilidad-de-todos-los-ciudadanos" target="_blank" rel="noopener noreferrer">
                Alcaldía de Bogotá — Reciclaje, el primer paso responsable <ExternalLink size={13} aria-hidden="true" />
              </a>
              <span>Contenido divulgativo con cifras de 2016–2018; el sitio muestra fecha de actualización de 2026.</span>
            </li>
          </ul>
        </footer>
      </div>
    </section>
  )
}

export default EvidenciaEmpirica
