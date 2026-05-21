// Slide08SensitiveLoss.tsx
import { Slide } from '@revealjs/react'

export function Slide08SensitiveLoss() {
  return (
    <Slide>
      <section>
        <h2>Solución técnica: Sensitive Loss</h2>
        <p>Una propuesta de mitigación en reconocimiento facial</p>
      </section>
      <section>
        <h2>El problema que aborda</h2>
        <p>
          Modelos populares de reconocimiento facial (VGG-Face, ResNet-50,
          ArcFace) son entrenados con datasets que sobrerrepresentan ciertos
          grupos étnicos y de género, produciendo diferencias notables de
          desempeño entre grupos demográficos.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Serna et al. (2022)
        </p>
      </section>
      <section>
        <h2>¿Cómo funciona?</h2>
        <p>
          Sensitive Loss modifica la lógica del <em>triplet loss</em> para
          incorporar información demográfica durante el aprendizaje. El
          método prioriza las tripletas de los grupos donde el modelo rinde
          peor, reduciendo la brecha de desempeño entre grupos.
        </p>
      </section>
      <section>
        <h2>Resultados</h2>
        <ul>
          <li>Reduce las brechas de desempeño entre grupos étnicos y de género</li>
          <li>En muchos casos, mejora también la precisión promedio general</li>
          <li>
            Puede aplicarse sobre modelos ya entrenados, sin necesidad de
            reentrenar desde cero
          </li>
        </ul>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Evaluado sobre DiveFace, RFW y BUPT-Balancedface
        </p>
      </section>
    </Slide>
  )
}