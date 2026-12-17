# Aventra Web

Experiencia editorial de Aventra: videos, Rodadas, historia de la moto, cuidados y comunidad. Incluye ilustraciones conceptuales, animaciones GSAP ScrollTrigger, temas claro y oscuro y movimiento reducido. El scroll es nativo y las escenas se adaptan a escritorio y dispositivos m?viles.

## Desarrollo y publicaci?n

Requiere Node.js 22.13 o posterior.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run export:public
```

Cloudflare Pages publica la exportación estática desde el repositorio `SOSDEV-SAS/aventra-web`, rama `main`, con el comando `npm run build:pages`, directorio `out` y Node.js 24. El proyecto se llama `aventra-web` y sirve `https://aventra.sosdev.com.co/`. Cada push a `main` genera un despliegue de producción.

La exportación incluye las cuatro páginas públicas, avisos de licencia, `/healthz`, una página 404 y las cabeceras de `config/pages-headers`. Comprueba los límites de Pages de 25 MiB por archivo y 20.000 archivos. No requiere R2 ni secretos en producción. El Worker de Vinext solo se usa localmente durante la compilación para renderizar el HTML.

Una Pages Function limitada a `/videos/*` conserva las solicitudes HTTP Range (`206`) que la entrega estática de Pages no admite, para permitir reproducción y búsqueda de video en Safari. `config/pages-video-worker.mjs` transmite los fragmentos sin cargar el archivo completo en memoria; los tamaños se generan desde los videos de cada compilación. Solo estas rutas consumen la cuota de Functions; las páginas, imágenes, CSS y JavaScript se sirven como archivos estáticos.

El Dockerfile conserva la alternativa de servir la misma exportación con Nginx. No hay editor, personalización de experiencias, sesiones ni subidas de archivos. Las antiguas rutas `/api/ride` y `/api/media` se retiraron.

La descarga Android sigue desactivada en `config/downloads.json`. Habilitarla requiere una APK firmada y un manifiesto v?lido seg?n `lib/release.ts`.

Las ilustraciones del atlas tienen originales de 1536 ? 1024 y variantes de 768 ? 512. Su procedencia y prompts est?n en `docs/atlas-image-prompts.json`.

## Derechos y privacidad

Copyright © 2026 Santiago Osorio Soto, quien utiliza el nombre Sosdev.
Los contenidos propios tienen una [licencia propietaria](LICENSE).
La visibilidad pública no equivale a código abierto; se respetan los derechos
de visualización y fork de GitHub. Los componentes de terceros conservan sus
licencias en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) y sus paquetes.

Términos, privacidad y copyright están disponibles desde el pie de página.
Contacto: contacto@sosdev.com.co. Publicar código no despliega la web ni acredita
una certificación de cumplimiento legal.
