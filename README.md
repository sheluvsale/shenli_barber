# Shenli Barber Studio — landing en Astro

Landing de **Shenli Barber Studio** (La Vega, República Dominicana), la barbería de Jose Abreu “Shenli” ([@shenli_barber](https://www.instagram.com/shenli_barber/) · [@shenlibarberstudio](https://www.instagram.com/shenlibarberstudio/)).
Está basada en la estructura de la demo de Le Noir (`lenoir-astro`), adaptada a la marca Shenli: verde neón del logo SB, amarillo de las capas, textos en español y reservas por WhatsApp al 809-996-3422.

Es un sitio estático: `pnpm build` genera `dist/`, que se puede publicar en cualquier hosting (Netlify, Vercel, Cloudflare Pages…).

## Comandos

```bash
pnpm install      # dependencias (Astro, Three.js, GSAP)
pnpm dev          # servidor de desarrollo en http://localhost:4321
pnpm build        # genera el sitio en dist/
pnpm preview      # sirve dist/ para revisar la versión final
```

## Estructura

```
src/
├── data/site.js          ← TODOS los datos editables: WhatsApp, horario, servicios,
│                           equipo, lookbook, herramientas 3D, enlaces
├── layouts/Base.astro    ← <head>, fuentes, SEO, datos estructurados BarberShop (JSON-LD)
├── pages/index.astro     ← compone la página
├── components/           ← Preloader, Nav, Hero (3D), Tape, Manifesto, Services, Tools (3D),
│                           Lookbook, Barbero (Jose), Team, Booking, Contact, Footer
├── scripts/              ← main.js (animaciones), booking.js (reserva → WhatsApp),
│                           three-scenes.js (escenas 3D), utils.js
└── styles/global.css
public/img/               ← logo y fotos sacadas del Instagram de la barbería
```

## Qué confirmar con el cliente antes de publicar

1. **Horario** (`CONFIG.hours` en `src/data/site.js`): es **provisional**.
2. **Dirección**: “Av. Imbert, Aspen Plaza, 2do nivel, La Vega” (bio de Instagram). Si tienen ficha en Google Maps, cambiar `MAPS` por ese enlace.
3. **Equipo**: solo aparece Jose; si hay más barberos, añadirlos en `CONFIG.barbers` (con su WhatsApp si quieren recibir citas directas).
4. **Servicios y duraciones**: revisar nombres, tiempos y si quieren mostrar precios.
5. **Fotos**: sacadas de Instagram en la mayor calidad disponible (fotos hasta 1600 px; las de reels son fotogramas 720×1280 del video). Con las fotos originales de la cámara se vería aún mejor: reemplazarlas en `public/img/` con el mismo nombre.
6. **Dominio**: cambiar `site` en `astro.config.mjs`.
