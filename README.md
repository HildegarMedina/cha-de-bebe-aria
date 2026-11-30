# Chá de Aria 🌈

Invitación visual en español y portugués. Solo frontend: sin formularios, registro de invitados, confirmaciones de asistencia ni opciones de compartir.

La invitación está en `index.html`, con la información del encuentro y «Cómo llegar». El idioma se detecta desde el dispositivo y se puede cambiar manualmente entre español y portugués. También se puede abrir directamente con `?lang=es` o `?lang=pt`.

## Verla

Desde esta carpeta:

```sh
python3 -m http.server 5173 --bind 0.0.0.0
```

Abre `/`. Si hay Node instalado, también puedes usar `npm run dev`.

## Datos confirmados

Se editan en `event-config.js`:

- **Fecha:** 12 de diciembre de 2026 (`date: "2026-12-12"`).
- **Dirección:** Lot. São José, Rua Vereado José Goulart, Salón de la iglesia.
- `venueTranslations` contiene el nombre del salón en español y portugués; `venue` se usa para buscar la ruta en el mapa.
- **Horario:** se omite porque no se ha proporcionado. Si se completa `startsAt` con una fecha ISO y zona horaria, aparecerá en la carta.
- `mapsUrl` permite usar un enlace de mapa específico. Si está vacío, la dirección genera la ruta de Google Maps.

## Diseño y archivos

HTML, CSS, JavaScript y SVG nativos, sin dependencias ni compilación. Fuentes incluidas localmente. Las animaciones respetan `prefers-reduced-motion`. Los textos mantienen un tamaño mínimo de 16 px y la tarjeta se adapta al ancho disponible.

Referencias de diseño: `DESIGN-NOTES.md`. Licencias: `assets/fonts/LICENSES.md`.

Para publicar, sube esta carpeta a cualquier hosting estático.

Los enlaces a CSS y JavaScript en `index.html` incluyen `?v=7b7d447` para renovar la caché. Al publicar cambios en esos archivos, actualiza ese valor en los tres enlaces. Si el hosting también guarda el HTML en caché, purga su caché después de subir `index.html`.
