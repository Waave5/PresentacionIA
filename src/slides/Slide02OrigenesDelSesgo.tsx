// Slide02OrigenesDelSesgo.tsx
import { Slide } from '@revealjs/react'

export function Slide02OrigenesDelSesgo() {
  return (
    <Slide>
      <section>
        <h2>¿De dónde viene el sesgo?</h2>
        <p>Los sesgos pueden aparecer en distintas etapas del pipeline de machine learning.</p>
      </section>
      <section>
        <h2>Tres fuentes principales</h2>
        <ol>
          <li>
            <strong>Los datos</strong> — Recolectados en una sociedad desigual,
            ya contienen prejuicios históricos. Si son el insumo, el modelo
            aprende esas desigualdades.
          </li>
          <li>
            <strong>El etiquetado</strong> — El error humano y los propios
            prejuicios de quienes etiquetan introducen sesgos en los conjuntos
            de entrenamiento.
          </li>
          <li>
            <strong>Los desarrolladores</strong> — Las decisiones de diseño,
            las métricas de evaluación y los supuestos del equipo pueden
            favorecer ciertos grupos sociales sin intención.
          </li>
        </ol>
      </section>
      <section>
        <h2>La "falsa objetividad"</h2>
        <p>
          Existe una percepción generalizada de que los algoritmos son neutrales.
          Sin embargo, los criterios de evaluación y los datos de entrenamiento
          incorporan visiones del mundo que benefician o perjudican a grupos
          específicos.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Chen (2023); Ferrante (2021)
        </p>
      </section>
    </Slide>
  )
}