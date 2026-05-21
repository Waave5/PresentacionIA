[README.md](https://github.com/user-attachments/files/28083044/README.md)
# Presentación: Discriminación en Modelos de Machine Learning

Proyecto de presentación construido con Reveal.js, React, Vite y Bun.

## Requisitos

- [Bun](https://bun.sh) instalado en tu máquina

## Instalación

```bash
bun install
```

## Desarrollo

```bash
bun run dev
```

Abre `http://localhost:5173` en el navegador.

## Estructura del proyecto

```
src/
  slides/         # Un archivo por slide
  assets/         # Imágenes y recursos estáticos
  App.tsx         # Punto de entrada de la presentación
```

## Agregar o editar slides

Cada slide vive en su propio archivo dentro de `src/slides/`. Para agregar uno nuevo:

1. Crea un archivo `SlideXX_NombreDescriptivo.tsx` siguiendo el mismo patrón de los existentes.
2. Importa y agrega el componente en `App.tsx` dentro del `<Deck>` en el orden que corresponda.

Cada `<Slide>` puede contener múltiples `<section>` para navegación vertical dentro del mismo tema.

## Build para producción

```bash
bun run build
```

La salida queda en la carpeta `dist/`.
