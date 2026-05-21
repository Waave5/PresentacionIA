import { Deck } from '@revealjs/react'
import 'reveal.js/reveal.css'
import 'reveal.js/theme/dracula.css'
import { Slide00Title } from './slides/Slide00Title'
import { Slide01Introduccion } from './slides/Slide01Introduccion'
import { Slide02OrigenesDelSesgo } from './slides/Slide02OrigenesDelSesgo'
import { Slide03TiposDeSesgos } from './slides/Slide03TiposDeSesgos'
import { Slide04CasosContratacionFacial } from './slides/Slide04CasosContratacionFacial'
import { Slide05CasosJudicialMedico } from './slides/Slide05CasosJudicialMedico'
import { Slide06ImplicacionesEticas } from './slides/Slide06ImplicacionesEticas'
import { Slide07Mitigacion } from './slides/Slide07Mitigacion'
import { Slide08SensitiveLoss } from './slides/Slide08SensitiveLoss'
import { Slide09Conclusiones } from './slides/Slide09Conclusiones'
import { Slide10Referencias } from './slides/Slide10Referencias'

export function Presentation() {
  return (
    <Deck>
      <Slide00Title />
      <Slide01Introduccion />
      <Slide02OrigenesDelSesgo />
      <Slide03TiposDeSesgos />
      <Slide04CasosContratacionFacial />
      <Slide05CasosJudicialMedico />
      <Slide06ImplicacionesEticas />
      <Slide07Mitigacion />
      <Slide08SensitiveLoss />
      <Slide09Conclusiones />
      <Slide10Referencias />
    </Deck>
  )
}
