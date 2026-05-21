// Slide07Mitigacion.tsx
import { Slide } from '@revealjs/react'

export function Slide07Mitigacion() {
  return (
    <Slide>
      <section>
        <h2>Estrategias de mitigación</h2>
        <p>Las intervenciones pueden ocurrir en cada etapa del pipeline.</p>
      </section>
      <section>
        <h2>Preprocesamiento de datos</h2>
        <ul>
          <li>Oversampling y undersampling para balancear datasets</li>
          <li>Generación sintética de datos para grupos subrepresentados</li>
          <li>Auditoría de sesgos antes del entrenamiento</li>
        </ul>
      </section>
      <section>
        <h2>Selección y diseño de modelos</h2>
        <ul>
          <li>Algoritmos orientados a <em>fairness</em></li>
          <li>
            Métricas como <em>demographic parity</em>, <em>equal
            opportunity</em> e <em>individual fairness</em>
          </li>
          <li>Adversarial debiasing: entrenar el modelo para resistir patrones discriminatorios</li>
        </ul>
      </section>
      <section>
        <h2>Postprocesamiento</h2>
        <p>
          Ajustar los outputs del modelo para equilibrar tasas de falsos
          positivos y negativos entre grupos demográficos, reduciendo
          decisiones discriminatorias sin reentrenar el sistema completo.
        </p>
      </section>
      <section>
        <h2>Más allá de lo técnico</h2>
        <ul>
          <li>Equipos de desarrollo diversos</li>
          <li>Educación y conciencia ética</li>
          <li>Auditorías regulares y transparencia</li>
          <li>Marcos regulatorios sólidos</li>
        </ul>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Ferreira (2023); Martínez & Peña (2024)
        </p>
      </section>
    </Slide>
  )
}