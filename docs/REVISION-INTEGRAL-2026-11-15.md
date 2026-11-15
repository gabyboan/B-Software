# Revisión integral de B-Software — 15 de noviembre de 2026

## Alcance y criterio

Esta revisión continúa la dirección visual de [la revisión de marca](REVISION-MARCA-2026-11-15.md) y alcanza las diez páginas generadas: inicio, Sobre, Contacto, tres proyectos, Privacidad, Términos, Cookies y 404. El problema principal era la diferencia de calidad entre la portada y las páginas interiores, junto con un recorrido demasiado largo antes de mostrar el trabajo.

Se conserva Inter para lectura e interfaces. Georgia aparece de forma puntual en el inicio y en Sobre para dar contraste sin añadir otra descarga. Papel cálido, tinta oscura y azul forman la identidad común; RRHH, Tiago y Nido conservan sus colores de producto. No se añaden retratos sintéticos, testimonios ni resultados comerciales sin evidencia.

## Cambios

- **Inicio:** proyectos inmediatamente después de la portada; menos bloques repetidos en problemas, calidad y cotización. Los servicios permiten desplegar su alcance. Las métricas conservan su animación y sus valores verificables.
- **Sobre:** introducción equilibrada, perfil profesional identificable, información de ubicación y experiencia, principios de trabajo, proyectos relacionados y acceso al LinkedIn real de Gabriel.
- **Contacto:** tres campos iniciales, contexto adicional opcional y pasos siguientes claros. Se mantiene la validación y la preparación de un borrador de WhatsApp que el visitante revisa antes de enviar.
- **Proyectos:** escala tipográfica común, índices de sección, estado del producto, enlaces a evidencia y otros casos. Nido muestra antes su captura. RRHH presenta una vista resumida de la arquitectura en móvil y deja el diagrama interactivo disponible bajo un desplegable.
- **Páginas legales:** ancho de lectura, secciones numeradas, índice lateral en escritorio y desplegable en móvil, navegación entre políticas y contacto. Se conservan el contenido de las políticas y sus fechas.
- **Navegación y 404:** estado activo, enlaces adecuados desde páginas interiores, menú móvil, foco visible y recuperación desde páginas inexistentes.
- **Movimiento:** entradas breves al recorrer Sobre, Contacto y las páginas legales; indicadores de enlace y menú; movimientos asociados al producto y al proceso. Se preservan el halo expansivo de Tiago, el calendario de proyectos y el proceso interactivo. Las nuevas entradas se ejecutan una vez y respetan la preferencia de reducir movimiento. El contenido continúa disponible sin JavaScript.

## Validación

- `npm run check`: 41 archivos, cero errores, advertencias o sugerencias.
- `npm run build`: diez páginas generadas correctamente.
- `npm test -- --workers=2`: **61 pruebas aprobadas y una omisión prevista**, correspondiente al calendario exclusivo de escritorio cuando se prueba en móvil.
- La suite cubre rutas, recursos, enlaces y anclas, datos estructurados, auditoría de accesibilidad A/AA, cambios de idioma, almacenamiento bloqueado, formulario, navegación móvil, teclado, animaciones, movimiento reducido y alternativas sin JavaScript.
- Revisión de las diez páginas en **1440, 390 y 320 px**; español y comprobación adicional de inglés en 1440 y 320 px. Sin desbordamientos horizontales, IDs duplicados, imágenes rotas, imágenes sin atributo `alt` ni errores de JavaScript en esas comprobaciones.
- En las capturas móviles de 390 px con movimiento reducido, la portada pasó de **18.854 a 14.112 px de recorrido** (aproximadamente 25 % menos). La sección de proyectos comienza a 1.280 px, frente a 4.290 px en la captura anterior. Son medidas de composición bajo esas condiciones, no métricas de velocidad ni de conversión.

## Publicación

Versión desplegada en Cloudflare Pages: <https://73136d0a.bsoftware.pages.dev>. Dirección principal: <https://bsoftware.pages.dev>.

Comprobación posterior al despliegue: las nueve páginas principales devolvieron HTTP 200 y coincidieron exactamente con el HTML compilado; cada una mantiene un único H1 y su URL canónica. Una dirección inexistente devolvió HTTP 404. Sobre, Contacto y RRHH se comprobaron además en navegador móvil sobre la URL pública, sin desbordamientos ni errores de JavaScript. El desplegable del mapa abrió correctamente. Se verificó también la carga de la captura móvil de Nido y la representación de fuentes de Tiago.

Lighthouse 13.6.0 sobre la portada pública, perfil móvil, 15 de noviembre de 2026:

| Categoría | Resultado |
| --- | ---: |
| Rendimiento | 87/100 |
| Accesibilidad | 100/100 |
| Buenas prácticas | 100/100 |
| SEO | 100/100 |

FCP: 1,3 s; LCP: 1,5 s; TBT: 520 ms; CLS: 0; Speed Index: 1,9 s. Lighthouse advirtió que la CPU del equipo de prueba era más lenta de lo previsto, lo que puede afectar la puntuación de rendimiento. Esta es una medición de laboratorio de una navegación; no mide el INP real de visitantes ni acredita posiciones en buscadores. La puntuación de accesibilidad automatizada tampoco sustituye una evaluación manual completa.

## Próximas mejoras de contenido

Un retrato real y un caso con resultados medidos aportarían evidencia personal y comercial adicional. Dependen de material auténtico y de datos de uso; esta revisión no inventa ese contenido ni atribuye mejoras de ventas a cambios visuales. Las comprobaciones automatizadas no sustituyen pruebas con usuarios reales.
