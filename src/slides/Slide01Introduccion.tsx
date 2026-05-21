// Slide01Introduccion.tsx
import { Slide } from '@revealjs/react'

export function Slide01Introduccion() {
  return (
    <Slide>
      <section>
        <h2>¿Por qué importa el sesgo algorítmico?</h2>
        <p>
          Los modelos de IA se entrenan con grandes volúmenes de datos. Cuando esos
          datos no son diversos o contienen prejuicios sociales, los algoritmos
          reproducen —y a veces amplifican— las desigualdades existentes.
        </p>
      </section>
      <section>
        <h2>¿En qué áreas ocurre?</h2>
        <ul>
          <li>Contratación laboral</li>
          <li>Sistemas judiciales</li>
          <li>Reconocimiento facial</li>
          <li>Diagnósticos médicos</li>
          <li>Acceso a crédito y servicios financieros</li>
        </ul>
        <p style={{ fontSize: '0.7em', marginTop: '1em' }}>
          <em>"Los datos son un reflejo (acotado) de la realidad actual"</em>
          <br />— Ferrante, 2021
        </p>
      </section>
    </Slide>
  )
}