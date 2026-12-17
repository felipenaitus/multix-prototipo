# Adaptación desktop ↔ mobile

Regla general: cada funcionalidad se construye para desktop y mobile en la misma tarea. Mobile no es una versión reducida: se elige el patrón que mejor sirve a la tarea del usuario en ese contexto (pantalla chica, uso con el pulgar, conexión variable).

## Breakpoints
| Nombre | Ancho | Uso |
|---|---|---|
| Mobile | < 768px | Base de los estilos (mobile first). Se diseña y prueba a 375px. |
| Tablet | 768–1023px | Ajustes intermedios: grillas de 2 columnas, menú aún en hamburguesa. |
| Desktop | ≥ 1024px | Menú completo, grillas completas, mega menú. Se prueba a 1024, 1280 y 1440px. Bajó desde 1280: los notebooks con escalado de Windows (125–150 %) muestran el sitio entre 1024 y 1279 px y veían la versión tablet ampliada. |

## Principios
1. **Una columna por defecto en mobile.** Las grillas de 3-4 columnas pasan a 1 (o 2 si los elementos son muy cortos, como cifras).
2. **Horizontal → slider o vertical, según el contenido.** Slider con scroll-snap cuando importa recorrer y comparar elementos del mismo tipo (marcas, tarjetas de noticias); apilado vertical cuando cada elemento se lee una vez (pasos, cifras, bloques de texto). El slider muestra parte del siguiente elemento para indicar que hay más.
3. **Ocultar no es adaptar.** No se elimina contenido en mobile; se reordena, se colapsa o se mueve a un panel.
4. **Toque, no hover.** Todo lo que en desktop aparece con hover tiene en mobile un equivalente visible o activable con un toque. Zona táctil mínima de 44px.
5. **Lo importante, primero.** En mobile se respeta el orden de lectura: lo que en desktop está a la derecha (por ejemplo, el próximo evento junto al último resultado) baja debajo, nunca queda oculto.
6. **Márgenes y aire se mantienen proporcionales.** En desktop (≥ 1024 px) el margen lateral es como mínimo 64 px, para que el contenido no quede pegado a los bordes en notebooks con escalado alto; y Display, títulos y cifras crecen de forma continua entre 768 y 1440 px. Gutter 20px y separación entre secciones de 72px en mobile (tokens `--layout-gutter`, `--layout-section-gap`).
7. **Movimiento liviano.** Videos de scroll-scrubbing y animaciones pesadas se reemplazan por imagen o por una animación simple en mobile y con `prefers-reduced-motion`.

## Patrones por componente
| Componente | Desktop | Mobile |
|---|---|---|
| Header | Dos filas: barra utilitaria (Contacto · Noticias · ES/EN; buscador dentro del menú) y fila principal (logo · Productos · Sustentabilidad · Inversionistas a la derecha, junto a la hamburguesa) | Mobile y tablet (< 1024): una fila con logo, buscador y hamburguesa. Utilitaria, accesos e idioma pasan al menú |
| Desplegable de Inversionistas | Se abre con hover o clic; navegable con teclado | No aplica: Inversionistas va en acordeón dentro del overlay |
| Menú hamburguesa | Panel flotante bajo el header, ancho del contenedor, sobre el sitio oscurecido y desenfocado: buscador, tarjeta de noticia destacada, accesos en dos grupos y franja de Portales · Recursos con las redes a la derecha | Tablet: mismo panel sin vista previa, idioma dentro. Mobile: pantalla completa blanca, con el header también blanco y el logo en su color; sin vista previa; buscador arriba, "La compañía" y "Negocio" en lista, luego Portales, Recursos, idioma y redes |
| Header fijo | Al bajar, la barra utilitaria sale y la fila principal pasa de 80 a 64 px; al volver arriba reaparece. Transparente sobre el hero → blanco al hacer scroll, siempre (sin importar el fondo) | Alto 64 px; se oculta al bajar y aparece al subir. Mismo cambio de transparente a blanco |
| Pestañas (todo componente `[data-tabs]`, incluidas las de contenido de página) | Pestañas | Mobile: selector desplegable a ancho completo, en azul Navy 900 con texto blanco, con las mismas opciones. Tablet: pestañas |
| Tabs de sección (sub-navegación) | Fila completa | Tira con scroll horizontal, tab activa visible y centrada |
| Breadcrumb | Ruta completa | Solo "← Volver a [página padre]" |
| Hero | Display + bajada + botones en fila; franja temporal en una línea | Display móvil; botones apilados a ancho completo; franja temporal en dos líneas (etiqueta arriba, texto + enlace abajo) |
| Cifras "en una mirada" | 4 columnas con divisores verticales | Grilla de 2 × 2 con divisores horizontales |
| Accesos de Inversionistas (últimos documentos + próximo evento) | Dos módulos lado a lado con la misma estructura; el evento (uno solo) ocupa el alto de la lista de documentos | Apilados: documentos primero y luego el evento, cada uno con su acceso debajo |
| Accesos a documentos del trimestre | Grilla 2 × 2 | Lista de 1 columna |
| Botones de agendar (Google, Outlook) | "Agendar" seguido de los dos botones pequeños en fila | Igual: las dos opciones siempre a la vista (sin botón que las despliegue) |
| Barra de filtros | Buscador + selects en una fila; chips activos debajo | Buscador visible + botón "Filtrar (n)" que abre un panel inferior con los filtros y "Aplicar"/"Limpiar"; chips activos con scroll horizontal |
| Memoria anual | La más reciente a la izquierda (portada, datos y acciones) y las anteriores a la derecha, con "Ver más memorias" | Apiladas: la más reciente arriba (portada sobre su rectángulo a ancho completo) y debajo las anteriores con "Ver más memorias" |
| Listado de documentos por año | Fila: ícono + título + metadatos + badge + "Descargar" | Título, metadatos y tipo apilados (el tipo como texto sin relleno, alineado con el título); "Ver PDF" y "Descargar" visibles debajo, en fila (zona táctil de 44 px) |
| Lista con fecha para agendar (próximos eventos) | Fecha, título con tipo y, a la derecha, "Agendar" + Google + Outlook | Google y Outlook bajan bajo el título, en una fila y sin la palabra "Agendar" |
| Precio de la acción (detalle + gráfico) | Detalle a la izquierda (1/3) con línea vertical; gráfico a la derecha (2/3), proporción 3:1 | Detalle arriba y gráfico abajo, separados por una línea; chips en una fila; gráfico en proporción 2:1 (3:1 desde 768 px) |
| Contacto IR y alertas al inversionista | Título a la izquierda y contacto a la derecha; debajo, bloque crema a todo el ancho con texto a la izquierda y correo + "Suscribir" a la derecha | Todo apilado; en el bloque crema, el texto arriba y "Suscribir" a todo el ancho bajo el campo |
| Estrategia ABC (`.abc`) | Tres letras en fila; panel con descripción a la izquierda y foto 16:9 a la derecha | Las tres letras siguen en fila (sin selector); descripción arriba y la foto debajo, a ancho completo |
| Cifras en tres (`.stats--three`) | Tres en fila separadas por líneas verticales | Tablet: tres en fila. Mobile: dos arriba y la tercera abajo, con una línea a todo el ancho entre filas (como las demás cifras; 2026-12-17) |
| Fila de oferta (`.job-row`) | Datos a la izquierda y "Ver oferta" a la derecha | "Ver oferta" debajo de los datos; el área y la ciudad pueden pasar a dos líneas |
| Chips de un valor (`.job-chips`: regiones, tipo de contenido) | Chips en fila | Siempre selector desplegable (el de las pestañas) |
| Lista de valores en fila (`.value-list--row`) | Cuatro en fila (dos en tablet) | Slider horizontal con scroll-snap: una pieza y parte de la siguiente |
| Detalle de oferta | Columna centrada (dos tercios del contenedor); franja "Volver al listado de ofertas" / "Postular" fija bajo el header | Columna a todo el ancho; la franja sigue fija y "Volver" pierde "al listado de ofertas" (menos de 768 px); datos en dos columnas sin líneas verticales |
| Postulación enviada (`.apply-done`) | Alto de pantalla bajo el header, en la columna centrada | Igual, a todo el ancho; los botones se apilan si no caben |
| Postulación (`.apply-form`) | Dos columnas | Una columna; "Adjuntar currículum" y el nombre del archivo se apilan si no caben |
| Tabla de dividendos | Tabla de 6 columnas con nota al pie; el hecho esencial con "Ver PDF" y "Descargar" | Cada pago pasa a tarjeta con pares etiqueta–valor (`.data-table--cards`); el pie se apila |
| Matriz trimestre × tipo | Tabla completa | Scroll horizontal con la columna "Período" fija y un divisor (`--border-thin`) a su derecha que indica que hay más; sin sombra (la única sombra del sistema es `--shadow-card`). Alternativa: acordeón por trimestre con la lista de documentos |
| Tabla comparativa (`.data-table--compare`) | Tabla: indicador a la izquierda y una columna por alternativa, la destacada en color de marca | Una tarjeta por indicador: el indicador arriba y debajo, por cada alternativa, su ícono y nombre junto al valor |
| Slider de fotos (`.photo-slider`) | Foto 16:9 al 80 % del ancho del contenido; la pista llega a los bordes de la pantalla y ahí se asoma la siguiente (o la anterior); tramos y flechas debajo | Foto 4:5 al 86 % del ancho; se desliza con el dedo; tramos y flechas debajo |
| Slider con texto (`.photo-slider--story`) | Foto 4:3 al 80 % del ancho del contenido; título y párrafo (Body) sobre la foto con margen derecho amplio | Foto 9:16 al 86 % del ancho; párrafo en Small; la foto se alarga si el texto no cabe |
| Lista con foto (`.media-switch`) | Lista de títulos a la izquierda y foto del activo a la derecha; cambia con el mouse | Tablet: dos por fila, cada título con su foto encima. Mobile: slider horizontal con scroll-snap, una pieza (foto y título) y parte de la siguiente (2026-12-17). Sin interacción de hover |
| Tablas en general (dividendos, etc.) | Tabla | Si tiene ≤ 3 columnas, se mantiene; si tiene más, cada fila pasa a tarjeta con pares etiqueta–valor |
| Paginación | Números + flechas | Flechas + "Página 2 de 8" |
| Gráfico de la acción | Gráfico con ejes y tooltip al hover | Gráfico simplificado; tooltip al tocar; selector de período en tira con scroll |
| Metas con avance | Selector de año en fila; barras con meta y cifra a la derecha | Selector con scroll horizontal; meta arriba, barra y cifra debajo |
| Certificaciones (tabs + desplegables) | Tabs + tarjetas desplegables en grilla | Tabs en tira; tarjetas en lista de 1 columna |
| Nuestras marcas | Dos rectángulos con contorno y logo en color lado a lado; con hover el video rellena el rectángulo, el logo pasa a blanco y aparece "Ir al sitio" | Tablet: dos rectángulos lado a lado. Mobile: rectángulos apilados (ancho completo). Sin hover en pantallas táctiles: queda el contorno con el logo en color y el toque abre el sitio |
| Legislación: acceso (`.login`) | Columna centrada de cinco doceavos (dos tercios en tablet) | Columna a todo el ancho; "Acceder" a todo el ancho |
| Preguntas frecuentes | Acordeón | Acordeón (igual), zona táctil completa en la pregunta |
| Composición con ilustración | Texto a la izquierda, ilustración a la derecha | Ilustración arriba (más chica), texto debajo; cifras en 2 × 2 |
| Formularios | Campos en 2-3 columnas cuando son cortos | 1 columna; teclado según el tipo de campo (`type="email"`, `tel`, etc.) |
| Suscripción (texto + campo + botón) | En una fila | Apilado; botón a ancho completo |
| Encabezado de sección | Etiqueta + Título 2 + bajada al 68 % del contenedor | Bajada a ancho completo |
| Tarjetas de solución | 3 columnas | Tablet y mobile: slider con scroll-snap (casi 2 tarjetas visibles en tablet; 1 y parte de la siguiente en mobile) |
| Mercados y oficinas | Globo a la izquierda (2/5) y, a la derecha (3/5), título, tres cifras en fila con líneas verticales entre ellas y oficinas. Entre 1024 y 1279 px las cifras bajan a Cifra M para caber | Título y cifras primero, globo debajo. Tablet: cifras en fila. Mobile: cifras apiladas con líneas horizontales entre ellas |
| Relato con slider (`.slider-split`) | Dos columnas: encabezado, cifras y controles del slider a la izquierda (5/12); fotos a la derecha (7/12), asomadas hacia el borde derecho | Apilado: encabezado, cifras en fila de dos sin líneas y el slider de fotos con texto de siempre |
| Globo de mercados | Gira solo; se detiene con el mouse encima; se arrastra; nombre del pin con hover, foco o clic | Se arrastra en horizontal (el scroll vertical de la página sigue funcionando); nombre del pin al tocarlo |
| Descarga del catálogo | Texto y botón a la izquierda; a la derecha la imagen con círculo (mitad del ancho) | Imagen a la derecha desde tablet y debajo del texto en mobile |
| Integración vertical (pasos a la vista) | Seis pasos en una fila (foto en rectángulo, número y nombre); debajo, el texto del paso activo y las flechas | Tablet: igual. Mobile: carrusel con un paso grande y el siguiente asomado, el texto pegado bajo cada paso; sin flechas (se recorre con swipe) |
| Encabezado de página en crema con foto | Texto a la izquierda (7/12); foto en medio círculo a la derecha (5/12), apoyada en el borde inferior; pestañas en fila propia debajo, sobre blanco | Tablet: igual (pestañas o desplegable si no caben). Mobile: foto completa arriba, sobre el título y la descripción, al 80 %; debajo, la barra azul de pestañas |
| Pestañas de contenido de página (sub-menú de sección) | Franja blanca con todas las pestañas, fija bajo la franja azul al bajar | Tablet: igual, con fundido y flecha si no caben. Mobile: la misma franja con scroll y flechas en los extremos |
| Personas (directores y ejecutivos) | Grilla de 4 columnas; el perfil se abre en un modal con la foto a la izquierda y el texto a la derecha | Tablet: 3 columnas. Mobile: 2 columnas; el perfil en modal a todo el ancho, con la foto arriba |
| Certificaciones en grilla | 4 columnas de celdas abiertas con una línea arriba; en la vista previa solo sigla y nombre; el logo y la descripción se despliegan dentro de la celda | Tablet: 2 columnas. Mobile: lista de 1 columna separada por líneas; mismo despliegue (logo + texto) |
| Cadena de valor (Del cultivo a la mesa) | 6 pasos en una fila sobre una línea horizontal | Tablet: 3 columnas. Mobile: lista vertical con la línea y los marcadores a la izquierda |
| Módulo comercial (`<sales-contact>`) | Botón flotante abajo a la izquierda; el formulario se abre como panel sobre el botón | El formulario se abre como panel inferior a lo ancho de la pantalla, por sobre el botón del asistente |
| Hero con acción a la derecha | Textos a la izquierda y botón a la derecha, alineados abajo | Tablet y mobile: el botón va debajo de los textos (en tablet no hay ancho para ambos sin cortar el título) |
| Formulario comercial en modal (`variant="inline"`) | Modal centrado sobre el sitio oscurecido | Panel inferior a lo ancho, sobre el sitio oscurecido |
| Borde inferior curvo entre secciones | Arco de 96 px que se aplana con el scroll | Mismo comportamiento con arco más bajo: 64 px en tablet, 40 px en mobile |
| Soluciones en pasos | Título y pasos a la izquierda (5/11); foto en rectángulo a la derecha (6/11), a todo el ancho de su columna | Tablet: dos mitades. Mobile: título y pasos arriba, foto en rectángulo debajo a ancho completo; los pasos siguen siendo una lista con la descripción del activo abierta |
| Relato vertical (Del cultivo a la mesa) | Título y paso arriba a la izquierda; composición al centro; descripción abajo a la izquierda y línea de secuencia con flechas abajo a la derecha | Tablet: igual, con la composición más grande. Mobile: todo en una columna (título, paso, composición, descripción, línea y flechas); las flechas y los tramos tienen zona táctil de 44 px. Sin hover: el video del rectángulo se abre y cierra con un toque. Los 4 datos del paso aparecen en el lugar de la descripción, en 2 × 2 (en desktop, a la derecha de la composición, en una columna) |
| Línea de tiempo (Nosotros › Historia) | Igual que el relato vertical: título y hito arriba, año sobre el círculo al centro, descripción abajo a la izquierda y la línea con los años abajo a la derecha, flechas debajo | Todo en una columna; los años bajo la línea a todo el ancho (tramos de 44 px de alto) y las flechas debajo a la derecha |
| Lista de valores | Filas a la derecha del propósito | Debajo del propósito, a ancho completo |
| Pilares con foto | Dos en fila | Uno debajo del otro, foto a ancho completo |
| Tres pilares con foto (`.pillars--three`) | Los tres en fila (también en tablet) | Slider horizontal con scroll-snap: un pilar y parte del siguiente (2026-12-17) |
| Presentación del último trimestre | Ícono, etiqueta, nombre y datos a la izquierda; "Ver PDF" y "Descargar" a la derecha | Ícono y textos arriba; los dos botones debajo, en dos mitades a lo ancho |
| Últimos documentos del trimestre (`<results-release>` con `data-doc`) | Tres recuadros en fila (5/12, 4/12 y 3/12); enlaces alineados abajo | Tablet: el primero a lo ancho y los otros dos en fila. Mobile: apilados |
| Sub-menú de Inversionistas | Franja Navy 900 bajo el hero en la página principal; en las páginas internas, arriba del todo (antes del título), fija bajo la fila compacta del header al hacer scroll | Se desliza de lado con el acceso activo centrado; una flecha blanca a la derecha (sobre un fundido Navy 900) indica que hay más secciones y avanza la tira al tocarla; desaparece al llegar al final; queda arriba del todo cuando el header se esconde y bajo el header cuando reaparece |
| Bloque en dos columnas (`.split`) | Encabezado 5/12 y contenido 7/12 | Apilado: encabezado arriba, contenido debajo |
| Filtros del Centro de Resultados | Buscador y tres selects (año, trimestre, tipo) en una fila; debajo, el conteo de documentos y "Limpiar filtros" a la derecha | Buscador visible + "Filtrar (n)" que abre el panel inferior con los selects y "Ver resultados" |
| Compañía integrada (Inversionistas) | Texto y rectángulo con video en dos mitades | Texto arriba y rectángulo debajo (90 % del ancho en mobile, 80 % en tablet), con las regiones alrededor |
| Ofertas por región | Filas con la cantidad en coral a la izquierda, región y localidades al centro y la flecha en círculo a la derecha | Igual (las tres columnas se mantienen); la flecha en círculo es la zona táctil de 44 px y toda la fila es el enlace |
| Rectángulo con video | Ilustración sobre rectángulo a la derecha del texto; hover abre el video | Debajo del texto (ancho completo en mobile, 80 % en tablet). Sin hover: el video se abre y cierra con un toque |
| Ancla a Inversionistas (home) | Dos mitades: texto y acceso a la izquierda; último reporte y próximo evento a la derecha | Apilados: texto y acceso; debajo, último reporte y próximo evento |
| Lista con fecha | Fecha (día y mes) a la izquierda, título y dato a la derecha | Igual: la columna de la fecha se mantiene y el título baja de línea si no cabe |
| Noticias | Tres notas en fila | Tablet: slider con casi dos notas a la vista. Mobile: slider con una nota y parte de la siguiente |
| Preguntas frecuentes | Pestañas por tema; en cada panel, texto a la izquierda y preguntas a la derecha | Selector desplegable; texto arriba y preguntas debajo |
| Contacto: contactos directos | Pestañas; en cada panel, texto a la izquierda y contacto a la derecha | Selector desplegable; texto arriba y contacto debajo |
| Oficinas (`<site-offices>`) | Tres en fila | Apiladas, cada una con su línea arriba |
| Portal Proveedores: accesos | Pestañas; en cada panel, texto a la izquierda y contenido a la derecha | Selector de pestañas del kit; texto arriba y contenido debajo |
| Botones del hero (todos, también el comercial de Productos) | Tamaño de su texto | Ancho completo |
| Documentos en slider (`.doc-list--slider`, Portal Proveedores) | Lista de filas | Slider horizontal: cada documento como pieza (ícono, título, detalle y acciones al pie) y parte del siguiente |
| Portal Proveedores: hero | Texto a la izquierda y "Quiero ser proveedor" a la derecha | Botón bajo el texto, a todo el ancho (`.btn-group`) |
| Formulario por pasos (`.form-steps`) | Número y nombre de los tres pasos unidos por una línea; campos en dos columnas; Zona de operación en cuatro columnas | Solo el nombre del paso actual (los otros, solo el número) y "Paso n de 3"; campos en una columna; Zona de operación en dos columnas |
| Resultados de búsqueda | Campo de dos tercios con "Buscar" al lado; chips en fila; filas con "Ver…" (o, en documentos, "Ver PDF · Descargar") a la derecha | Campo a todo el ancho con "Buscar" al lado; chips como selector desplegable; "Ver…" o las acciones del documento bajo cada resultado |
| Listado de noticias (`.news-list--grid`) | Tres notas por fila, 9 por página, paginación con números | Tablet: dos por fila. Mobile: una por fila (apiladas, no slider: es un listado para recorrer); paginación con flechas y "Página n de m" |
| Detalle de noticia | Columna centrada; franja "Volver a noticias" / "Compartir" fija bajo el header | Columna a todo el ancho; "Volver" sin "a noticias" y "Compartir" solo con los íconos (menos de 768 px) |
| Botón flotante del asistente | Fijo abajo a la derecha, 56 px, a `--space-32` del borde | Igual, a `--space-24` del borde |
| Footer | Logo arriba; Direcciones · Información · Personas y proveedores en una fila con los títulos alineados; redes y copyright abajo. Tablet: direcciones arriba (en dos columnas) y enlaces debajo | Mobile: Información y Personas y proveedores en acordeón; direcciones y teléfonos siempre visibles; Canal de Denuncias como enlace dentro de Información |
| Teléfonos y correos | Enlace | Enlace (marca o abre el correo con un toque) |

## Componentes sin patrón
Si un componente nuevo no está en esta tabla: proponer el patrón a Felipe antes de implementarlo y, una vez aprobado, agregarlo aquí.

## Verificación
Capturas con Playwright en 375, 768, 1024, 1280 y 1440px de todo lo modificado. Revisar: sin scroll horizontal de la página, textos sin cortar, zonas táctiles de 44px, menús y paneles que abren y cierran (incluido al tocar fuera y con la tecla Escape).

## Documento destacado en fila (`.annual-featured--row`)
- Mobile: apilado, portada arriba a todo el ancho y luego título, descripción y acciones.
- 768: dos columnas iguales, texto a la izquierda y portada a la derecha; la franja crema pasa a 2:1 y el libro sobresale de ella.
- 1024: 5fr 7fr; franja 5:2, el libro sobresale 64 px arriba y abajo.

## Documento destacado con alto igualado (`.annual-featured--match`)
- Mobile: apilado, portada arriba, luego título, bajada y acciones.
- 768 y 1024: mismas columnas que la fila; la franja crema toma el alto del bloque de texto, desde el título hasta los botones. Si el texto es alto (768), el libro cabe dentro de la franja; en desktop, sobresale.

## Próximo evento en fila (`.ir-module--row`)
- Mobile y tablet: apilado (título, evento destacado entre líneas y "Ver calendario completo").
- 1024: dos columnas 5fr 7fr; título y acceso juntos a la izquierda, centrados en alto frente al evento.
