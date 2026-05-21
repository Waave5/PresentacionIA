// Slide03TiposDeSesgos.tsx
import { Slide } from '@revealjs/react'

export function Slide03TiposDeSesgos() {
  return (
    <Slide>
      <section>
        <h2>Tipos de sesgo algorítmico</h2>
        <p>Martínez & Peña (2024) identifican varias categorías:</p>
      </section>
      <section>
        <h2>Categorías principales</h2>
        <ul>
          <li>
            <strong>Sesgo de selección</strong> — Los datos solo representan
            una población específica, excluyendo a otros grupos.
          </li>
          <li>
            <strong>Sesgo de confirmación</strong> — Introducido
            involuntariamente por desarrolladores que refuerzan sus propios
            supuestos.
          </li>
          <li>
            <strong>Sesgo de exclusión</strong> — Variables relevantes son
            omitidas del modelo.
          </li>
          <li>
            <strong>Sesgo de agrupación</strong> — El modelo agrupa personas
            de forma que refuerza estereotipos perjudiciales.
          </li>
        </ul>
      </section>
      <section>
        <h2>Intencional vs. no intencional</h2>
        <p>
          El sesgo puede ser deliberado o producto del descuido. En ambos
          casos, si no se identifica a tiempo, tiene el mismo efecto:
          perpetúa y amplifica las desigualdades existentes.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Martínez & Peña (2024)
        </p>
      </section>
    </Slide>
  )
}