# Chá de Aria 🌈

Invitación visual en español y portugués. Solo frontend: sin formularios, registro de invitados, confirmaciones de asistencia ni opciones de compartir.

## Versiones

- `index.html`: primera versión, con diseño de página.
- `v2.html`: un sobre que se abre al tocar el corazón y revela una carta. Sin header, footer ni navegación. La solapa se levanta, sale el papel, se dibuja el arcoíris y aparecen los confetis. Se puede guardar la carta en el sobre y volver a abrirla.

La información del encuentro está dentro de la invitación, junto con «Cómo llegar». El idioma se detecta desde el dispositivo y se puede cambiar manualmente.

## Verlas

Desde esta carpeta:

```sh
python3 -m http.server 5173 --bind 0.0.0.0
```

Abre `/` para la primera versión y `/v2.html` para la carta. Si hay Node instalado, también puedes usar `npm run dev`.

## Datos confirmados

Se editan en `event-config.js` y se usan en ambas versiones:

- **Fecha:** 12 de diciembre de 2026 (`date: "2026-12-12"`).
- **Dirección:** Rua C, 160, Loteamento Boa Vista, São Sebastião do Caí, RS.
- **Horario:** se omite porque no se ha proporcionado. Si se completa `startsAt` con una fecha ISO y zona horaria, aparecerá en la carta.
- `mapsUrl` permite usar un enlace de mapa específico. Si está vacío, la dirección genera la ruta de Google Maps.

## Diseño y archivos

`v2.css` y `v2.js` son independientes de la primera versión. HTML, CSS, JavaScript y SVG nativos, sin dependencias ni compilación. Fuentes incluidas localmente. Las animaciones respetan `prefers-reduced-motion` y el sobre se puede abrir con teclado.

Referencias de diseño: `DESIGN-NOTES.md`. Licencias: `assets/fonts/LICENSES.md`.

Para publicar, sube esta carpeta a cualquier hosting estático.
