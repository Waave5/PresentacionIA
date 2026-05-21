// Slide05CasosJudicialMedico.tsx
import { Slide } from '@revealjs/react'

export function Slide05CasosJudicialMedico() {
  return (
    <Slide>
      <section>
        <h2>Casos reales (II)</h2>
        <p>Sistema judicial y medicina</p>
      </section>
      <section>
        <h2>COMPAS: riesgo de reincidencia</h2>
        <p>
          El sistema COMPAS, usado en tribunales de EE.UU. para predecir
          probabilidad de reincidencia criminal, tendía a clasificar a personas
          afroamericanas como de "alto riesgo" incluso sin antecedentes
          previos, según investigaciones de ProPublica.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Ferreira (2023)
        </p>
      </section>
      <section>
        <h2>Sesgo en predicción de mortalidad</h2>
        <p>
          Un estudio de Obermeyer et al. (2019) encontró que un sistema de
          predicción médica asignaba niveles de riesgo más altos a pacientes
          afroamericanos con condiciones de salud similares a las de otros
          grupos, afectando directamente su acceso a tratamientos.
        </p>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          Fuente: Ferreira (2023)
        </p>
      </section>
    </Slide>
  )
}