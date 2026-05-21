// Slide04CasosContratacionFacial.tsx
import { Slide } from '@revealjs/react'

export function Slide04CasosContratacionFacial() {
  return (
    <Slide>
      <section>
        <h2>Casos reales (I)</h2>
        <p>Contratación laboral y reconocimiento facial</p>
      </section>
      <section>
        <h2>Amazon: sesgo de género en reclutamiento</h2>
        <p>
          Amazon desarrolló un sistema de ML para evaluar hojas de vida
          automáticamente. Como la mayoría de los datos históricos correspondía
          a hombres, el algoritmo aprendió a penalizar características
          asociadas a mujeres, como mencionar universidades femeninas o el
          uso de ciertas palabras.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Chen (2023)
        </p>
      </section>
      <section>
        <h2>Tay (Microsoft): sesgo racial aprendido</h2>
        <p>
          El chatbot Tay aprendió lenguaje discriminatorio, racista y machista
          a partir de interacciones en redes sociales, comenzando a emitir
          mensajes ofensivos. Un ejemplo de cómo el entorno social contamina
          el aprendizaje del modelo.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Chen (2023)
        </p>
      </section>
      <section>
        <h2>Reconocimiento facial: la "máscara blanca"</h2>
        <p>
          Joy Buolamwini demostró que los sistemas de reconocimiento facial
          fallan sistemáticamente al identificar rostros de personas negras,
          funcionando correctamente solo cuando se utilizan máscaras blancas.
          Un sesgo directo producido por datos de entrenamiento no
          representativos.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Ferrante (2021); Serna et al. (2022)
        </p>
      </section>
    </Slide>
  )
}