// Slide06ImplicacionesEticas.tsx
import { Slide } from '@revealjs/react'

export function Slide06ImplicacionesEticas() {
  return (
    <Slide>
      <section>
        <h2>Implicaciones éticas y sociales</h2>
      </section>
      <section>
        <h2>Automatización de la desigualdad</h2>
        <p>
          Cuando un algoritmo toma decisiones sin revisión humana, las
          desigualdades históricas se automatizan y escalan. Lo que antes era
          un prejuicio individual se convierte en política sistémica.
        </p>
      </section>
      <section>
        <h2>¿Queremos perpetuar el presente?</h2>
        <p>
          Ferrante (2021) plantea una pregunta clave: si los datos reflejan
          una sociedad desigual, entrenar un modelo con esos datos implica
          decidir que esa desigualdad debe continuar. La equidad algorítmica
          no es solo técnica; es una decisión política y ética.
        </p>
      </section>
      <section>
        <h2>El factor humano es irreemplazable</h2>
        <p>
          Las soluciones técnicas son insuficientes si no se aborda la raíz
          humana del problema. Los desarrolladores deben reconocer y gestionar
          sus propios prejuicios antes de diseñar y entrenar un sistema de IA.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Ferrante (2021); Martínez & Peña (2024)
        </p>
      </section>
    </Slide>
  )
}