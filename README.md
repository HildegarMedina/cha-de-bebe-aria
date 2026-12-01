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
- **Lugar:** Igreja São José.
- **Dirección:** Loteamento São José, Rua Vereador José Goulart.
- `venueTranslations` contiene el nombre del lugar en español y portugués; `venue` se usa para buscar la ruta en el mapa cuando no hay un enlace específico.
- **Calendario:** el botón de la tarjeta «Quando / Cuándo» ofrece Google Calendar y descarga para iPhone / Apple Calendar, sin API. Sin horario confirmado, crea un evento de todo el día; si se configuran `startsAt` y `endsAt`, usa esas horas.
- **Horario:** 16:00 (4:00 p. m.), zona `America/Sao_Paulo` (UTC−03:00). Aparece dentro de «Quando / Cuándo». Los calendarios guardan esa misma hora; no se ha indicado hora de finalización.
- **Google Maps:** [Igreja São José](https://maps.app.goo.gl/dgH89NcJ8yasY7Vp7). `mapsUrl` contiene el enlace exacto compartido para la iglesia y se usa en ambos botones «Cómo llegar». Si está vacío, la dirección genera la ruta de Google Maps.

## Diseño y archivos

HTML, CSS, JavaScript y SVG nativos, sin dependencias ni compilación. Fuentes incluidas localmente. Las animaciones respetan `prefers-reduced-motion`. Los textos mantienen un tamaño mínimo de 16 px y la tarjeta se adapta al ancho disponible.

Referencias de diseño: `DESIGN-NOTES.md`. Licencias: `assets/fonts/LICENSES.md`.

Para publicar, sube esta carpeta a cualquier hosting estático.

Los enlaces a CSS y JavaScript en `index.html` incluyen un parámetro `v` para renovar la caché. Al publicar cambios en esos archivos, actualiza ese valor en los tres enlaces. Si el hosting también guarda el HTML en caché, purga su caché después de subir `index.html`.

## GitHub Pages

En el repositorio, abre **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**. El workflow `.github/workflows/pages.yml` publica automáticamente cada push a `main`; también se puede ejecutar desde **Actions → Publicar en GitHub Pages → Run workflow**.

La dirección prevista es `https://hildegarmedina.github.io/cha-de-bebe-aria/`. Los archivos usan rutas relativas para funcionar dentro de esa carpeta. No hacen falta compilación, claves de API ni secretos adicionales. La publicación incluye únicamente la invitación activa y sus recursos.
