# Changelog del UI kit

Registro de cambios del kit (tokens, estilos de texto y componentes). Cada entrada indica qué cambió, por qué y si ya está reflejado en Figma y en el código.

Formato: `AAAA-MM-DD · [Figma ✓/pendiente] [Código ✓/pendiente] · descripción`

## 2026-12-17 · Inversionistas: se retira el Próximo evento
- Código ✓ · Pedido de Felipe. Se quita el recuadro azul del Próximo evento. Una compañía integrada vuelve a cerrar con el Horizonte (`section--curve-bottom`) y Contacto vuelve a su espacio normal de sección. `.event-box` e `.ir-module--row` quedan en el kit, sin uso en páginas.

## 2026-12-17 · Sustentabilidad mobile: sliders en lista con foto y pilares; cifras de a dos
- Código ✓ · Pedido de Felipe (cambia el patrón mobile que estaba definido). Bajo 768 px: la lista con foto (`.media-switch`) y los tres pilares (`.pillars--three`) pasan de apilados a slider horizontal con scroll-snap (una pieza al 85 % y parte de la siguiente, como `.value-list--row`); las cifras en tres (`.stats--three`) quedan dos arriba y la tercera abajo con línea a todo el ancho, como las demás cifras. Tablet y desktop sin cambios. Actualizado `responsive.md`.

## 2026-12-17 · Gobernanza: se elimina la subpágina Reportes ESG
- Código ✓ · Pedido de Felipe. Se quitan la pestaña y el panel Reportes ESG de `gobernanza.html` (quedan Gobierno Corporativo, Hechos Esenciales, Junta de Accionistas y Compliance), la mención en la meta descripción y sus seis entradas del buscador (`js/busqueda.js`). El enlace antiguo `gobernanza.html#reportes-esg` abre la primera pestaña. El tipo de documento "Reportes ESG" del Centro de Resultados no se tocó.

## 2026-12-17 · Inversionistas: Próximo evento en recuadro azul al ancho del contenido
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. La sección azul a todo el ancho (con Apertura y Horizonte) se reemplaza por un recuadro redondeado con el fondo de agua al ancho del contenido (`.event-box`, nuevo en el kit), dentro de una sección blanca; la crema anterior termina en corte recto. Se retiran las cortinas crema de la entrada anterior (ya no hacen falta) y Contacto pasa a `section--joined` para que entre el recuadro y Contacto quede solo el aire de una sección. Es una excepción al "sin cajas", pedida por Felipe.

## 2026-12-17 · Inversionistas: la crema no cierra con arco; solo entra el azul
- Código ✓ · Pedido de Felipe. Una compañía integrada deja el Horizonte (cierre curvo) para no mezclarse con la Apertura del Próximo evento. Como la Apertura recorta la sección y dejaría ver blanco entre la crema y el azul, cuando una sección oscura con Apertura sigue a una crema sin Horizonte, en vez de recortarse muestra cortinas crema con el mismo ancho y radio del recorte (`main { --open-behind }` + `::before`). Documentado en `motion.md`.

## 2026-12-17 · Inversionistas: cifras dentro de Una compañía integrada
- Código ✓ · Pedido de Felipe. Las cinco cifras dejan su sección propia y pasan bajo la composición de Una compañía integrada del sur de Chile (crema), con el mismo patrón de Nosotros (`.stats--five.home-stats`: 64 px bajo la composición, 96 px desde 1024, cifras en coral por la excepción ya existente de `.home-stats`; solo se actualizó su comentario en `tokens.css`).

## 2026-12-17 · Inversionistas: sin intro, compañía tras los documentos y Próximo evento en fila
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. Se quitan el título "Relación con Inversionistas" y su bajada (las cinco cifras se mantienen). "Una compañía integrada del sur de Chile" pasa justo después de las tres tarjetas de documentos. En la sección azul se retira "Últimos documentos publicados" y el Próximo evento usa la nueva variante `.ir-module--row` (título y acceso a la izquierda, evento a la derecha en desktop; agregada a `kit.html`, `ui-kit.md` y `responsive.md`). Una sección crema tras `<results-release>` deja 64 px de blanco para no pegarse a las tarjetas crema.

## 2026-12-17 · Alto igualado: la franja llega hasta los botones
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. En `.annual-featured--match` la franja crema ocupa las dos filas del texto (título y bajada, y botones), así su alto va del título a los botones. El libro pasa al 94 % del ancho desde 1024 para seguir sobresaliendo.

## 2026-12-17 · Memoria integrada con la composición del Anuario (nuevo modificador `.annual-featured--match`)
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. Memoria integrada pasa a la fila del Anuario: texto y acciones a la izquierda, portada a la derecha. El nuevo modificador `.annual-featured--match` hace que la franja crema mida lo mismo que título + bajada (`contain: size`) y deja las acciones bajo el texto; el libro sobresale arriba y abajo. Agregado a `kit.html`, `ui-kit.md` y `responsive.md`.

## 2026-12-17 · Botones "Ver PDF" / "Descargar": menos espacio entre ellos
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. `.annual-featured__actions` pasa de 32 px a 12 px entre botones (igual que `.results-release__actions` y los paneles de filtros). Aplica a Memoria integrada y Anuario de Comunidades (Sustentabilidad), Memoria anual (Centro de Resultados) y al kit.

## 2026-12-17 · Documento destacado en fila: libro más grande que sobresale de la franja
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. La portada ocupa más ancho (columnas 1fr 1fr desde 768 y 5fr 7fr desde 1024) sobre una franja crema más baja (2:1 y 5:2), y el libro, más grande que la franja, sobresale arriba y abajo como efecto. La altura del módulo se mantiene (246 px en desktop). En mobile no cambia.

## 2026-12-17 · Documento destacado en fila: texto a la izquierda, portada a la derecha
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. `.annual-featured--row` invierte sus columnas desde 768 (7fr 5fr; 8fr 4fr desde 1024). En mobile sigue apilado con la portada arriba.

## 2026-12-17 · Sustentabilidad: Anuario de Comunidades (nueva variante `.annual-featured--row`)
- Código ✓ · Pendiente de llevar a Figma · Pedido de Felipe. Variante en fila del destacado de Memoria, más baja (235 px en desktop frente a 511 px): portada pequeña, título, descripción breve y "Ver PDF" / "Descargar". Agregada a `kit.html`, `ui-kit.md` y `responsive.md`. Se usa en Comunidades tras las cifras, con la portada de la memoria como provisoria `[foto por definir]` y descripción `[contenido por definir]`.

## 2026-12-17 · Sustentabilidad: se elimina ¿Qué nos hace sustentables?
- Código ✓ · Pedido de Felipe. La sección se quita; sus cifras (`stats--accent`) quedan justo bajo el título de Una salmonicultura moderna y responsable, seguidas del párrafo "Situamos la sustentabilidad…" (`t-body-l`, texto secundario) y luego la lista con foto. Espaciados de página: `.modern__stats` y `.modern__lead` (40/48 px; 48/64 px desde 1024, párrafo al 68 % del ancho).

## 2026-12-17 · Sustentabilidad: nuevo orden de secciones
- Código ✓ · Pedido de Felipe. Nuevo orden: Estrategia ABC · (¿Qué nos hace sustentables?, se mantiene por ahora) · Memoria · Una salmonicultura moderna y responsable · Comunidades · Proteína del futuro · Certificaciones y asociatividad · Transparencia y reportes · Preguntas frecuentes. Ajustes de unión: Una salmonicultura moderna entra con línea (`section--continued`) tras la Memoria; Proteína y Certificaciones quedan en una sola franja crema (Apertura al entrar en Proteína, Certificaciones unida sin línea y con el borde curvo al salir); Transparencia entra recta tras la curva y Preguntas frecuentes, con línea.

## 2026-12-16 · Publicación: versión en los enlaces de CSS y JS
- Código ✓ · Pedido de Felipe. Todas las páginas cargan `css/` y `js/` con `?v=20261216`, para que el navegador no use archivos antiguos guardados en caché tras publicar en GitHub Pages (el slider nuevo se veía sin estilos con el CSS anterior). En cada publicación se sube ese número.

## 2026-12-15 · Gobernanza: subtítulos desplegables en variante light
- Código ✓ · Pedido de Felipe. Nueva variante `.doc-years--light` (kit y `ui-kit.md`): el título de cada desplegable con título de sección pasa a Sora 300 (peso del Título 1) para distinguirse de los títulos "Gobierno Corporativo" y "Políticas y documentos". Se aplica a Directores, Principales ejecutivos y los tres grupos de documentos. De paso se corrige un error del cambio anterior: la última fila de cada grupo de documentos quedaba sin cerrar y los desplegables se anidaban (faltaban las líneas entre ellos).

## 2026-12-15 · Gobernanza: documentos de Gobierno Corporativo en desplegables
- Código ✓ · Pedido de Felipe. El panel queda con dos títulos grandes: "Gobierno Corporativo" (Directores y Principales ejecutivos, igual que antes) y "Políticas y documentos" (nombre confirmado por Felipe). Los tres grupos de documentos pasan a desplegables con título de sección, como Directores, con la cantidad de documentos al lado; parten abiertos. Nueva regla de espaciado `.page-group + .section-head` (64 px antes del segundo título).

## 2026-12-15 · Inversionistas: contorno en hover de los últimos documentos
- Código ✓ · Pedido de Felipe. Al pasar el mouse (o con foco en uno de sus enlaces) cada recuadro muestra un contorno delgado Navy 900 (`--border-thin`, `--color-border-brand`), con `--duration-fast` (estado de interacción Base de `motion.md`).

## 2026-12-15 · Inversionistas: últimos documentos en recuadros independientes
- Código ✓ · Pedido de Felipe. Las tres partes dejan de compartir el fondo crema: cada documento es su propio recuadro crema con `--radius-xl`, con la misma proporción (5/12, 4/12 y 3/12) y aire entre ellos; se quitan las líneas divisorias.

## 2026-12-15 · Inversionistas: últimos documentos del trimestre en tres partes
- Código ✓ · Pedido de Felipe. Bajo el hero de Inversionistas, la presentación de resultados se reemplaza por la nueva variante de `<results-release>` con tres documentos (`<a data-doc>`): Análisis razonado (la más ancha), Estados financieros y Memoria anual (la más angosta), en el mismo bloque crema y de alto parecido. Pesos de archivo `[MB por definir]`. La variante de una presentación sigue en el kit. Pendiente de llevar a Figma.

## 2026-12-15 · Nosotros: Personas como relato con slider
- Código ✓ · Pedido de Felipe: la versión con `.split--stats` no integraba bien título, cifras y slider, y se permite adaptar el slider en esta sección. Se retira `.split--stats` (kit, CSS y docs) y se crea `.slider-split`: desde 1024 px, a la izquierda título, bajada, cifras y controles del slider; a la derecha las fotos con texto, que se asoman solo hacia el borde derecho. Mobile y tablet, apilado. En `js/components.js` el avance automático observa la pista en vez del contenedor (el contenedor va con `display: contents` en esta variante); los demás sliders no cambian. Pendiente de llevar a Figma.

## 2026-12-15 · Sustentabilidad: Membresías pasa a Asociatividad
- Código ✓ · Pedido de Felipe. La sección se llama "Certificaciones y asociatividad" y la pestaña "Asociatividad". Quedan solo SalmonChile, Asociación de Salmonicultores de Magallanes, GSI y GSSI (salen DJSI y FAIRR). GSSI es nueva: logo del cliente en `assets/certs/gssi.png` y descripción de ejemplo marcada "(por definir)". También se actualiza la referencia a la sección en una respuesta de preguntas frecuentes (`js/faqs.js`). En `ui-kit.md` se quita de paso la mención a Operaciones sustentables (sección eliminada).

## 2026-12-15 · Sustentabilidad: sale Operaciones sustentables
- Código ✓ · Pedido de Felipe. Se elimina la sección (fondo de agua azul) entre Una salmonicultura moderna y Comunidades. Comunidades pasa a `section--joined` para que entre dos secciones blancas quede el aire de una sola (72 a 128 px), como en el inicio. Los componentes que usaba siguen en el kit.

## 2026-12-15 · Productos: pines del globo separados
- Código ✓ · Pedido de Felipe: los pines muy juntos se corren de su posición real para que se vean y se puedan tocar (al menos ~7° entre países). Movidos: Francia, Bélgica, Alemania, Polonia, Lituania, Tailandia, Vietnam, Malasia, Singapur, Hong Kong, Costa Rica, Panamá, Argentina y Uruguay. Regla para pines nuevos: dejar ese mismo espacio mínimo.

## 2026-12-15 · Productos: un pin por país en el globo de mercados
- Código ✓ · Pedido de Felipe (opción "un pin por país"). Los seis pines de región pasan a 33 pines, uno por país de destino según la lista del cliente: Estados Unidos, Canadá y México; Chile, Argentina, Brasil, Colombia, Ecuador, Paraguay, Perú, Uruguay y Venezuela; China, Japón, Corea del Sur, Taiwán, Hong Kong, Tailandia, Malasia, Singapur, Filipinas, Vietnam y Kazajistán; Alemania, Bélgica, Francia, Lituania, Polonia y Rusia; Costa Rica y Panamá; Australia; Israel. Cada pin mantiene su `data-region` para pintar la región; se agrega Medio Oriente (Israel) a las cajas de región en `js/components.js`. El pin de Rusia va en el oeste (Moscú), junto a Europa.

## 2026-12-14 · Ofertas por región: flecha blanca sobre coral
- Código ✓ · Pedido del cliente vía Felipe: nunca azul sobre coral. En el hover de `.offer-row` (Inicio › Trabaja con nosotros) la flecha del círculo Coral 400 pasa de Ink 900 a blanco (`--color-text-inverse`). Ojo: choca con CLAUDE.md §4 ("nunca texto blanco sobre coral", por contraste: blanco sobre Coral 400 ≈ 2,3:1); aquí es un ícono, no texto, y manda el pedido del cliente. Falta decidir si la regla vale también para el botón de acento (texto Ink 900 sobre Coral 400).

## 2026-12-14 · Inicio: menos espacio entre las cifras y Control en cada etapa
- Código ✓ · Pedido de Felipe. La segunda sección del inicio pasa a `section--joined` (sin espacio superior propio): entre ambas queda el aire de una sola sección (72 a 128 px según el ancho) en vez de dos.

## 2026-12-14 · Nosotros: Nos mueve el desarrollo de las personas
- Código ✓ · Pedido de Felipe. Título nuevo; los dos pilares (`.pillars`) y la cifra total (`.figure-total`) se reemplazan por dos cifras (`.stats`: +6.000 colaboradores y % de contratación local, por definir) y el slider con texto (`.photo-slider--story`) con tres fotos: Formación y desarrollo, Comité de Equidad de Género y Cross Check. Textos de ejemplo a partir de los temas que dio Felipe, marcados `[contenido por definir]`; fotos provisorias.

## 2026-12-14 · Nosotros: cifras en coral sobre crema
- Código ✓ · Pedido de Felipe. Las cinco cifras de Presentes en el sur de Chile (fondo crema) pasan de Navy 600 a Coral 500, como en la home. Segunda excepción acotada a la regla "sin coral sobre crema", en `tokens.css` (`.section--subtle .home-stats`); la regla sigue para el resto.

## 2026-12-14 · Nosotros: cifras de Presentes en el sur de Chile
- Código ✓ · Pedido de Felipe. Las cuatro cifras (regiones, comunas, localidades, centros de cultivo) se reemplazan por cinco: 40 años de trayectoria, 8 pisciculturas, 105 concesiones de agua de mar, 3 plantas de proceso y 3 marcas propias. Pasan a `.stats--five` (las cinco en una fila desde 1024 px, como en la home).

## 2026-12-14 · Sustentabilidad: sale Proyectos de alto estándar
- Código ✓ · Pedido de Felipe. Se elimina la sección (integración vertical `.journey--four`, que sigue en el kit). Preguntas frecuentes deja `section--continued`: ahora viene después del crema de Certificaciones y no lleva línea. Orden de la página actualizado en ui-kit.md.

## 2026-12-14 · Sustentabilidad: sección Comunidades
- Figma pendiente · Código ✓ · Pedido de Felipe, con sus textos. "Vinculación comunitaria" pasa a "Comunidades": bajada nueva, tres pilares con foto, título y texto (Educación, Vinculación comunitaria, Orgullo por el producto) con la nueva variante `.pillars--three` en kit.html (los tres en fila desde tablet), y debajo la frase "Estamos presentes y contribuimos al desarrollo de:" con las cifras 5 regiones, 22 comunas y 38 localidades. Sale la lista de tres ejes (`.value-list`). Fotos provisorias.

## 2026-12-14 · Tabla comparativa: ícono destacado en coral también sobre crema
- Código ✓ · Pedido de Felipe ("coral sobre crema sí está permitido"). En La proteína del futuro (fondo crema) el ícono del salmón vuelve a Coral 500: excepción acotada en `tokens.css` (`.section--subtle .data-table--compare .is-highlight .data-table__icon`). La regla general "sin coral sobre crema" del 2026-10-30 sigue vigente para el resto de los componentes hasta que Felipe confirme si se retira.

## 2026-12-14 · Sustentabilidad: el fondo crema pasa de Estrategia ABC a La proteína del futuro
- Código ✓ · Pedido de Felipe. Estrategia ABC queda en blanco y La proteína del futuro toma el fondo crema con apertura y arco inferior (`section--subtle section--open-in section--curve-bottom`). Ajustes de separación por el cambio: "¿Qué nos hace sustentables?" pasa a `section--continued` (línea, porque ahora sigue a otra sección blanca) y Una salmonicultura moderna deja `section--continued` (ya no lleva línea, viene después del crema). En crema, el ícono destacado de la tabla pasa a azul por la regla "sin coral sobre crema".

## 2026-12-14 · Lista con foto: títulos de vuelta en Sora 300
- Código ✓ · Pedido de Felipe (Sora 200 quedó demasiado delgada). Los títulos de `.media-switch` vuelven a Sora 300 (`--text-h1-weight`); se retira la excepción de Sora 200.

## 2026-12-14 · Lista con foto: títulos en Sora 200
- Código ✓ · Pedido de Felipe (Sora 300 se veía igual). Los títulos de `.media-switch` pasan a Sora 200 (`--text-display-light-weight`). Excepción a CLAUDE.md §2.6, que reserva Sora 200 para el Display destacado; avisado a Felipe.

## 2026-12-14 · Lista con foto: títulos más livianos
- Código ✓ · Pedido de Felipe. Los títulos de `.media-switch` bajan de Sora 500 (peso del Título 3) a Sora 300 (peso del Título 1, `--text-h1-weight`); mismo tamaño.

## 2026-12-14 · Lista con foto: números en coral (excepción AA)
- Código ✓ · Pedido de Felipe, avisado del conflicto con CLAUDE.md §4 (sin texto coral sobre fondos claros: Coral 500 sobre blanco ≈ 3:1, no cumple AA para texto chico). Los números 01–04 de `.media-switch` pasan a Coral 500 (`--color-bg-accent-hover`, el mismo de la flecha). Excepción acotada a este componente.

## 2026-12-14 · Una salmonicultura moderna: lista con foto
- Figma pendiente · Código ✓ · Decisión de Felipe (opción "Lista + foto" de tres propuestas), para no repetir el slider de Estrategia ABC. Nuevo componente `.media-switch` en kit.html: títulos numerados a la izquierda y la foto del activo a la derecha, que cambia con el mouse; en mobile, cada título con su foto. Nuevo patrón en motion.md; comportamiento en `initMediaSwitch` (`js/components.js`).

## 2026-12-14 · Inicio: Producir cuidando el sur de Chile sin fondo azul
- Código ✓ · Pedido de Felipe. La sección deja el fondo azul con textura de agua (y el arco del Horizonte): vuelve a ser una sección blanca con el slider de fotos. `.section--water` sigue en Inversionistas y Sustentabilidad.

## 2026-12-14 · Inicio: Producir cuidando el sur de Chile con slider de fotos
- Código ✓ · Pedido de Felipe. Las cuatro cifras de la sección se reemplazan por el slider con texto (`.photo-slider--story`, el mismo de Estrategia ABC) con cuatro iniciativas: Cross Check, Diving X, Multisea y Sala de Alimentación Remota (fotos y textos provisorios, `[contenido por definir]`). Se mantienen el título, la bajada y "Ir a Sustentabilidad".

## 2026-12-14 · Estrategia ABC: avanza solo, foto más alta y párrafo más chico
- Código ✓ · Pedido de Felipe. El slider con texto pasa a avanzar solo (se quita `data-autoplay="off"`). Foto más alta: 9:16 en mobile y 4:3 desde tablet (antes 4:5 y 16:9). Párrafo en Body (antes Body L) y Small en mobile; el degradado sube menos (hasta el 65 % de la foto).

## 2026-12-14 · Estrategia ABC: slider de fotos con texto
- Figma pendiente · Código ✓ · Pedido de Felipe (referente: slider de producto de Tesla). Las pestañas A/B/C (`.abc`) pasan a un slider de fotos grandes con título y párrafo sobre la foto: nueva variante `.photo-slider--story` en kit.html, sin avance automático (`data-autoplay="off"`). Textos nuevos de la bajada y de los tres pilares (C pasa a "Comunidad"). `.abc` queda en el kit sin uso.

## 2026-12-14 · Slider de fotos: tramo de la foto actual siempre marcado
- Código ✓ · Pedido de Felipe. Cuando el slider está detenido (flechas, tramos o deslizar) o en pausa (mouse o foco dentro), el tramo de la foto actual queda lleno en Coral 500; antes no quedaba ninguno marcado.

## 2026-12-14 · Slider de fotos: hasta el borde de la pantalla
- Código ✓ · Decisión de Felipe (opción 1 de tres propuestas). La pista del slider se extiende hasta los bordes de la ventana: cada foto se detiene alineada con el contenido y la que se asoma (siguiente o anterior) la corta el borde de la pantalla. Sale el degradado del borde (y la clase `.is-end`).

## 2026-12-14 · Slider de fotos: fundido en el borde derecho
- Código ✓ · Pedido de Felipe. La foto que se asoma ya no termina en un corte recto: se funde hacia el color de fondo en el borde derecho (máscara en `.photo-slider__track`). Al llegar a la última, la anterior se funde igual en el borde izquierdo. Ajuste: fundido más angosto (el último 5 % del ancho en mobile, 6 % en tablet y 7 % en desktop).

## 2026-12-14 · Una salmonicultura moderna: slider de fotos
- Figma pendiente · Código ✓ · Pedido de Felipe. Los cuatro pilares pasan a un slider de fotos grandes (`.photo-slider`, nuevo en kit.html): la siguiente se asoma, el título va sobre la foto con un degradado azul abajo y avanza solo, con tramos y flechas. Se retira la variante `.pillars--four`. Nuevo patrón de movimiento en motion.md; comportamiento en `initPhotoSlider` (`js/components.js`).

## 2026-12-14 · Sustentabilidad: Una salmonicultura moderna y responsable
- Figma pendiente · Código ✓ · Pedido de Felipe. Nueva sección después de La proteína del futuro, con cuatro pilares con foto: "Una operación eficiente y responsable" (alimentación remota), "Cuidamos a las personas que hacen la salmonicultura posible" (buzo Cross Check), "Integramos tecnología para cuidar los recursos naturales" (Multisea) y "La innovación al servicio de una salmonicultura resiliente" (maqueta de redes). Nueva variante `.pillars--four` (los cuatro en fila desde 1024 px, 2 y 2 en tablet). Fotos provisorias del prototipo [foto por definir].

## 2026-12-14 · Sustentabilidad: Estrategia ABC primero
- Código ✓ · Pedido de Felipe. La sección Estrategia ABC pasa a ser la primera de la página, justo después del hero. El resto mantiene su orden: intro con cifras, memoria integrada, transparencia y reportes, la proteína del futuro, operaciones, comunidades, certificaciones, proyectos y preguntas frecuentes.

## 2026-12-14 · Tabla comparativa: íconos por animal
- Figma pendiente · Código ✓ · Pedido de Felipe. En `.data-table--compare` cada alternativa lleva su ícono (40 px) sobre el nombre, con las columnas centradas: salmón en Coral 500 y pollo, cerdo y vacuno en gris. En mobile, ícono y nombre junto a cada valor. Ícono nuevo `i-pollo` en `js/layout.js`, dibujado en el estilo de los de salmón, cerdo y vacuno.

## 2026-12-14 · Sustentabilidad: La proteína del futuro con tabla comparativa
- Figma pendiente · Código ✓ · Pedido de Felipe. "La proteína del futuro" pasa justo después de Transparencia y reportes, con bajada nueva ("El salmón es una proteína nutritiva, rica y sustentable…") y una tabla que compara salmón, pollo, cerdo y vacuno en huella de carbono por 40 g de carne comestible, litros de agua por kg de proteína y porción comestible total. Nueva variante `.data-table--compare` (kit.html, ui-kit.md y responsive.md). Salen las tres cifras con íconos de huella de carbono (2,9 / 5,9 / 30) y su leyenda.

## 2026-12-14 · Sustentabilidad: Transparencia y reportes
- Código ✓ · Pedido de Felipe. Nueva sección "Transparencia y reportes" bajo la memoria, con la estructura de documentos de Inversionistas (buscador, filtros por año y tipo, lista por año): 21 memorias integradas/anuales (2007–2025), 5 reportes de sostenibilidad (2021–2025) y 5 políticas. Como ahí están todas las memorias, sale "Ver memorias anteriores" de la sección de la memoria. Se actualizan el buscador del sitio (reportes, políticas y memoria 2025 apuntan a la sección nueva), la descripción de la página y la pregunta frecuente sobre la memoria.

## 2026-12-14 · Sustentabilidad: sin línea sobre la memoria
- Código ✓ · Pedido de Felipe. La sección de la memoria pasa de `.section--continued` a `.section--joined`: sale la línea que quedaba bajo el cierre de las métricas; entre ambas queda solo el aire de una sección.

## 2026-12-14 · Sustentabilidad: solo la memoria más reciente
- Código ✓ · Pedido de Felipe. "Memoria integrada y documentos" pasa a "Memoria integrada": solo el acceso a la última memoria, con el bloque destacado de Centro de Resultados (`.annual-featured`), y "Ver memorias anteriores" a `centro-de-resultados.html#memoria-anual`. Bajada genérica, sin año. Ajuste de Felipe: sin textos sobre la portada (salen "Más reciente", el título y los datos); quedan la portada y los botones. Salen los acordeones de Reportes ESG y Políticas (y sus entradas en el buscador). Se ajustan la descripción de la página, la ficha de Sustentabilidad en el buscador y la pregunta frecuente sobre la memoria.

## 2026-12-14 · Sustentabilidad: portada de la memoria
- Código ✓ · Pedido de Felipe. En "Memoria integrada y documentos" (Sustentabilidad), bajo la bajada, va la portada de la memoria sobre el rectángulo redondeado, igual que en Centro de Resultados › Memoria anual (`.annual-featured__media` + `.annual-featured__cover`, `assets/img/memoria-2025.webp`). Para que coincida con la portada, la bajada y el documento pasan a la Memoria Integrada 2025 (abr 2026 · PDF 12,4 MB, como en Centro de Resultados), también en el buscador; sale "nuestra primera… correspondiente a 2024".

## 2026-12-14 · Inicio: sin ancla a Inversionistas; sustentabilidad en azul
- Código ✓ · Pedido de Felipe. Sale del inicio la sección "Conoce nuestro desempeño" (ancla a Inversionistas con último reporte y próximo evento). Su tratamiento de fondo pasa a "Producir cuidando el sur de Chile": sección azul con textura de agua, apertura al entrar y arco inferior (`.section--inverse.section--water`, `.section--open-in`, `.section--curve-bottom`). Sus cifras siguen la regla de sin coral sobre azul (Navy 300). `.ir-highlights` se mantiene en el kit.

## 2026-12-14 · Footer: sin Legislación
- Código ✓ · Pedido de Felipe. Sale "Legislación" del grupo Información del footer; quedan Preguntas Frecuentes y Canal de Denuncias. La página `legislacion.html` se mantiene, pero ya no tiene acceso desde el sitio.

## 2026-12-14 · Cifras: unidad chica
- Figma pendiente · Código ✓ · Pedido de Felipe. Nuevo `.stat__unit`: la unidad junto a la cifra va en Cifra S ("118 mil" en Inversionistas), para que "118 mil" no quede pegado a la cifra siguiente en la fila de cinco. Se agrega al kit junto con la muestra de `.stats--five`, que faltaba.

## 2026-12-14 · Cinco cifras en una sola fila
- Código ✓ · Pedido de Felipe. `.stats--five` (inicio e Inversionistas) pasa de 3 + 2 a las cinco en una fila desde 1024 px, con menos aire entre columnas (20 px a la derecha de cada cifra). Entre 1024 y 1279 px se mantiene la Cifra M. Mobile y tablet siguen con 2 por fila.

## 2026-12-14 · Inicio: cifras definitivas
- Código ✓ · Pedido de Felipe. Las cifras de Quiénes somos (inicio) pasan a cinco, con `.stats--five`: 40 años de trayectoria, +30 mercados, Top 1 exportador de salmón ahumado en Chile, Top 1 productor de porciones y Top 2 productor de salmón en Chile. Salen 34 años, +3.500 colaboradores, 30+ países de destino y 100% integración vertical.

## 2026-12-14 · Menú: sin grupo Portales
- Código ✓ · Pedido de Felipe. Sale el grupo "Portales" de la franja inferior del menú (Portal Proveedores ya está en "La compañía"; Diving X se agrega cuando esté listo). En la franja quedan Recursos, el idioma (mobile y tablet) y las redes sociales.

## 2026-12-14 · Menú: vuelve el grupo Portales
- Código ✓ · Corrección de Felipe. La salida de Diving X y Portal Proveedores era solo para la barra utilitaria del header. En la franja inferior del menú vuelve "Portales" (Portal Proveedores y Diving X), como antes. Portal Proveedores sigue también en "La compañía".

## 2026-12-14 · Header: sin lupa en la barra utilitaria
- Figma pendiente · Código ✓ · Pedido de Felipe. Sale el ícono del buscador de la barra utilitaria (desktop): quedan Contacto, Noticias y ES/EN. En desktop se busca desde el campo del menú hamburguesa; en mobile y tablet se mantiene la lupa junto a la hamburguesa.

## 2026-12-14 · Header y menú: nueva estructura de enlaces
- Figma pendiente · Código ✓ · Pedido de Felipe. Barra utilitaria del header (desktop): quedan solo Contacto, Noticias y el switch ES/EN (más el ícono del buscador); salen Portal Proveedores y Diving X. Menú hamburguesa: Portal Proveedores pasa a "La compañía" (Nosotros, Trabaja con Nosotros, Portal Proveedores, Noticias); "Negocio" sigue igual. El grupo "Portales" de la franja inferior queda sin enlaces y no se muestra; Recursos se mantiene. Diving X se agregará cuando esté listo (`MENU_PORTALS` / `UTILITY` en `js/layout.js`).

## 2026-12-14 · Menú: noticia destacada nueva
- Código ✓ · Pedido de Felipe. La noticia destacada del menú hamburguesa (`FEATURED` en `js/layout.js`) pasa a "Multi X reduce 78% su accidentabilidad y cumple tres años sin accidentes graves ni fatales" (septiembre de 2026), con su foto y enlace al detalle (`noticia.html?id=accidentabilidad`). Antes: término de contingencia en Taraba 7 y 8.

## 2026-12-14 · Textura de agua en todas las secciones azules
- Código ✓ · Pedido de Felipe. La textura de agua del inicio (`.section--water`) se aplica también a las demás secciones azules: Inversionistas › Documentos y eventos y Sustentabilidad › Operaciones (y la muestra de sección oscura del kit). El catálogo de Productos mantiene su foto de mesa.

## 2026-12-14 · Integración vertical: cinco pasos
- Código ✓ · Pedido de Felipe. El bloque `<vertical-integration>` (Productos e inicio) pasa a cinco pasos: 01 Genética y reproducción, 02 Agua dulce, 03 Agua de mar, 04 Procesos y 05 Distribución y venta. Sale Cosecha (y su foto). Nueva variante `.journey--five`: los cinco en una fila desde tablet. Las descripciones de cada paso siguen [contenido por definir].

## 2026-12-14 · Mercados: cifras con el + adelante
- Código ✓ · Pedido de Felipe. En las cifras de Mercados (Productos) el "+" va siempre antes del número, en las tres: +30, +400 y +90 mil (antes "30+" y "90 mil"). Se quita el marcador [contenido por definir] de sus textos.

## 2026-12-14 · Globo de mercados: sin oficinas y giro más rápido
- Código ✓ · Pedido de Felipe. En el globo de Productos se quitan los puntos de las oficinas comerciales (Puerto Montt, Miami y Shanghái) y su ítem en la leyenda: las oficinas quedan solo como texto a la derecha. La rotación pasa de una vuelta cada ~3 minutos a una cada ~25 segundos (`js/components.js`; se probó antes a 1,5 minutos y a 40 segundos).

## 2026-12-14 · Subpáginas de Inversionistas sin bajadas
- Código ✓ · Pedido de Felipe. En Centro de Resultados, Gobernanza, Calendario y Eventos, Acción y Contacto Inversionistas se quitan las bajadas bajo el título de la página y bajo los títulos de sección (quedan solo los títulos). En el contacto IR se mantiene "Para consultas de accionistas, analistas e inversionistas." y se le quita el marcador [contenido por definir] (Inversionistas, Contacto Inversionistas y Contacto).

## 2026-12-14 · Inversionistas: textos del cliente
- Código ✓ · Contenido entregado por el cliente ("Contenido Pagina Inversionistas (General).docx"):
  - Intro: título "Relación con Inversionistas" y texto introductorio.
  - Cinco métricas: 40 años de trayectoria, +35 países de destino, Top 1 exportador de salmón ahumado en Chile, 118 mil toneladas WFE cosechadas (2025) y 871 MMUSD en ventas (2025). Por pedido de Felipe no se agrega "Top 2 · Exportador de Salmón Atlántico en Chile". Las unidades largas ("ton WFE", "MMUSD") pasan a la descripción para que la cifra quepa. Nueva variante `.stats--five`.
  - Descripción de la compañía: los dos párrafos del documento. El título no vino en el documento ("xxxxx"): se mantiene "Una compañía integrada del sur de Chile".
  - Contacto IR: Pedro S. Castillo Cubas, Head de Investor Relations, pcastillo@multi-xsalmon.com; sin teléfono (vino "NA"). También en Contacto (pestaña Inversionistas) y Contacto Inversionistas.
  - Preguntas frecuentes de Inversionistas (`js/faqs.js`, también en Preguntas frecuentes): las 6 del documento, con los "link" convertidos en enlaces a cada sección.

## 2026-11-27 · Productos › Catálogo: mesa de fondo y plato a la derecha
- Código ✓ · Pedido de Felipe, con las imágenes entregadas por separado (`fondo-mesa.jpg` y `plato-tataki.png`, pasadas a WebP). La sección del catálogo cambia el fondo azul liso por la mesa de madera (`.section--table`, con velo Navy 950 desde el lado del texto para la lectura) y la imagen del catálogo sobre el círculo por el plato recortado a la derecha (vista `data-variant="plate"`, `.catalog-cta__plate`). Texto y botón "Descargar catálogo" se mantienen. Se quita el arco del Horizonte de esta sección: con la foto de fondo, termina en recto.

## 2026-11-27 · Accesos de tarjetas y filas: hover en coral
- Código ✓ · Pedido de Felipe, como estándar sobre fondos claros. Los accesos con flecha que se activan con el hover de toda una tarjeta o fila pasan, como el botón terciario, a texto, subrayado y flecha en Coral 500, también sobre crema (token nuevo `--color-text-link-hover`: Coral 500 sobre blanco y crema, Navy 100 sobre azul; el terciario también lo usa, así que su hover sobre crema deja de ser Navy 600): "Ver noticia" (inicio y Noticias), el acceso de las filas de ofertas y del buscador (`.job-row__more`) y "Ver perfil" de personas (`.person__more`). Misma excepción a AA del terciario.

## 2026-11-27 · Integración vertical (inicio y Productos): fotos definitivas de los pasos
- Código ✓ · Fotos entregadas por Felipe para los seis pasos de `<vertical-integration>` (genética, agua dulce, centros de mar, cosecha, proceso, venta y distribución), pasadas a WebP de 800 × 800 (`assets/img/paso-01-genetica.webp` … `paso-06-distribucion.webp`). Se ven en el inicio y en Productos. Los recorridos de Nosotros y Sustentabilidad no cambian. Se quitan los videos provisorios de este bloque: el paso activo muestra su foto en color (los inactivos, con el tinte azul).

## 2026-11-27 · Home › Your salmon solution partner: plato en lugar de foto con video
- Código ✓ · Pedido de Felipe. La foto del trabajador con el salmón y su video en hover se reemplazan por la imagen del plato entregada por Felipe (`plato-2.png`, recortada y pasada a `assets/img/plato.webp`, 1200 px). Va sola, sin rectángulo ni mano, con la nueva pieza `.cutout-photo` (también en el kit). La foto con video queda en el kit, sin uso en páginas.

## 2026-11-27 · Inicio › Inversionistas: fondo con textura de agua
- Código ✓ · Pedido de Felipe. La sección "Conoce nuestro desempeño" del inicio cambia el Navy 950 liso por la foto de agua entregada por Felipe (`assets/img/fondo-conoce.jpg`), con la nueva variante `.section--water`. Abajo se funde con el Navy 950 para que el arco que la cierra no muestre corte.

## 2026-11-27 · Inicio: integración vertical después de "Conoce Multi X"
- Código ✓ · Pedido de Felipe. El módulo de integración vertical de Productos ("Control en cada etapa, calidad en cada producto", seis pasos) se agrega al inicio, después de la sección "Una salmonera del sur de Chile". Como ahora se repite en dos páginas, pasa a ser el Web Component `<vertical-integration>` en `js/layout.js` (regla de bloques repetidos); Productos usa el mismo componente, sin cambios visibles.

## 2026-11-27 · Estrategia ABC: foto en lugar de cifras
- Código ✓ · Pedido de Felipe. En la Estrategia ABC (Sustentabilidad) se quitan las metas con cifras de cada pilar y en su lugar va una foto en rectángulo 16:9 con bordes redondeados (`.abc__media`), a la derecha en desktop y bajo el texto en mobile. Fotos provisorias del sitio [foto por definir]: centros de mar (Animal), agua dulce (Biósfera) y planta de proceso (Comunidades). Kit actualizado.

## 2026-11-27 · Gobernanza: sin sección Políticas
- Código ✓ · Pedido de Felipe. Se elimina la sección Políticas de Gobernanza (pestaña y panel). También salen del buscador del sitio la página y sus 9 documentos (`js/busqueda.js`), y se quita la mención a las políticas en la descripción y la bajada de la página. El ejemplo de resultado del buscador en el kit pasa a "Políticas de sustentabilidad". Las políticas de Sustentabilidad no cambian.

## 2026-11-27 · Nosotros: etiqueta "Valores" en coral
- Código ✓ · Pedido de Felipe. Sobre la lista de valores de Nosotros se agrega la etiqueta "Valores" (Etiqueta, Coral 500 con `--color-text-figure-accent`; nueva pieza `.value-group__label`, también en el kit). Excepción a "sin texto coral sobre claro" y a AA (3,1:1 sobre blanco), aprobada por Felipe.

## 2026-11-27 · Menú principal: acceso a Nosotros
- Código ✓ · Pedido de Felipe. En la fila principal del header (desktop, `js/layout.js`) se agrega "Nosotros" antes de Productos. En nosotros.html queda marcado como activo (`current="nosotros"`). En mobile y tablet sigue en el menú hamburguesa, como antes.

## 2026-11-27 · Integración vertical: número o año en coral
- Código ✓ · Pedido de Felipe. En el componente de recorrido (`.journey`), el número o año bajo cada foto pasa a coral corporativo (Coral 500, `--color-text-figure-accent`) en todas sus instancias: años de Nuestra historia (Nosotros), pasos 01–06 de Productos y Proyectos de Sustentabilidad. Se mantiene el atenuado de los pasos inactivos. Excepción a AA (Etiqueta de 11 px en coral: 3,1:1 sobre blanco, 2,86:1 sobre crema), aprobada por Felipe.

## 2026-11-27 · Mercados: sin botón Contacto y oficina en Shanghái
- Código ✓ · Pedido de Felipe. En Mercados y oficinas (Productos) se quita el botón "Contacto" junto a las oficinas y se agrega la oficina comercial de Shanghái, China, en la lista y como punto de oficina en el globo. El ancla `#oficinas` de Contacto se mantiene.

## 2026-11-27 · Nuestras marcas: vuelve la interacción de hover
- Código ✓ · Pedido de Felipe. Se deja la forma rectangular, pero vuelve la interacción anterior: en reposo solo el contorno y el logo en color, centrado; con hover o foco, el video rellena el rectángulo desde el centro, el logo pasa a blanco y aparece "Ir al sitio" bajo el logo. Reemplaza al video siempre visible del 2026-11-23. Título a la izquierda y `.section--spacious` se mantienen.

## 2026-11-23 · Mercados: cifras en coral
- Figma pendiente · Código ✓ · Pedido de Felipe. Las cifras de Mercados y oficinas (Productos: 30+, +400, 90 mil) pasan de Navy 900 a coral corporativo (Coral 500), aunque la sección es crema: excepción a "sin coral sobre crema" y a AA (2,86:1), como las demás cifras destacadas. Token nuevo `--color-text-figure-accent` (Coral 500, no se reasigna en crema ni en azul).

## 2026-11-23 · Integración vertical (mobile): sin flechas
- Código ✓ · Pedido de Felipe, solo mobile. En el recorrido (`.journey`: Productos, Nosotros › Historia, Sustentabilidad › Proyectos) se quitan las flechas bajo el carrusel: se recorre con swipe. Tablet y desktop las mantienen.

## 2026-11-23 · Integración vertical: fotos en vertical 4:5
- Código ✓ · Pedido de Felipe. En el recorrido (`.journey`: Productos, Nosotros › Historia, Sustentabilidad › Proyectos) las fotos de los pasos pasan de 16:9 a vertical 4:5, porque quedaban muy pequeñas. Alternativa a probar: cuadrado (1:1).

## 2026-11-23 · Home › Productos (mobile): foto junto al texto
- Código ✓ · Pedido de Felipe, solo mobile. En "Your salmon solution partner", la foto con video queda más cerca del texto: margen superior de 80 a 48 px (lo justo para la figura que sobresale) y sin el margen inferior del encabezado. Tablet y desktop no cambian.

## 2026-11-23 · Sub-menú de sección: activa en negrita, inactivas más claras
- Figma pendiente · Código ✓ · Pedido de Felipe. En el sub-menú de pestañas de las páginas de Inversionistas (`.page-tabs.is-bar`: Centro de Resultados, Gobernanza, Acción), la pestaña activa pasa a Manrope 700 (token nuevo `--text-ui-tab-selected-weight`) y las inactivas de Ink 600 a Ink 500 (`--color-text-tertiary`, 4,6:1, pasa AA). Para que no salten al cambiar, cada pestaña reserva el ancho de su texto en negrita (`data-text`, lo agrega components.js).

## 2026-11-23 · Acordeón de años: año más grueso y en coral
- Figma pendiente · Código ✓ · Pedido de Felipe. En el acordeón de documentos por año (`.doc-years`: Centro de Resultados, Gobernanza y Sustentabilidad), el año pasa a Sora 500 (`--text-figure-regular-weight` de 400 a 500) y a coral corporativo (Coral 500, misma excepción a AA que las cifras destacadas; sobre crema y azul, Navy por las reglas sin coral). Abierto o cerrado, mismo color.

## 2026-11-23 · Nuestras marcas: más aire arriba y abajo
- Código ✓ · Pedido de Felipe. Nueva variante `.section--spacious` (1,5 × `--layout-section-gap` arriba y abajo) aplicada a Nuestras marcas, que quedaba pegada al arco de Mercados y al catálogo.

## 2026-11-23 · Nuestras marcas: video siempre visible y título a la izquierda
- Código ✓ · Pedido de Felipe. En Nuestras marcas (Productos) el video de cada marca se ve de inmediato, sin el estado previo con contorno y logo en color: llena el rectángulo y se reproduce en loop mientras el bloque está a la vista (`[data-inview-video]`), con velo Navy 950 y logo e "Ir al sitio" en blanco. Hover o foco: subrayado en "Ir al sitio" y leve acercamiento del video. Sin contorno.
- Código ✓ · El título "Nuestras marcas" vuelve a la izquierda; se retira la variante `.section-head--center` (ya no tiene usos).

## 2026-11-23 · Productos: acceso a las oficinas en Contacto
- Código ✓ · Pedido de Felipe. En Mercados y oficinas (Productos), bajo "Oficinas comerciales", se agrega el botón terciario "Contacto", a la derecha de las oficinas y con su mismo tamaño de texto (Pequeño), que lleva a `contacto.html#oficinas` (la sección de oficinas de Contacto recibe el ancla `id="oficinas"`).

## 2026-11-23 · Etiquetas de regiones con contorno
- Código ✓ · Pedido de Felipe. Las etiquetas de regiones de la compañía integrada (`.company-visual__tag`) llevan un contorno delgado (`--border-thin`, `--color-border-default`) para separarse del fondo blanco cuando quedan fuera del rectángulo de la foto.

## 2026-11-23 · Fotos y videos: de círculo a rectángulo 16:9 redondeado
- Código ✓ · Pedido de Felipe. Todas las formas redondas con foto o video pasan a un rectángulo horizontal 16:9 con bordes `--radius-xl`: foto con video del home (Your salmon solution partner), compañía integrada (home, Inversionistas, Nosotros, Proveedores; las regiones se reubican sobre los bordes), soluciones en pasos (Productos), integración vertical (Productos, Nosotros › Historia, Sustentabilidad › Proyectos), Nuestras marcas (Productos, con contorno) y relato vertical (kit). Al abrir el video el rectángulo crece un 5 % (antes 15 %) y el video se abre del centro a los bordes (clip-path `inset`). El indicador con la mano va en la esquina inferior derecha.
- Código ✓ · Nueva foto recortada del home (`assets/img/home-productos.webp`, entregada por Felipe): rectángulo recortado a 16:9 (502 × 282) con la figura que sobresale por arriba. El archivo original mide 514 px de ancho: se ve blando en pantallas retina; conviene pedirlo al doble.
- Sin cambio: los círculos sin foto (globo, fondo del catálogo, indicadores, puntos).

## 2026-11-23 · Cifras sin líneas verticales
- Código ✓ · Pedido de Felipe. En los bloques de cifras (`.stats`, `.stats--accent` y `.stats--three`: inicio, Inversionistas, Nosotros y Sustentabilidad) se quitan los divisores verticales entre cifras; quedan solo las líneas horizontales. También en las cifras de Mercados (`.markets__stat`, Productos): en fila desde tablet ya sin divisores verticales; en mobile siguen las líneas horizontales entre ellas.

## 2026-11-23 · Círculo con video: mano en lugar de play y acceso fuera del círculo
- Código ✓ · Pedido de Felipe. En el círculo con video (home › Productos), el indicador deja el play y pasa a una mano tipo cursor (ícono nuevo `i-hand`, dibujado en el estilo del kit y pendiente de Figma), para indicar que hay que pasar el mouse para ver el video. Se quita el botón "Ver productos" que aparecía dentro del círculo (`.media-circle__cta`) y queda fuera, como botón terciario bajo la descripción, igual que en el resto de las secciones. Kit actualizado.

## 2026-11-23 · Botón terciario: hover todo en coral
- Código ✓ · Pedido de Felipe. En el hover del botón terciario, el texto y el subrayado pasan al color de la flecha: Coral 500 sobre fondos claros (Navy 600 sobre crema y Navy 100 sobre azul, por las reglas sin coral sobre crema ni sobre azul). Excepción a AA aprobada por Felipe: Coral 500 como texto sobre blanco da 3,1:1, solo en este estado hover. El terciario blanco sobre oscuro no cambia.

## 2026-11-23 · Recorrido: pasos inactivos con tinte azul
- Código ✓ · Pedido de Felipe. En el componente de recorrido (`.journey`: Del cultivo a la mesa en Productos, Nuestra historia en Nosotros y Proyectos en Sustentabilidad) las fotos de los pasos inactivos dejan el blanco y negro: llevan un tinte azul suave (capa Navy 900 en modo color al 50 % sobre la foto en gris y al 50 %). Con el hover o al activarse vuelven al color.

## 2026-11-23 · Botón de acento sobre oscuro: blanco
- Figma pendiente · Código ✓ · Pedido de Felipe. Sobre fondos oscuros, foto o video (hero y `.on-dark`), el botón de acento deja el coral y pasa a blanco con texto Navy 900; hover Navy 100, igual que el botón claro. Afecta al botón comercial "Contactar al equipo comercial" del hero de Productos. Tokens nuevos `--color-bg-accent-on-dark`, `--color-bg-accent-on-dark-hover` y `--color-text-on-accent-dark`. Sobre fondos claros el botón de acento sigue en coral.

## 2026-11-23 · Nuestras marcas: título centrado (única excepción)
- Código ✓ · Pedido de Felipe. Vuelve la variante `.section-head--center`, solo para el título "Nuestras marcas" de Productos, sobre los dos círculos. El resto de los títulos sigue a la izquierda.

## 2026-11-23 · Accesos al final de sección a la izquierda
- Código ✓ · Pedido de Felipe (todo alineado a la izquierda). `.home-cta` deja de centrar su botón: "Ir a Sustentabilidad" en el inicio e "Ir a Directorio y Ejecutivos" en Nosotros quedan a la izquierda.

## 2026-11-23 · Sin Coral 600: el acento sobre claro pasa a Navy 600
- Figma pendiente · Código ✓ · Pedido de Felipe. Se retira el Coral 600 (#C44545) del kit. `--color-text-accent` y `--color-border-accent` pasan a Navy 600 (#245684; 7,7:1 sobre blanco, 7,1:1 sobre Offwhite, 6,5:1 sobre Navy 100): etiquetas de Inversionistas (destacados, comunicados, memoria anual), mes de las fechas, número activo de las etapas, números de la lista de valores, cargo en la ficha de persona, badge de acento y `.c-accent`. El coral corporativo (Coral 500) y el Coral 400 del botón de acento no cambian. CLAUDE.md §4, `ui-kit.md` y `kit.html` actualizados.

## 2026-11-23 · Título 2 y Título 3 un nivel más gruesos
- Figma pendiente · Código ✓ · Pedido de Felipe. `--text-h2-weight` pasa de 300 a 400 y `--text-h3-weight` de 400 a 500, en todos los títulos del sitio que usan esos estilos.
- Código ✓ · Se carga Sora 500 en todas las páginas para el Título 3. CLAUDE.md 2.6 y la ficha de tipografía de `ui-kit.md` actualizados por decisión de Felipe.

## 2026-11-23 · Hero del inicio: salmón a la derecha y en blanco
- Código ✓ · Pedido de Felipe. El salmón vuelve a la derecha de "el futuro / el mundo" (como antes de ir sobre la frase) y queda todo en blanco: la cola deja el coral (`css/pruebas.css`, `index.html`).

## 2026-11-20 · Productos: sin GLOBALG.A.P.
- Código ✓ · Pedido de Felipe. Se quita la certificación GLOBALG.A.P. de Productos: no venía en el documento de contenidos porque ya no va. Quedan siete. También sale de Sustentabilidad (Certificaciones) y de las preguntas frecuentes de Productos (5) y Sustentabilidad, para que las certificaciones coincidan en todo el sitio.

## 2026-11-20 · Botón terciario: hover más evidente
- Figma pendiente · Código ✓ · Decisión de Felipe. Sobre fondos claros, el hover del botón terciario pasa de cambiar a Navy 600 (casi imperceptible) a mostrar un subrayado delgado bajo el texto, que se mantiene en Navy 900; la flecha sigue pasando a coral y avanzando. Igual en "Ver noticia" de las notas. Ajuste de Felipe: el subrayado también en fondos oscuros (el texto mantiene su color), incluido el terciario blanco.

## 2026-11-20 · Hero del inicio: salmón completo junto a la frase
- Código ✓ · Pedido del cliente vía Felipe. En "Alimentando el futuro / Cuidando el mundo", el ícono pasa de la cabeza sola (chevrón con ojo) al salmón completo de la marca: la "X›" del logo, con la X en coral y la cabeza en el color del texto, con los trazados del logo oficial. Alto igual al de la letra más alta de la frase (0,74 em). Ajuste de Felipe: el salmón va sobre la frase, al centro, y queda fijo mientras cambia la frase (`css/pruebas.css`).

## 2026-11-20 · Menú: sin línea junto a la noticia destacada
- Figma pendiente · Código ✓ · Pedido de Felipe. Se quita la línea vertical que separaba la noticia destacada de los accesos en el menú abierto; queda solo el aire.

## 2026-11-20 · Títulos y bajadas siempre a la izquierda
- Código ✓ · Decisión de Felipe (pedido del cliente). Se retira la variante centrada del encabezado de sección (`.section-head--center`); los cuatro encabezados que la usaban (Inicio › Producir cuidando el sur de Chile; Nosotros › Nuestra gente y Directorio y equipo ejecutivo; Productos › Nuestras marcas) quedan alineados a la izquierda. Los elementos propios de cada sección no cambian. También Legislación: título y textos del ingreso a la izquierda dentro de su columna centrada.

## 2026-11-20 · Mercados por región en el globo
- Código ✓ · Pedido de Felipe. El globo de Productos deja los mercados por país y marca las seis regiones del documento del cliente (Norteamérica, Centroamérica, Sudamérica, Europa, Asia y Oceanía): sus puntos de tierra pasan a Navy 900 y cada una tiene un pin con su nombre. Leyenda: "Mercados de destino", con el punto Navy lleno (pedido de Felipe). La bajada de Mercados ocupa el mismo ancho que el título.

## 2026-11-20 · Productos: contenido final del cliente
- Código ✓ · Documento "Contenido Página Productos". Aplicado tal cual: hero ("Tu socio estratégico / en salmón" y texto), Soluciones (título, nombres y textos), Mercados (título y texto; oficinas: Puerto Montt y Miami, sale Santiago del módulo y del globo), descripción del catálogo, título e introducción del relato (los capítulos siguen [por definir]), textos de certificaciones (también en Sustentabilidad; GLOBALG.A.P. mantiene su texto por decisión de Felipe; MSC pasa a "Cadena de custodia"), contacto comercial (Fernando Pérez, también en Contacto › Comercial) y las 8 preguntas frecuentes (`js/faqs.js`). Se mantienen marcadas las cifras de Mercados (no vienen en el documento). `<ir-contact>` suma la dirección opcional (`address`, ícono nuevo `i-pin`).

## 2026-11-12 · Nuestra historia con el componente de Del cultivo a la mesa
- Código ✓ · Pedido de Felipe. En Nosotros, la línea de tiempo (`.chain--timeline`) pasa al componente `[data-journey]` con un hito por año (el número es el año), en la variante nueva `.journey--eight`: carrusel hasta 1279 px y ocho en fila desde 1280 px (antes los títulos no caben). Fotos y videos de ejemplo [por definir]. La línea de tiempo `.chain--timeline` ya no se usa en ninguna página.

## 2026-11-12 · Sustentabilidad: certificaciones y membresías con logos y textos reales
- Código ✓ · Pedido de Felipe. Las ocho certificaciones y las cinco membresías (DJSI, Salmonicultores Magallanes, SalmonChile, GSI y FAIRR) de Sustentabilidad llevan los logos originales (`assets/certs/`) y los textos del modal "Ver detalle" del sitio actual, igual que en Productos. Ya no queda ningún `logo-prueba.png` en esas páginas.

## 2026-11-12 · Productos: certificaciones con logos y textos reales
- Código ✓ · Pedido de Felipe. Las certificaciones de Productos pasan a las ocho del sitio actual (BAP, ASC, MSC, ISO 9001/14001/45001, GLOBALG.A.P., IFS, BRCGS y Kosher), con sus logos originales (`assets/certs/`) y los textos del modal "Ver detalle" de multi-xsalmon.com/sustentabilidad. Salen HACCP y Halal, que no están en el sitio actual.

## 2026-11-12 · Proyectos de alto estándar con el componente de Del cultivo a la mesa
- Código ✓ · Pedido de Felipe. En Sustentabilidad, Proyectos de alto estándar deja los pilares con foto y pasa al componente `[data-journey]` de Productos (círculos con foto que reproducen video en el activo, avance automático, flechas y texto debajo), con la variante nueva `.journey--four` (cuatro columnas desde tablet). Fotos y videos de ejemplo [por definir].

## 2026-11-12 · Íconos en La proteína del futuro
- Figma pendiente · Código ✓ · Pedido de Felipe. Tres íconos de línea nuevos (`i-salmon`, `i-cerdo`, `i-vacuno`, en `js/layout.js`) sobre las cifras de huella de carbono de Sustentabilidad, con la clase nueva `.stat__icon` (40 px). Ajuste de Felipe: siluetas de perfil sin caras (menos infantiles) y en coral (Coral 500, elemento gráfico). En kit.html, junto a los demás íconos representativos.

## 2026-11-10 · Legislación: acceso exclusivo
- Figma pendiente · Código ✓ · Pedido de Felipe. Página nueva `legislacion.html` (solo el ingreso, `.login`, nuevo en kit.html) con correo corporativo, "Acceder" y ayuda del equipo legal. "Legislación" del footer enlaza a la página nueva. Ajuste por pedido de Felipe: menos aire sobre el ingreso (sin relleno propio y la sección parte con `--space-48` arriba).

## 2026-11-10 · Preguntas frecuentes en una sola fuente
- Código ✓ · Decisión de Felipe. Las 19 preguntas del sitio pasan a `js/faqs.js` (`window.MX_FAQS`, por tema) y se arman con `initFaqs` (`js/components.js`) en Preguntas frecuentes, Inversionistas, Productos, Sustentabilidad y Portal Proveedores (`data-faq="tema"`). Ya no hay preguntas copiadas en el HTML. Sustentabilidad: "En esta página" pasa a "En Sustentabilidad" (mismo texto en ambos lugares).

## 2026-11-10 · Página Preguntas frecuentes
- Código ✓ · Pedido de Felipe. Página nueva `preguntas-frecuentes.html` con las 19 preguntas frecuentes del sitio en cinco pestañas por tema (Inversionistas, Productos, Sustentabilidad, Proveedores y Canal de denuncias). Reutiliza las pestañas, `.ct-panel` y `.faq` del kit. "Preguntas Frecuentes" del footer y del menú enlaza a la página nueva. Las preguntas quedan copiadas (cada página mantiene las suyas).

## 2026-11-10 · Contacto sin encabezado de página
- Código ✓ · Pedido de Felipe. Se quita el encabezado crema (migas, "Contacto" y bajada) por redundante; la página parte en Contactos directos y el Título 1 queda oculto para lectores de pantalla.

## 2026-11-10 · Correo general: fuera del footer, en Contacto
- Código ✓ · Pedido de Felipe. Se quita contacto@multi-x.cl del footer (todas las páginas) y del pie de Oficinas. Pasa a la pestaña "Contacto general", la primera de Contacto › Contactos directos (`<ir-contact label="Contacto general">`).

## 2026-11-10 · Contacto: Inversionistas y Comercial en pestañas
- Código ✓ · Pedido de Felipe. Los dos contactos directos pasan a una sola sección "Contactos directos" con pestañas del kit (`.ct-panel`).

## 2026-11-10 · Página Contacto
- Figma pendiente · Código ✓ · Página nueva `contacto.html` según el diagrama de Felipe: contactos de Inversionistas y Comercial (`<ir-contact>`), accesos a formularios y canales (`.value-list--row` con cuatro íconos de línea; tres nuevos: `i-mensaje`, `i-registro`, `i-escudo`) y oficinas con los datos del footer (Web Component nuevo `<site-offices>` en `js/layout.js`, en kit.html). "Contacto" de la barra utilitaria y del menú enlaza a la página nueva.

## 2026-11-10 · Canal de Denuncias del menú como enlace externo
- Código ✓ · Pedido de Felipe. En el menú (desktop y mobile), Canal de Denuncias lleva al canal externo (el mismo del Portal Proveedores), en pestaña nueva y con el ícono de enlace externo, como Diving X.

## 2026-11-10 · Botones del hero a ancho completo y documentos de proveedores en slider (mobile)
- Código ✓ · Pedido de Felipe. En mobile, todo botón dentro del hero ocupa el ancho completo (regla general: Portal Proveedores y el botón comercial coral de Productos). Documentos y políticas del Portal Proveedores pasa a slider horizontal en mobile (`.doc-list--slider`, nuevo en kit.html).

## 2026-11-10 · Chips de un valor como selector desplegable en mobile
- Código ✓ · Pedido de Felipe. En mobile, todo grupo `.job-chips` (regiones de Ofertas destacadas, tipo de contenido del buscador) pasa a un selector desplegable, el mismo de las pestañas (`initChipSelect` en `js/components.js`). Desde tablet siguen los chips. Se retira la fila deslizable de chips del buscador en mobile.

## 2026-11-10 · Oportunidades por área en slider (mobile)
- Código ✓ · Pedido de Felipe. En mobile, `.value-list--row` pasa de apilada a slider horizontal con scroll-snap (una pieza al 85 % y parte de la siguiente), como las noticias. Tablet y desktop sin cambios.

## 2026-11-10 · Enlace subrayado en las casillas (Políticas de Privacidad)
- Figma pendiente · Código ✓ · Pedido de Felipe. Los enlaces dentro del texto de una casilla (`.checkbox a`) van subrayados, para que se entienda que se pueden abrir: "Políticas de Privacidad" en la postulación, el contacto de proveedores y el registro de proveedores. Ejemplo en kit.html.

## 2026-11-10 · Regístrate como proveedor con la composición de video de Inversionistas
- Código ✓ · Pedido de Felipe. El módulo usa la composición de Compañía integrada (`.company` + `.company-visual`: círculo con video y regiones de operación) en lugar de la foto. Se retira `.cta-media` del kit y de components.css (ya no lo usa ninguna página).

## 2026-11-10 · Portal Proveedores: sin "Ir al portal" y preguntas del canal de denuncias
- Código ✓ · Pedido de Felipe. Se quita "Ir al portal" del hero. La pestaña Canal de denuncias suma cuatro preguntas frecuentes a la derecha (`.faq`) [contenido por definir].

## 2026-11-10 · Regístrate como proveedor con foto
- Figma pendiente · Código ✓ · Pedido de Felipe. El módulo pasa a un llamado con foto (`.cta-media`, nuevo en kit.html): texto y botón a la izquierda y foto a la derecha desde 1024 px (arriba en mobile). Foto de ejemplo `foto-distribucion.jpg` [foto por definir].

## 2026-11-10 · Portal Proveedores y registro de proveedores
- Figma pendiente · Código ✓ · Páginas nuevas `proveedores.html` (hero con Quiero ser proveedor e Ir al portal, accesos en pestañas, Regístrate como proveedor y contacto) y `proveedores-registro.html` (formulario de 3 pasos y éxito a pantalla completa), según el diagrama de Felipe y la información real del sitio actual. Nuevos en kit.html: `.form-steps`, `.form-step`, `.check-grid` y `.prov-sent`. Comportamiento nuevo `initProtoForms` (`js/components.js`). "Portal Proveedores" enlaza a la página nueva en la barra utilitaria, el menú y el footer; en el menú ya no abre en pestaña nueva. "Ir al portal" queda sin enlace (por definir). La regla de la columna centrada del detalle se acota a `.job-detail > .apply-form` (el formulario de contacto usa `.apply-form` a todo el ancho de su columna).

## 2026-11-10 · Resultados de documentos sin "Ver en su sección"
- Código ✓ · Pedido de Felipe. Los documentos de la búsqueda quedan con "Ver PDF" y "Descargar"; el título sigue llevando a su sección con el documento localizado.

## 2026-11-10 · Documentos en la búsqueda: PDF directo y sección con el documento localizado
- Figma pendiente · Código ✓ · Decisión de Felipe. Los documentos de los resultados tienen "Ver PDF" y "Descargar" (archivo directo) y "Ver en su sección", que abre su pestaña con la lista filtrada por su nombre (o su año o grupo abierto) y el documento subrayado en coral (`?doc=`, `initDocTarget` en `js/components.js`; `.doc-row.is-target`, `.search-hit--doc` en el kit).

## 2026-11-10 · Resultados de búsqueda sin filtros de documentos
- Código ✓ · Pedido de Felipe. Se quitan Año y Sección de la página de resultados: los documentos se filtran solo con el chip de tipo y la búsqueda.

## 2026-11-10 · Buscador del sitio y página de resultados
- Figma pendiente · Código ✓ · Pedido de Felipe. El buscador del menú lleva a la página nueva `buscar.html` con resultados de páginas, noticias y documentos (494, de Centro de Resultados, Gobernanza y Sustentabilidad), chips de tipo con conteo, Año y Sección para documentos, 10 por página. Índice nuevo `js/busqueda.js` (los documentos se generaron desde el HTML de esas páginas: si cambian, hay que regenerarlo). Nuevos en kit.html: `.search-form`, `.search-types`, `.search-hit`, `.search-mark` y `.pagination__gap`; los resultados reutilizan `.job-row` y los chips `.job-chips`.

## 2026-11-10 · WhatsApp en Compartir (detalle de noticia)
- Figma pendiente · Código ✓ · Pedido de Felipe. Ícono nuevo `i-whatsapp` (de línea, estilo de las otras redes, en `js/layout.js`) y botón "Compartir en WhatsApp" entre X y Facebook en el detalle de noticia. "Compartir" queda en kit.html (bloque de noticias).

## 2026-11-10 · Cursor claro con el menú abierto
- Código ✓ · Pedido de Felipe. Con el menú hamburguesa abierto (tablet y desktop, fondo oscurecido) el cursor pasa a blanco: el detector de fondo (`MX.isDarkAt` en `js/layout.js`) reconoce la capa oscura del menú. En mobile el menú es blanco y el cursor sigue Navy.

## 2026-11-10 · Página Noticias y detalle de noticia
- Figma pendiente · Código ✓ · Páginas nuevas `noticias.html` (listado paginado, 9 por página) y `noticia.html` (detalle), con las 54 noticias reales del sitio actual en `js/noticias.js` y las fotos de las 9 más recientes en `assets/img/noticias/`. La nota es la del home con la fecha sobre el título. Nuevos en kit.html: `.news-item__date`, `.news-item__media--empty`, `.news-list--grid`, `.news-pager` y `.pagination__arrow--prev` (la paginación no estaba en kit.html). El detalle reutiliza `.job-head`, `.job-bar` y `.job-detail`. Enlaces: "Noticias" del menú, "Ver todas las noticias" del home y la noticia destacada del menú (Taraba).

## 2026-11-10 · Postulación: "Volver a la oferta" y mensaje de éxito a pantalla completa
- Figma pendiente · Código ✓ · Pedido de Felipe. La postulación lleva la franja `.job-bar` solo con "Volver a la oferta" (reemplaza el "Volver" de las migas). Al enviar, el formulario desaparece y el mensaje pasa a un bloque nuevo a pantalla completa (`.apply-done`, en kit.html). Se quita la línea `.job-head + .job-detail` (la franja ya separa).

## 2026-11-10 · Detalle de oferta: columna centrada y franja de postulación fija
- Figma pendiente · Código ✓ · Pedido de Felipe. El detalle de oferta va en una columna centrada desde 1024 px y "Postular" pasa de la columna lateral a una franja nueva (`.job-bar`) sobre la descripción, con "Volver al listado de ofertas" (flecha a la izquierda) a la izquierda; la franja queda fija bajo el header al hacer scroll (mismo comportamiento que el sub-menú de Inversionistas). Se quitan la columna lateral (`.job-detail__aside`, con "Ver todas las ofertas") y el enlace "Volver" de las migas de pan en esta página. Antes, en el mismo día: se quitó el dato "Área de trabajo" del detalle. Después: el formulario de postulación también va en la columna centrada, con la línea bajo la cabecera.

## 2026-11-10 · Íconos de áreas de trabajo y "Ver todas las ofertas"
- Figma pendiente · Código ✓ · Token nuevo aprobado por Felipe: `--icon-xl` (40 px) y clase `.icon--xl`. Cuatro íconos de línea nuevos (gota, olas, planta industrial, maletín) en el sprite de `js/layout.js`, sobre el número de cada área en Trabaja con Nosotros. El encabezado de Oportunidades por área lleva "Ver todas las ofertas" (secundario) a la derecha.

## 2026-11-10 · Oportunidades por área en fila
- Figma pendiente · Código ✓ · Variante `.value-list--row` (pedido de Felipe, para que el módulo no quede tan alto): el encabezado pasa arriba y las 4 áreas quedan en fila (cuatro desde 1024 px, dos en tablet, apiladas en mobile).

## 2026-11-10 · Trabaja con Nosotros, Oportunidades laborales, Detalle de oferta y Postular
- Figma pendiente · Código ✓ · Páginas nuevas `trabaja-con-nosotros.html`, `oportunidades-laborales.html`, `oferta.html` y `postulacion.html` según el flujo de Felipe, con las 37 ofertas reales del sitio actual en `js/ofertas.js` (archivo de datos nuevo, se carga antes de components.js). Componentes nuevos en kit.html: `.job-row`, `.job-chips`, `.job-head__facts` y `.file-field`. Header, menú y footer: "Trabaja con Nosotros" enlaza a la página nueva.

## 2026-11-10 · Página Sustentabilidad
- Figma pendiente · Código ✓ · Nueva `sustentabilidad.html` con la estructura definida por Felipe y contenido real del sitio actual (Estrategia ABC desde prensa, cifras por definir). Componentes nuevos en kit.html: Estrategia ABC (`.abc`, con la opción `data-tabs-static` de `initTabs` para que las pestañas no se cambien por un selector en mobile) y `.stats--three`. Header y menú: "Sustentabilidad" enlaza a la página nueva.

## 2026-11-10 · Hover del botón de acento sobre crema con contraste
- Figma pendiente · Código ✓ · Sobre crema el hover del botón de acento (Navy 600) llevaba texto Ink 900 (2,2:1). Token nuevo aprobado por Felipe: `--color-text-on-accent-hover` (Ink 900 por defecto; blanco en secciones y bloques crema, 7,7:1). El botón de acento sobre blanco (coral) no cambia. Se ve en "Suscribir" de Alertas al inversionista y en cualquier botón de acento sobre crema.

## 2026-11-10 · Alertas al inversionista a todo el ancho con fondo crema
- Código ✓ · La suscripción deja de estar dentro del contacto IR y pasa a un bloque propio, `<ir-alerts>` (en `js/layout.js`), a todo el ancho bajo el título y el contacto, en Inversionistas y Contacto. Usa la composición `.subscribe` del kit (fondo crema): excepción a "sin cajas" pedida por Felipe. `.subscribe` se suma a los bloques crema de tokens.css, así que su botón de acento pasa a Navy 300 (sin coral sobre crema). Se quita el atributo `subscribe` de `<ir-contact>`.

## 2026-11-10 · Contacto IR sin "Servicio al accionista"
- Código ✓ · Se quita "Servicio al accionista" del contacto IR con suscripción (Inversionistas y Contacto); queda el contacto y "Alertas al inversionista".

## 2026-11-10 · Contacto IR con suscripción; Contacto sin formulario
- Código ✓ · `<ir-contact>` suma, con el atributo `subscribe`, "Alertas al inversionista" (correo + "Suscribir", que abre un correo al mismo correo del Head of Investor Relations con la suscripción) y "Servicio al accionista" ([Agente / DCV] · [teléfono] [contenido por definir]). Se usa en Inversionistas › Contacto de Inversionistas y en la página Contacto. La página Contacto deja el formulario y muestra el mismo módulo que Inversionistas. Productos (Equipo comercial) no cambia.

## 2026-11-10 · Dividendos: Ver PDF y Descargar, sin historial Excel
- Código ✓ · El hecho esencial de cada pago usa "Ver PDF" y "Descargar", como el resto de los documentos (antes un enlace "PDF"). Se quita "Descargar historial (Excel)"; el pie de la tabla queda solo con la nota.

## 2026-11-10 · Acción: dos secciones, Acción y Dividendos
- Figma pendiente · Código ✓ · La página Acción pasa a un sub-menú de 2 pestañas según la definición del cliente: Acción (detalle del precio y gráfico de la acción MULTIX vs. IPSA base 100, con períodos 1M, 6M, YTD, 1A y 5A, y rango de 52 semanas) y Dividendos (pagos por ejercicio: ejercicio, tipo, CLP por acción, fecha límite de registro, fecha de pago y enlace al hecho esencial; "Próximo" en el pago que viene; "Descargar historial (Excel)"). Se quitan Información bursátil, Principales 20 accionistas, Análisis de accionistas, Transacciones relacionadas y la Política de dividendos. Datos de ejemplo [contenido por definir].
- Decisión de Felipe: el detalle del precio va sin caja (la referencia lo mostraba en una caja azul), separado del gráfico por una línea delgada.
- Componentes nuevos en el kit: precio de la acción (`.stock`), variación (`.change--up` / `.change--down`) y pie de tabla (`.table-foot`).
- Tokens nuevos (pendientes de llevar a Figma), aprobados por Felipe: primitivos Green 700 (#256B4D), Green 100 (#E6F2EB), Red 600 (#B3261E) y Red 100 (#FBE9E7); semánticos `--color-text-positive`, `--color-bg-positive-soft`, `--color-text-negative` y `--color-bg-negative-soft` (texto 5,6:1 sobre su fondo suave, AA).

## 2026-11-10 · Calendario con eventos reales y "Ver más eventos"
- Código ✓ · El Calendario usa los eventos publicados en el Calendario Financiero del sitio actual de Multi X (2021 a 2026), con su fecha, ubicación y hora cuando las tiene. Próximos eventos: los de hoy en adelante (hoy, 1: Publicación de Resultados Tercer Trimestre 2026), con Agendar. Eventos anteriores: 46, del más reciente al más antiguo. Tipos: "Publicación de Resultados" → Publicación IFRS; "Presentación de Resultados" → Presentación de resultados; Capital Markets Day, Investor Day y Andean E-Conference → Otros. Se dejó fuera un evento sin fecha en el sitio actual (Presentación de Resultados Q1). Bajadas de ambas secciones ajustadas.
- Regla nueva en el kit: "Ver más" por tramos (`[data-show-more]`). Eventos anteriores muestra 6 y "Ver más eventos" agrega 6 más cada vez.

## 2026-11-10 · Calendario: eventos anteriores sin enlace
- Código ✓ · Los eventos anteriores dejan de ser clickeables: cada fila muestra fecha, título y tipo, sin flecha ni enlace (`.date-item__row`, la misma fila de los próximos eventos, sin "Agendar").

## 2026-11-10 · Calendario: sin próximo evento destacado y próximos eventos para agendar
- Figma pendiente · Código ✓ · Se quita el bloque "Próximo evento" destacado. Los próximos eventos pasan a la variante nueva `.date-item--agenda` (en el kit): cada evento lleva su tipo y los botones "Agendar" en Google y Outlook, que abren el evento ya armado. Tipos de evento según lo pedido: Publicación IFRS (fechas de publicación de estados financieros IFRS), Presentación de resultados y Otros; los eventos anteriores también muestran su tipo. Fechas y eventos de ejemplo [contenido por definir].

## 2026-11-09 · Políticas y Reportes ESG con buscador, filtro por año y lista por años
- Código ✓ · Ambas pestañas quedan con la misma definición que Hechos Esenciales y Compliance: título, buscador con filtro por año y lista desplegable por años. Políticas pasa de lista simple con "Ver más políticas" a lista por años (2026 y 2025, según la fecha de cada documento); Reportes ESG mantiene su lista por años (2025 a 2023) y suma los filtros. El contenido sigue siendo de ejemplo.

## 2026-11-09 · Compliance: documentos reales con buscador y filtro por año
- Código ✓ · Documentos de compliance pasa a lista por año (2026, 2024 y 2021) con buscador y filtro por año, como Hechos Esenciales, con los 8 documentos publicados en el sitio actual de Multi X (Reglamento Especial de Empresas Contratistas y Subcontratistas, Código de Ética, Reglamento Interno, Código de Conducta de Proveedores, Política de Libre Competencia, Política Anti-Soborno, Manual de Prevención del Delito y Manual de Gobierno Corporativo). Se quitan los tres pilares de ejemplo (Modelo de Prevención de Delitos, Código de Ética y Canal de Denuncias), el subtítulo "Documentos de compliance" y el botón "Ir al Canal de Denuncias": la pestaña queda igual que Hechos Esenciales (título, filtros y lista por año).

## 2026-11-09 · Junta de Accionistas: solo información real y filtro por tipo de junta
- Código ✓ · La pestaña muestra solo los 25 documentos publicados en el sitio actual de Multi X (2020 a 2026); se quitan los de ejemplo (Aviso Reparto de Dividendos 2026 y los antecedentes 2026). Cada documento indica su tipo (Junta Ordinaria o Extraordinaria) y se agrega el filtro "Tipo de junta" junto al de año, como en el sitio actual. Los documentos sin tipo en el sitio actual se asignaron por su nombre (todos de juntas ordinarias).

## 2026-11-09 · Junta de Accionistas: Documentos relacionados y Antecedentes de la junta
- Código ✓ · La pestaña muestra, en la misma página, Documentos relacionados y Antecedentes de la junta, cada una con su lista por año (2020 a 2026), y un solo buscador con filtro por año para ambas, igual que Hechos Esenciales. Nombres reales del sitio actual de Multi X; son de ejemplo [contenido por definir] Aviso Reparto de Dividendos 2026 y, en Antecedentes 2026, Propuesta Clasificadoras de Riesgo, Propuesta Auditoría Externa y Carta Auditores Externos. Se quita el bloque "Próxima Junta" que estaba arriba. El filtro de documentos ahora puede cubrir varias secciones (`[data-doc-group]`).

## 2026-11-09 · Listado por año: máximo de 5 años a la vista
- Código ✓ · Regla para todo `.doc-years`: se ven los 5 años más recientes y "Ver años anteriores" despliega el resto ("Ver menos" lo vuelve a plegar). Con filtros o búsqueda activos se muestran todos los años con resultados y el botón se oculta. Aplica hoy en Centro de Resultados (20 años) y Gobernanza › Hechos Esenciales (11 años). Ejemplo en el kit con `data-years-limit="2"`.

## 2026-11-09 · Centro de Resultados con nombres y categorías reales
- Código ✓ · Resultados trimestrales lista los 359 archivos publicados en el sitio actual de Multi X (2007 a 2026) con su nombre, trimestre y categoría real (Presentación Resultados, Hechos Relevantes, Estados Financieros, Análisis Razonado, Estados Financieros (Filiales), Memoria Anual, Reporte de Sustentabilidad y Reportes ESG); los filtros de año y tipo ofrecen esos valores. Los archivos sin categoría en el sitio actual se asignaron por su nombre (EEFF Filiales, Hechos Relevantes IFRS, huellas hídrica y de carbono → Reportes ESG); se dejó fuera "Política de Home Office". Memoria anual usa los nombres reales en español de 2025 a 2007 (con el año agregado cuando el nombre no lo trae). Solo nombres: Ver PDF y Descargar no llevan a ningún archivo en el prototipo.

## 2026-11-09 · Hechos Esenciales con nombres y años reales
- Código ✓ · El listado de Hechos Esenciales usa los 57 nombres publicados en el sitio actual de Multi X, agrupados por año (2016 a 2026), y el filtro de año ofrece esos años. Solo nombres: Ver PDF y Descargar no llevan a ningún archivo en el prototipo.

## 2026-11-09 · Hechos Esenciales: solo buscador y filtro por año
- Código ✓ · En Gobernanza › Hechos Esenciales se quita el filtro por Materia; quedan el buscador y el filtro por año (en mobile, el panel de filtros solo trae Año). También se quitan las etiquetas de materia de cada documento.

## 2026-11-09 · Gobernanza: Directores y Principales ejecutivos como desplegables
- Figma pendiente · Código ✓ · En Gobierno Corporativo, Directores y Principales ejecutivos pasan a ser desplegables (acordeón `.doc-years`, variante con título de sección y cantidad de personas), abiertos al cargar y plegables por separado. El acordeón ahora solo considera como cabecera los botones con `aria-expanded`, para que las tarjetas de persona sigan abriendo su perfil.

## 2026-11-09 · Gobernanza: Gobierno Corporativo con 5 sub-secciones
- Figma pendiente · Código ✓ · La pestaña Gobierno Corporativo muestra, una tras otra en la misma página: Directores (7), Principales ejecutivos (8), Manual de Manejo de Información, Transacciones entre Empresas Relacionadas y Política General de Elección de Directores en Filiales (estas tres, con su título y los archivos adjuntos debajo). Nombres, cargos, formación, trayectoria y fotos tomados del sitio actual de Multi X (fotos recortadas a 4:5 en `assets/img/personas`); Paula García Angulo no tiene foto publicada [foto por definir]. Los archivos adjuntos son de ejemplo [contenido por definir].
- Componente nuevo en el kit: personas (`.people`), con perfil completo en modal (`.person-dialog`).

## 2026-11-09 · Nuevas páginas de Inversionistas: Calendario, Acción y Contacto
- Figma pendiente · Código ✓ · `calendario.html`, `accion.html` y `contacto-inversionistas.html`, con el encabezado crema con foto. Acción tiene cinco pestañas con enlace directo (Información bursátil, Principales 20 accionistas, Análisis de accionistas, Dividendos y Transacciones relacionadas). El sub-menú y el menú ya enlazan a las tres; "Ver calendario completo" de Inversionistas lleva a Calendario. Contenidos de ejemplo [contenido por definir].
- Componente nuevo en el kit: tabla de datos (`.data-table`), según el patrón de tablas de responsive.md (con más de 3 columnas, en mobile cada fila pasa a tarjeta).

## 2026-11-09 · Destacados de Inversionistas sin bajada
- Código ✓ · En los destacados de Inversionistas del home ("Conoce nuestro desempeño") y en el mismo módulo de la página de Inversionistas, cada documento o evento muestra solo la fecha, el título y la flecha (se quita la línea de detalle: tipo, peso del PDF u hora).

## 2026-11-02 · Mega menú: accesos a la izquierda y noticia a la derecha
- Figma pendiente · Código ✓ · Para equilibrar el cuerpo del menú (desktop), los accesos en dos columnas pasan a la izquierda (8/12) y la noticia destacada a la derecha (4/12), compacta y sin caja (sin el fondo Navy 950): foto 16:9 con esquinas suaves, etiqueta, título y "Leer noticia", separada de los accesos por una línea delgada. Ambos bloques alineados arriba.

## 2026-10-30 · Sub-menú de Inversionistas: flecha también a la izquierda
- Código ✓ · En mobile, el sub-menú de Inversionistas suma la flecha con fundido del lado izquierdo, que aparece cuando la tira ya avanzó (igual que el sub-menú de sección).

## 2026-10-30 · Inversionistas: se intercambian los sub-menús
- Figma pendiente · Código ✓ · Transversal, en desktop y mobile. El sub-menú de Inversionistas pasa a ser una franja azul oscuro (Navy 900; activo en blanco sobre Navy 600, flecha sobre fundido azul). Las pestañas de Centro de Resultados y Gobernanza dejan la cápsula y el selector y toman el formato anterior del sub-menú: franja blanca con texto gris, activa en Navy 900 con indicador y línea fina abajo, flechas con fundido blanco en los extremos; al bajar quedan fijas justo bajo la franja azul.

## 2026-10-30 · Barra azul de pestañas: activa con fondo y flechas en los extremos
- Código ✓ · En la barra azul de pestañas, la activa pasa a tener fondo Navy 600 (sin la línea blanca inferior) y se suman, en ambos extremos, un fundido con flecha que aparece solo si hay más pestañas hacia ese lado, igual que el sub-menú de Inversionistas.

## 2026-10-30 · Inversionistas en mobile: foto arriba y barra azul de pestañas
- Figma pendiente · Código ✓ · En Centro de Resultados y Gobernanza, en mobile la foto del encabezado va completa y arriba del título y la descripción. El selector azul que reemplazaba a las pestañas pasa a ser una barra Navy 900 con el formato del sub-menú de Inversionistas (tira con scroll, activa en blanco con indicador), que al bajar queda fija justo bajo el sub-menú. También se usa desde tablet cuando las pestañas no caben (Gobernanza entre 768 y ~1279 px).

## 2026-10-30 · Productos: integración vertical como carrusel en mobile
- Código ✓ · Solo en mobile, "Del cultivo a la mesa" pasa de grilla de 3 × 2 a carrusel horizontal: un paso grande (círculo más grande) y el siguiente asomado, con el texto de cada paso pegado bajo su nombre. Se puede deslizar; las flechas y el avance automático mueven el carrusel. Tablet y desktop sin cambios.

## 2026-10-30 · Productos: círculo de Soluciones centrado y más grande
- Código ✓ · El círculo con video de "Soluciones para cada mercado" queda centrado en su cuadro (antes al 45 % de la altura), así se alinea en vertical con el texto, y crece del 59 % al 78 % de su columna.

## 2026-10-30 · Home: línea de noticias más suave
- Código ✓ · Vuelve la línea bajo cada noticia, ahora en el tono suave de los separadores (`--color-border-default`) en vez de `--color-border-strong`.

## 2026-10-30 · Home: noticias sin línea inferior
- Código ✓ · Prueba pedida por Felipe: se quita la línea que cerraba cada noticia por abajo.

## 2026-10-30 · 40 px entre título y párrafo: regla general
- Código ✓ · La regla de 40 px entre título y párrafo pasa a todos los módulos de dos columnas con título y descripción a la izquierda, sin importar qué haya a la derecha. Se suman: Conoce nuestro desempeño y Trabaja con nosotros (home), Contacto de Inversionistas y el propósito de Nosotros.

## 2026-10-30 · 40 px entre título y párrafo junto a foto o video
- Código ✓ · El aire de 40 px entre título y párrafo de home › Productos se aplica a todos los módulos con texto a la izquierda y foto o video a la derecha: compañía integrada (home, Inversionistas y Nosotros), catálogo de Productos y encabezado con foto de Centro de Resultados y Gobernanza. El bloque de Inversionistas del home (con listas a la derecha) queda igual.

## 2026-10-30 · Home: Productos sin botón a la izquierda
- Código ✓ · En "Your salmon solution partner" se quita el botón "Ver productos" de la columna de texto (queda solo el que aparece en el círculo al abrir el video) y el espacio entre título y párrafo sube de 12 a 40 px (`.split--center .section-head`).

## 2026-10-30 · Círculo con video: botón de la sección más sutil
- Código ✓ · El botón "Ver productos" que aparece al abrir el video pasa a ser de contorno blanco sin relleno y tamaño chico (`btn--ghost-light btn--sm`), en la parte inferior del círculo (antes botón claro con relleno al centro).

## 2026-10-30 · Círculo con video: botón de la sección al abrir
- Código ✓ · Al abrir el video (hover, toque o teclado), aparece al centro del círculo el botón de la sección ("Ver productos" en el home), en estilo claro sobre el video. Para que el enlace no quede dentro de otro control, el círculo deja de ser un botón y el play pasa a ser un `<button>` real de 44 px (antes 40) que abre y cierra el video con toque o teclado.

## 2026-10-30 · Home: foto recortada en el círculo de Productos
- Código ✓ · El círculo con video de home › Productos muestra primero la foto entregada por Felipe (`Imagen_Home_1.png`, convertida a WebP: 859 KB → 88 KB), recortada con la figura que sobresale del círculo. Mismo botón de play; con hover la foto se desvanece y se reproduce el video. Nueva variante `.media-circle__img--cutout` (en el kit).

## 2026-10-30 · Encabezado de Inversionistas: foto completa cortada por el borde
- Código ✓ · Se reemplaza la foto por `Imagen_Inverisonista_3.png` (la foto completa, con las cuatro esquinas redondeadas; recortada a su contenido y convertida a WebP, 26 KB). La foto sube (32 px de aire sobre ella desde tablet; antes 64) y baja más allá del bloque crema: el borde inferior del bloque la corta (se ocultan 64 px en tablet y desktop, 48 px en mobile).

## 2026-10-30 · Encabezado de Inversionistas: foto al ancho anterior
- Código ✓ · Se descarta agrandar la foto: vuelve a 5/12 del ancho, entera y apoyada en el borde inferior del bloque crema (regenerada desde `Imagen_Inversionistasa_2.png`). Para que suba sin cortarse antes del borde hace falta una versión de la foto con más imagen hacia abajo.

## 2026-10-30 · Encabezado de Inversionistas: foto más grande
- Código ✓ · Desde 1024 px la foto toma la mitad del ancho (antes 5/12): es más alta y sube, y sigue entera y apoyada en el borde inferior del bloque crema. El bloque mide 328 px desde 1280 px, con el texto centrado en vertical.

## 2026-10-30 · Encabezado de Inversionistas: más alto y texto centrado
- Código ✓ · Felipe prefiere el bloque crema más alto: vuelve a 64 px de aire arriba y abajo del título (48 px en mobile), y el título y la descripción quedan centrados en vertical respecto de la foto.

## 2026-10-30 · Encabezado de Inversionistas más bajo y foto nueva
- Código ✓ · En Centro de Resultados y Gobernanza el bloque crema es más bajo (40 px de aire arriba y abajo del título; 32 px en mobile; antes 64 y 48) y la foto se reemplaza por `Imagen_Inversionistasa_2.png` (rectángulo redondeado con la figura que sobresale), recortada a su contenido y convertida a WebP (17 KB).

## 2026-10-30 · Centro de Resultados: pestañas como en Gobernanza
- Código ✓ · Para estandarizar, las pestañas de Centro de Resultados salen del bloque crema y van en una fila propia debajo (`.page-tabs--below`), igual que en Gobernanza. El ejemplo del kit se actualiza.

## 2026-10-30 · Nueva página: Gobernanza
- Código ✓ · `gobernanza.html` dentro de Inversionistas, con el mismo encabezado crema con foto que Centro de Resultados y seis pestañas con enlace directo: Gobierno Corporativo, Hechos Esenciales, Junta de Accionistas, Compliance, Políticas y Reportes ESG. Solo componentes del kit (lista de valores, filas de documento, listado por año con buscador y filtros, lista con fecha, "ver más"). Contenidos de ejemplo [contenido por definir]. El sub-menú y el menú enlazan a la página.
- Pestañas: por decisión de Felipe, con seis pestañas van en una fila propia bajo el bloque crema (`.page-tabs--below`). Regla nueva: si la cápsula no cabe en su espacio (desde tablet), se muestra el desplegable azul; con seis pestañas pasa entre 768 y ~1279 px.

## 2026-10-30 · Catálogo: sin crecer con el scroll
- Código ✓ · El círculo detrás de la imagen del catálogo tampoco crece con el scroll. Ya no queda ningún elemento con ese comportamiento, así que se elimina `[data-scroll-grow]` (`initScrollGrow`) de components.js.

## 2026-10-30 · Círculos con video: sin crecer con el scroll y sin puntos en órbita
- Código ✓ · Los círculos con video ya no crecen con el scroll: compañía integrada (home, Inversionistas y Nosotros) y Productos › Soluciones. Se eliminan los puntos en órbita en todo el sitio (home › Productos, Productos › Soluciones y el kit) y el patrón "Firma · Órbita de puntos" de motion.md. El círculo del catálogo (imagen fija, sin video) sigue creciendo con el scroll.

## 2026-10-30 · Centro de Resultados: foto en el encabezado
- Figma pendiente · Código ✓ · El encabezado crema suma a la derecha la foto entregada por Felipe (`Imagen_Inversionistas.png`, convertida a WebP: 564 KB → 38 KB), recortada en medio círculo y apoyada en el borde inferior del bloque. Texto y pestañas a la izquierda. En mobile la foto va debajo de las pestañas.

## 2026-10-30 · Memoria anual: portada sobre crema
- Código ✓ · Con la documentación sobre blanco, el rectángulo detrás de la portada de la memoria más reciente pasa a crema; sobre secciones crema sigue en blanco.

## 2026-10-30 · Centro de Resultados: encabezado en crema
- Código ✓ · El encabezado de la página (título, descripción y pestañas) pasa a un bloque crema y la documentación (Resultados trimestrales y Memoria anual) queda sobre blanco (antes al revés). Sobre crema, el selector de pestañas va en blanco.

## 2026-10-30 · Inversionistas: menos aire bajo la presentación del trimestre
- Código ✓ · La sección que sigue al bloque de la presentación del trimestre parte a 48 px en mobile y 64 px desde tablet (antes el espacio normal entre secciones, hasta ~128 px). Si la presentación está oculta, vuelve al espacio normal.

## 2026-10-30 · Nosotros: La Araucanía
- Contenido · En "Presentes en el sur de Chile" se agrega la Región de La Araucanía: texto ("cuatro regiones del sur, de La Araucanía a Magallanes"), etiqueta en el círculo y la cifra de regiones (3 → 4).

## 2026-10-30 · Sin coral sobre crema
- Figma pendiente · Código ✓ · Regla transversal: sobre fondo crema no se usa coral, todo va en tonos azules. En `section--subtle`, en la presentación del trimestre (`.results-release__inner`) y en las etiquetas de regiones, `tokens.css` reasigna los tokens de acento: textos y bordes en Navy 600, elementos gráficos en Navy 600 y botón de acento en Navy 300. Cambian la etiqueta "Nuevo · Resultados" de la presentación del trimestre, las cifras, el título del hito y la línea de secuencia de Nosotros (secciones crema) y el punto de las etiquetas de regiones.

## 2026-10-30 · Inversionistas: La Araucanía y etiquetas en blanco sobre crema
- Código ✓ · En "Una compañía integrada del sur de Chile" se agrega la Región de La Araucanía en el texto y en las etiquetas del círculo. Sobre fondo crema las etiquetas de regiones van en blanco (regla de contenedores sobre crema); sobre fondo blanco siguen en crema.

## 2026-10-30 · Productos: flechas en la integración vertical
- Código ✓ · En "Del cultivo a la mesa" se agregan las flechas anterior / siguiente en el extremo derecho, en la fila del texto del paso, para avanzar o retroceder (en loop). Al usarlas se detiene el avance automático, como al elegir un paso.

## 2026-10-30 · Productos: integración vertical con pasos inactivos tenues
- Código ✓ · Se descarta el carrusel y vuelven los seis pasos a la vista, con más aire vertical (64 px entre bloques, 80 px desde tablet; 24 px entre círculo y texto). Los pasos inactivos llevan la foto en blanco y negro al 50 % y el número y nombre tenues; el activo y el que tiene hover se ven a color.

## 2026-10-30 · Productos: integración vertical más simple
- Figma pendiente · Código ✓ · "Del cultivo a la mesa" deja el relato con flechas, video en hover y cuatro datos por paso. Nuevo componente `.journey` (en el kit): los seis pasos a la vista con su foto en un círculo; el activo reproduce su video en loop (como un gif) y avanza solo, con una línea Coral 500 que marca el tiempo (patrón de Soluciones); se pausa con el mouse y se detiene al elegir un paso. Debajo, solo el nombre y una frase. Mobile: grilla de 3 × 2. Se quitan los datos con cifras de cada paso (siguen en el historial de git).

## 2026-10-30 · Productos: certificaciones con logo al abrir
- Código ✓ · En la vista previa de cada certificación quedan solo la sigla y el nombre completo; el logo pasa al contenido desplegable, sobre la descripción.

## 2026-10-30 · Productos: mercados más sobrios
- Figma pendiente · Código ✓ · El bloque "Del sur de Chile a las mesas del mundo" baja su carga visual: cifras en Navy 900 y peso regular (antes Coral 500 destacadas), continentes del globo en Navy 300, pines solo en Navy 900 (mercados como punto lleno, oficinas como anillo; antes coral y navy), oficinas sin banderas y giro del globo más lento (una vuelta cada 3 minutos).

## 2026-10-30 · Home: "Ver noticia" con flecha
- Código ✓ · "Ver noticia" pasa a ser el botón terciario con flecha, igual que los demás botones del sitio (antes era un enlace simple que se subrayaba).

## 2026-10-30 · Home: etiquetas de regiones en crema
- Código ✓ · Las etiquetas de regiones alrededor del círculo de "Una salmonera del sur de Chile" pasan de blanco al crema de la sección siguiente (`--color-bg-subtle`), con texto Navy 900 (se probó antes Navy 100): eran del mismo color que el fondo de la sección y no se distinguían.

## 2026-10-30 · Home: más espacio entre noticias
- Código ✓ · Las notas quedan más angostas y con más aire entre ellas: 24 px en el carrusel de mobile y tablet, 64 px desde 1024 px y 96 px desde 1280 px.

## 2026-10-30 · Home: Noticias sin contenedor
- Figma pendiente · Código ✓ · Según la referencia de Felipe, las noticias dejan de ser cards: foto más baja (2:1) con esquinas suaves, título en Título 3 (máximo 2 líneas), "Ver noticia" como enlace simple y una línea bajo cada nota. Se quitan la sección y la fecha. Más aire entre notas. Reemplaza las cards blancas del mismo día.

## 2026-10-30 · Entrada de elementos en carruseles
- Código ✓ · Corrección: dentro de un carrusel con scroll horizontal (por ejemplo, Noticias en mobile y tablet), los elementos que quedaban a la derecha no se mostraban porque nunca "entraban" en pantalla. Ahora se revelan todos cuando el carrusel entra, con el mismo desfase, y la siguiente card se asoma.

## 2026-10-30 · Home: Noticias en cards
- Figma pendiente · Código ✓ · Cada noticia pasa a ser una card blanca sobre el crema (sin borde ni sombra), con la foto más baja (16:9) y el texto con márgenes. Vuelve "Leer noticia", al pie de cada card y alineado entre ellas. Pedido de Felipe.

## 2026-10-30 · Menú: botón Buscar en el buscador
- Código ✓ · Al escribir en el buscador del menú aparece el botón "Buscar" (secundario chico) junto a la X de borrar; también se busca con Enter. Ambos se ocultan con el campo vacío.

## 2026-10-29 · Sin coral sobre azul
- Figma pendiente · Código ✓ · Regla transversal: no se usa coral sobre fondos azules. En `section--inverse`, en el menú oscuro (desde tablet) y en la tarjeta de noticia del menú, `tokens.css` reasigna los tokens de acento (`--color-text-accent`, `--color-text-accent-on-dark`, `--color-border-accent`, `--color-border-accent-on-dark`, `--color-bg-accent` y `--color-bg-accent-hover`) a Navy 300 (hover Navy 100). Cambian, entre otros, las etiquetas "La compañía" y "Negocio" del menú, la etiqueta de la noticia del menú, las etiquetas de los destacados IR, los meses de las fechas de eventos y el botón de acento sobre azul. Reemplaza la excepción "Coral 500 sobre Navy 950" (CLAUDE.md §4). Quedan en coral la X del logo y el botón comercial sobre el video del hero de Productos.

## 2026-10-29 · Home: Noticias más livianas
- Figma pendiente · Código ✓ · La sección de noticias se alinea con el resto del sitio: fotos más bajas (3:2) y con esquinas más suaves (`--radius-lg`), sección y fecha en gris (sin coral), título en Cuerpo L con máximo 2 líneas y sin el "Leer noticia" repetido (toda la nota es el enlace; con hover el título se subraya).

## 2026-10-29 · Menú: accesos sin contenedor en el hover
- Código ✓ · Los accesos principales del menú (Nosotros, Productos, etc.) dejan de mostrar un bloque de fondo con el hover. Van en el color secundario (Navy 300 sobre el menú oscuro) y con hover o foco pasan a blanco, igual que los enlaces de Portales y Recursos.

## 2026-10-29 · Soluciones: video constante en un círculo fijo
- Figma pendiente · Código ✓ · En Productos › Soluciones el círculo deja de moverse entre pasos: queda en un solo lugar (el que tenía Ahumado, casi al centro). Cada paso muestra un video que se reproduce solo, en loop, mientras la sección está a la vista (sin hover), con su foto como poster. Al cambiar de paso solo cambia el video, con un fundido. Con movimiento reducido queda la foto. [videos por definir]

## 2026-10-29 · Fotos en lugar de ilustraciones
- Figma pendiente · Código ✓ · Se eliminan las ilustraciones del sitio (salmón, congelado, ahumado, ovas). En su lugar, una foto (cuadro del mismo video, recortada en cuadrado) llena el círculo: Home › Productos y el ejemplo del kit (`.media-circle`), Productos › Soluciones (`.steps__img`, la foto se mueve con el círculo de cada paso) y Productos › Del cultivo a la mesa (`.chain__img`). Con hover el círculo crece, la foto crece con él y se desvanece, y se reproduce el video. En "Del cultivo a la mesa" cada paso tiene su propio video (`data-video`, con `#t=` para el segundo de inicio) y su foto como poster. Fotos y videos son provisorios: [fotos por definir]. Las imágenes antiguas (`pescado.png`, `congelado.webp`, `ahumado.webp`, `ova.webp`, `paso-2.webp`) quedan sin uso en `assets/img`.

## 2026-10-29 · Footer: direcciones más simples
- Código ✓ · En "Direcciones" se quitan las banderas y los íconos de teléfono y correo, y todo queda en el mismo tamaño y peso (Pequeño): la ciudad en blanco y la dirección, el teléfono y el correo en Navy 300 (blanco con hover). Teléfonos y correo siguen siendo enlaces con zona táctil de 44 px.

## 2026-10-29 · Texto principal en azul oscuro
- Figma pendiente · Código ✓ · `--color-text-primary` pasa de Ink 900 (casi negro) a Navy 900: títulos y textos sobre fondos claros en azul oscuro (11,6:1 sobre blanco). El texto del botón de acento sigue en Ink 900.

## 2026-10-29 · Cursor más pequeño
- Código ✓ · El cursor baja en proporción: punto de 6 a 4 px y anillo de 32 a 24 px (con hover sigue creciendo ×1,5).

## 2026-10-29 · Menú hamburguesa transparente
- Figma pendiente · Código ✓ · Desde tablet, el panel del menú deja de ser un bloque blanco: es transparente sobre el sitio oscurecido (Navy 950 al 88 %), con los accesos y textos en blanco, secundarios en Navy 300 y líneas Navy 600, alineado con el header. Los colores se reasignan en `tokens.css` para `.menu-panel`. Las etiquetas "La compañía" y "Negocio" en Coral 500 ahora van sobre oscuro (dejan de ser excepción de contraste). En mobile el menú sigue siendo una pantalla blanca.

## 2026-10-27 · Presentación del último trimestre como bloque
- Código ✓ · `<results-release>` deja de ser una banda a todo el ancho con línea y pasa a un bloque crema redondeado dentro del contenedor, con más aire bajo el sub-menú (40 px en mobile, 48 px desde tablet). Excepción a "sin cajas" pedida por Felipe, porque destaca un acceso temporal.

## 2026-10-27 · Presentación del último trimestre en Inversionistas
- Figma pendiente · Código ✓ · Nuevo módulo temporal `<results-release>` (`js/layout.js`) bajo el hero y el sub-menú de Inversionistas, con la presentación de resultados del último trimestre (Q2 2026) y sus acciones "Ver PDF" y "Descargar". Se activa en ciertos períodos: con el atributo `inactive` (o sin `title`) no se muestra.

## 2026-10-27 · Regla: pestañas como selector en mobile
- Figma pendiente · Código ✓ · Regla para todo componente de pestañas (`[data-tabs]`): en mobile se ve un selector desplegable que crea `components.js` a partir de las pestañas (`.tabs-select`), sincronizado con ellas y con el enlace directo. El selector va en azul Navy 900 con texto blanco (`.control--brand`, como la pestaña activa). El Centro de Resultados deja su selector escrito a mano.

## 2026-10-27 · Selector desplegable para las pestañas en mobile
- Código ✓ · Centro de Resultados: en mobile las pestañas de contenido pasan a un selector desplegable "Ver" (Resultados trimestrales / Memoria anual), sincronizado con las pestañas y el enlace directo (`#memoria-anual`). Desde tablet se mantienen las pestañas. Decisión de Felipe.

## 2026-10-27 · Búsqueda sin tildes
- Código ✓ · El buscador de documentos (Centro de Resultados) compara sin tildes ni mayúsculas: "analisis razonado" encuentra "Análisis razonado". Además busca cada palabra por separado, en cualquier orden ("presentacion q2" encuentra "Presentación de resultados Q2 2026"). Criterio para todos los buscadores que filtren contenido.

## 2026-10-27 · Centro de Resultados con las dos pestañas en crema
- Código ✓ · Resultados trimestrales también pasa a fondo crema (`section--subtle`), igual que Memoria anual: el fondo empieza después de las pestañas. Sobre crema, la etiqueta neutra del tipo de documento y el hover de los años pasan a blanco (regla de contenedores sobre crema).

## 2026-10-27 · Menos aire entre pestañas y contenido
- Código ✓ · En las pestañas de contenido sobre fondo blanco, el contenido parte justo bajo las pestañas (de 88 a 40 px entre las pestañas y el título de Resultados trimestrales). Las pestañas con fondo crema mantienen su aire.

## 2026-10-27 · Encabezado compacto en Resultados trimestrales
- Código ✓ · El título y la bajada de Resultados trimestrales pasan a Título 3 y Cuerpo, con menos aire (`.section-head--compact`), porque la pestaña ya nombra la sección.

## 2026-10-27 · Sin migas de pan en Inversionistas y sub-menú con "Inversionistas"
- Código ✓ · Centro de Resultados: se quitan las migas de pan (repetían el sub-menú). El primer acceso del sub-menú de Inversionistas pasa de "Inicio" a "Inversionistas". Las migas de pan siguen en el kit para otras secciones.

## 2026-10-27 · Sub-menú arriba en las páginas internas de Inversionistas
- Código ✓ · En las páginas internas de Inversionistas (hoy, Centro de Resultados) el orden pasa a: sub-menú, encabezado (migas, título y bajada) y pestañas. La página principal de Inversionistas mantiene el sub-menú bajo el hero.

## 2026-10-27 · Centro de Resultados con pestañas de contenido
- Figma pendiente · Código ✓ · Bajo el encabezado y el sub-menú, pestañas "Resultados trimestrales · Memoria anual" (`.page-tabs` con las pestañas del kit): cada una muestra su sección, así la memoria ya no queda al fondo. Enlace directo por pestaña (`[data-tabs-hash]` + `data-hash`, ej. `#memoria-anual`). Los enlaces con filtros (`?year=…`) siguen abriendo Resultados trimestrales. La memoria deja la Apertura (ahora es una pestaña).
- Criterio nuevo para Inversionistas: 2 a 5 grupos → pestañas de contenido; más de 5 o documentos del mismo tipo → lista con filtros; un grupo → sin pestañas.

## 2026-10-27 · Memoria anual sin título de sección
- Código ✓ · Se quitan el título "Memoria anual" y su bajada; la sección parte con "Más reciente" y "Años anteriores" (para lectores de pantalla queda `aria-label="Memoria anual"`).

## 2026-10-27 · Portada de la memoria sobre un rectángulo
- Código ✓ · El contenedor detrás de la portada de la memoria destacada pasa de círculo a rectángulo blanco redondeado (`--radius-xl`) a todo el ancho del bloque, en todos los anchos. Ya no crece con el scroll.

## 2026-10-27 · Memorias anteriores hasta 2019
- Código ✓ · "Años anteriores" muestra de 2024 a 2019; "Ver más memorias" despliega 2018 a 2015 (de ejemplo).

## 2026-10-27 · Se quita el índice de la página
- Código ✓ · Se retira el índice "En esta página" del Centro de Resultados (ocupaba demasiado espacio): vuelve el ancho completo del contenido y las filas de "Años anteriores" lado a lado. Se mantienen los botones de la memoria destacada (secundario y primario).

## 2026-10-27 · Índice de la página en Centro de Resultados
- Figma pendiente · Código ✓ · Nuevo índice "En esta página" (`.toc` + `[data-toc]`) con Resultados trimestrales y Memoria anual, para que la memoria no pase desapercibida. Desktop (≥ 1280): fijo arriba a la izquierda, fuera del ancho del contenido, que se angosta al centro (5/7); marca la sección a la vista. Mobile y tablet: fila de enlaces bajo el sub-menú. Con el contenido angosto, las filas de "Años anteriores" se apilan.
- Código ✓ · Botones de la memoria destacada: "Ver PDF" secundario (contorno) y "Descargar" primario (relleno). Se retira `.doc-link--lg`.

## 2026-10-27 · Portada de la memoria sobre un círculo
- Código ✓ · La portada de la memoria destacada va sobre un círculo blanco (regla de contenedores sobre crema) que crece con el scroll, igual que las ilustraciones del catálogo y de Soluciones (`.annual-featured__media` + `[data-scroll-grow]`).

## 2026-10-27 · Orden de la memoria destacada
- Código ✓ · En la memoria destacada, el título y los datos van sobre la portada y las acciones debajo de ella.

## 2026-10-27 · Acciones de la memoria destacada como las del resto
- Código ✓ · La memoria destacada deja el botón de contorno "Descargar" y usa los mismos enlaces que las filas de documento: "Ver PDF" en gris y "Descargar" en Navy, sin contorno, en el mismo orden y en tamaño UI/Botón (`.doc-link--lg`).

## 2026-10-27 · Memorias anteriores hasta 2020
- Código ✓ · "Años anteriores" muestra de 2024 a 2020; "Ver más memorias" despliega 2019.

## 2026-10-27 · Memoria anual más jerarquizada
- Código ✓ · La memoria destacada baja su título a Título 3 (antes Título 2, igual que el de la sección). "Más reciente" va arriba con una línea debajo, como "Años anteriores", así las dos columnas parten a la misma altura; la portada pasa al 80 % de su columna.

## 2026-10-27 · Memoria anual con la más reciente destacada
- Figma pendiente · Código ✓ · Centro de Resultados › Memoria anual: a la izquierda la memoria más reciente destacada (portada, "Más reciente", título, datos, "Descargar" y "Ver PDF"); a la derecha "Años anteriores" con 3 memorias a la vista y "Ver más memorias", que despliega las siguientes hacia abajo. Nuevos: `.annual`, `.annual-featured`, `.annual-archive` y el comportamiento `[data-reveal-more]`. Se suman 2020 y 2019 de ejemplo. Se retira `.section-head__media` (la portada pasa a la memoria destacada).

## 2026-10-26 · Portada de la última memoria
- Código ✓ · Centro de Resultados › Memoria anual: bajo el título y la bajada va la portada de la Memoria integrada 2025 (`assets/img/memoria-2025.webp`, 900 px, desde Memoria_Imagen). Nuevo elemento `.section-head__media`.

## 2026-10-26 · "Ver PDF" más claro (excepción a AA)
- Figma pendiente · Código ✓ · Tokens nuevos: primitivo `--color-ink-400` (#7A8B91) y semántico `--color-text-quiet` (3,5:1 sobre blanco). "Ver PDF" pasa de Ink 500 a Ink 400. **Excepción a AA** (pide 4,5:1 para texto de ese tamaño) aprobada por Felipe, solo para "Ver PDF"; con hover pasa a Ink 900.

## 2026-10-26 · "Ver PDF" en gris
- Código ✓ · "Ver PDF" pasa a gris claro (Ink 500, `--color-text-tertiary`, 4,6:1 sobre blanco; con hover, Ink 900) para diferenciarse de "Descargar", que sigue en Navy. Primero se probó Ink 600, pero se veía muy oscuro.

## 2026-10-26 · "Ver PDF" en todos los documentos
- Código ✓ · Centro de Resultados (y kit): cada documento suma "Ver PDF", que abre el archivo en una pestaña nueva, junto a "Descargar". Las dos acciones van juntas al final de la fila (`.doc-row__actions`); en mobile, debajo de los datos, en fila.

## 2026-10-26 · Inversionistas: dos últimos documentos
- Código ✓ · El módulo "Últimos documentos publicados" de Inversionistas muestra los 2 últimos (antes 3); el próximo evento sigue ocupando el alto de la lista.

## 2026-10-26 · Catálogo de Productos solo con imagen
- Código ✓ · Productos › catálogo: se quitan el flipbook y el switch "Flipbook · Imagen"; queda solo la imagen del catálogo sobre el círculo.

## 2026-10-26 · Título de la sección que lleva a Nosotros
- Código ✓ · Home: la primera sección después del hero (enlace a Nosotros) cambia su título de "Salmón del sur de Chile para el mundo" a "Una salmonera del sur de Chile", para que se entienda que presenta a la compañía. El acceso sigue como "Conoce Multi X".

## 2026-10-26 · Home: tres regiones en Trabaja con nosotros y acceso a Sustentabilidad
- Código ✓ · Trabaja con nosotros muestra solo tres regiones destacadas con su cifra de ofertas (Los Lagos, Aysén y Magallanes); salen Santiago y Miami ("Ver todas las ofertas" sigue llevando al listado completo).
- Código ✓ · "Ir a Sustentabilidad" pasa de botón secundario (con borde) a acceso de texto con flecha, igual que el resto de los accesos del home.

## 2026-10-26 · Hero del home: cambio de frase completa
- Código ✓ · El hero deja de cambiar palabra por palabra (que armaba "Cuidando el futuro" y "Alimentando el mundo") y alterna dos frases completas: "Alimentando el futuro" → "Cuidando el mundo". La oración entera sale hacia arriba y la siguiente entra desde abajo (`--duration-reveal`, pausa de 4 × `--duration-reveal`). Sigue como PRUEBA (`pruebas.css`), pendiente de llevar a motion.md.

## 2026-10-26 · Título del ancla a Inversionistas
- Código ✓ · El título pasa de "Inversionistas" a "Conoce nuestro desempeño" (más invitacional, sin repetir el nombre de la página).

## 2026-10-26 · Ancla a Inversionistas sin cifras, en dos mitades
- Código ✓ · Se quitan las cifras del ancla a Inversionistas del home; los dos bloques (texto + acceso / último reporte + próximo evento) pasan a mitades iguales con `.split--half`. Se retira `.stats--compact` (ya no se usa).

## 2026-10-26 · Home: sección de Inversionistas como ancla
- Figma pendiente · Código ✓ · La sección azul del home deja los dos módulos enfrentados y pasa a ser un ancla a Inversionistas: a la izquierda título, bajada, 4 cifras (ingresos, EBITDA, acción y dividendo, `[contenido por definir]`) y "Ir a Inversionistas"; a la derecha el último reporte y el próximo evento (uno de cada uno, clickeables). Nuevos: `.stats--compact` y `.ir-highlights`. La página Inversionistas mantiene sus módulos enfrentados.

## 2026-10-26 · Un solo próximo evento
- Código ✓ · Home e Inversionistas: el módulo "Próximo evento" muestra un solo evento (nunca hay dos próximos). Va destacado (`.date-item--featured`, fecha en Cifra L) y en desktop ocupa el alto de toda la lista de documentos, con las líneas alineadas arriba y abajo. Se quitan los eventos de ejemplo extra.

## 2026-10-26 · Márgenes y tipografía para pantallas chicas
- Figma pendiente · Código ✓ · `--layout-gutter` es como mínimo 64 px desde 1024 px (antes 4 % del ancho: 43 px en un notebook de ≈ 1067 px).
- Figma pendiente · Código ✓ · Display, Títulos 1–3 y Cifras L/M/S pasan a tamaños fluidos (`clamp()` en `tokens.css`): del tamaño móvil a 768 px al de desktop a 1440 px. Ejemplo a 1067 px: Display 51, Título 1 37, Título 2 29, Cifra L 45 px. Motivo: el cliente ve el sitio en un ThinkPad con escalado alto (≈ 1067 × 500 px útiles) y todo se veía grande y junto.

## 2026-10-26 · Punto de quiebre de desktop en 1024 px
- Código ✓ · El desktop empieza en 1024 px (antes 1280). Motivo: el cliente veía el sitio en un notebook con escalado de Windows (≈ 1093–1229 px de ancho) y le llegaba la versión tablet ampliada (círculo gigante, noticias en slider, header con hamburguesa). Se actualizan todas las media queries, los `matchMedia` de `layout.js` y `components.js`, CLAUDE.md y responsive.md. La verificación suma 1024 px.
- Código ✓ · Ajustes para que todo quepa desde 1024: Mercados pasa a globo 2/5 y datos 3/5 (antes mitades; las cifras ya se salían de su columna a 1280 y 1440) y entre 1024 y 1279 usa Cifra M; las cifras en fila tienen menos aire lateral entre 1024 y 1279. Revisadas las seis páginas a 375, 768, 1024, 1093, 1229, 1280 y 1440 px.

## 2026-10-26 · Accesos de Inversionistas alineados y clickeables
- Código ✓ · En desktop los dos módulos comparten filas (subgrid): título, ítems y acceso a la misma altura en ambos.
- Código ✓ · Cada fila de la lista con fecha es un enlace. Los documentos llevan al Centro de Resultados ya filtrado (año, trimestre y tipo por URL) para mostrar solo ese documento; los eventos, al calendario (`#` por ahora).
- Código ✓ · El Centro de Resultados lee los filtros desde la URL (`year`, `quarter`, `type`, `q`) y, si llega con filtros, baja directo a los resultados.

## 2026-10-26 · Accesos de Inversionistas más uniformes y sin contenedores azul claro
- Código ✓ · Fondo oscuro: se elimina el relleno Navy 900 de los contenedores (ícono, fecha, círculo del catálogo). Los contenedores no llevan relleno y el círculo del catálogo queda con un contorno fino Navy 600.
- Figma pendiente · Código ✓ · Home › Inversionistas e Inversionistas › documentos y eventos: sin Descargar ni Agendar; cada módulo tiene solo su acceso (Centro de Resultados / calendario). Ambos módulos usan la misma estructura, la nueva lista con fecha (`.date-list`): 2 ítems por módulo en el home y 3 en Inversionistas. En Inversionistas, documentos y eventos pasan a una sola sección con los módulos enfrentados.
- Contenido de ejemplo: se suman dos eventos (resultados Q4 2026 y Junta Ordinaria 2027), marcados `[contenido por definir]`.

## 2026-10-26 · Cifras en coral más delgadas
- Figma pendiente · Código ✓ · `--text-figure-strong-weight` pasa de 600 a 400: todas las cifras en coral del sitio (home, Inversionistas, Nosotros, Mercados, ofertas por región y total de colaboradores) quedan en Sora 400. La excepción de contraste del coral se mantiene por tamaño (Cifra L).

## 2026-10-26 · Nueva ilustración de Ahumado
- Código ✓ · Productos › Soluciones para cada mercado: la ilustración del paso Ahumado se reemplaza por la nueva (Ahumado_2), convertida a WebP sin pérdida de 800 px en el mismo archivo `assets/img/ahumado.webp`.

## 2026-10-26 · Año del acordeón más grueso
- Figma pendiente · Código ✓ · Token nuevo `--text-figure-regular-weight: 400` (Cifra regular). El año del acordeón de documentos (Centro de Resultados y kit) pasa de Sora 300 a Sora 400.

## 2026-10-26 · Nueva ilustración de Congelado
- Código ✓ · Productos › Soluciones para cada mercado: la ilustración del paso Congelado se reemplaza por la nueva (Congelado_2), convertida a WebP sin pérdida de 800 px en el mismo archivo `assets/img/congelado.webp`.

## 2026-10-26 · Fondo del menú más oscuro
- Código ✓ · Con el menú hamburguesa abierto, el fondo oscurecido pasa de Navy 950 al 45 % a 65 %: el logo y la X blancos suben de 2,9:1 a 5,4:1 sobre páginas blancas (AA). En mobile no cambia (el menú es una pantalla blanca).

## 2026-10-26 · Horizonte manda sobre Apertura
- Código ✓ · Cuando una sección cierra con Horizonte y la siguiente tiene Apertura, se respeta solo el cierre: la siguiente entra recta (`.section--curve-bottom + .section--open-in`). Corrige Inversionistas (evento en azul → compañía integrada en crema).

## 2026-10-23 · Página Nosotros (solo local)
- Figma pendiente · Código ✓ · Nueva página `nosotros.html` según el mapa: hero con video, Quiénes somos (propósito y valores), Cifras clave (regiones, comunas, localidades y centros), Personas (excelencia, innovación y total de colaboradores, reformulado en una sección), Historia en línea de tiempo y acceso a Directorio y Ejecutivos. Contenidos de ejemplo marcados `[contenido por definir]`; fotos y video por definir.
- Figma pendiente · Código ✓ · Componentes nuevos: `.value-list`, `.pillars`, `.figure-total` (en el kit) y la variante `.chain--timeline` del relato vertical (en ui-kit.md). El video del relato vertical pasa a ser opcional en `components.js`.
- Código ✓ · Regla de contenedores sobre crema: el círculo del relato vertical también pasa a blanco.
- Código ✓ · "Nosotros" del menú y "Conoce Multi X" del home enlazan a la nueva página.

## 2026-10-21 · Kit visual como referencia
- Código ✓ · `kit.html` pasa a ser un kit de referencia (pedido de Felipe): sin header, menú ni footer del sitio (ni el botón del asistente); tokens completos con secciones nuevas de Espaciado, radio y bordes, y de Movimiento (valores leídos en vivo de `tokens.css`); un ejemplo por componente (botones, formularios, sub-menú, pestañas, migas de pan, encabezado de sección, cifras, filtros, listado de documentos, evento y agendar, preguntas frecuentes) y una sola composición de ejemplo (ilustración sobre círculo) junto a los fondos de sección. Las composiciones de cada página salen del kit y quedan descritas en `ui-kit.md`.
- Conflicto con CLAUDE.md 2.2 ("todo componente usado en una página debe existir antes en kit.html"): desde ahora las composiciones de página no se agregan a `kit.html`; se definen en `ui-kit.md`. Pendiente de que Felipe confirme el cambio de la regla en CLAUDE.md.

## 2026-10-21 · Documentación del kit al día
- Código ✓ · `ui-kit.md` y `kit.html` actualizados con las definiciones de la jornada: menú blanco en mobile, flecha del sub-menú, agendar siempre a la vista, tipo de documento como texto en mobile, `.section--joined` y fecha de última actualización en la portada del kit.

## 2026-10-21 · Inversionistas sin línea entre documentos y evento
- Código ✓ · Se quita la línea entre Últimos documentos publicados y Próximo evento: la sección del evento pasa a `.section--joined` (unida a la anterior, sin línea y sin espacio arriba propio).

## 2026-10-21 · Secciones en azul oscuro (PRUEBA)
- Figma pendiente · Código ✓ · Nueva variante de sección `.section--inverse` (fondo Navy 950). En `tokens.css` reasigna, dentro de ella, los tokens semánticos de texto, línea, contenedor y coral, para que el contenido se adapte solo. Pendiente de confirmar por Felipe.
- Código ✓ · Se aplica a: home › Últimos reportes + Próximo evento, Productos › Catálogo e Inversionistas › Últimos documentos + Próximo evento (que pasa a continuar a los documentos con una línea y lleva el arco).
- Código ✓ · Horizonte: el arco se monta un pixel sobre su sección (sin costura visible sobre fondos oscuros) y, si la sección siguiente también tiene arco, la primera queda por encima.

## 2026-10-21 · Puntos en órbita en el home
- Código ✓ · El círculo con video de home › Productos suma la órbita de puntos Coral 500 de Productos › Soluciones; los puntos crecen con el círculo al abrir el video.

## 2026-10-21 · Ajustes de mobile
- Código ✓ · Agendar: en mobile las dos opciones (Google, Outlook) quedan siempre a la vista, como en desktop; se quita el botón que las desplegaba.
- Código ✓ · Menú hamburguesa en mobile: el header queda blanco con el logo en su color mientras el menú está abierto.
- Figma pendiente · Código ✓ · Sub-menú de Inversionistas: flecha a la derecha sobre un fundido blanco que indica más secciones (`.subnav__more`); avanza la tira y desaparece al llegar al final.
- Código ✓ · Centro de Resultados en mobile: el tipo de documento va como texto alineado con el título (sin relleno de etiqueta). Desde tablet sigue como etiqueta.

## 2026-10-21 · Contenedores blancos sobre crema
- Código ✓ · Regla nueva: sobre fondo crema, los contenedores de ícono y de fecha son blancos. Se aplica a la fecha del evento (`.event__date`), que se suma al ícono de documento.
- Código ✓ · Últimos reportes (home): el tipo de documento va sin relleno, alineado con el título y los datos.
- Código ✓ · Se quita el recuadro con GIF de Trabaja con nosotros y el componente `.media-rect` (kit, CSS y docs).

## 2026-10-21 · Segundos ajustes del home
- Código ✓ · Productos: texto y círculo centrados en vertical (`.split--center`); el salmón es más grande y queda centrado sobre el círculo.
- Código ✓ · Últimos reportes: en los módulos enfrentados la fila de documento lleva el ícono arriba a la izquierda y, debajo de título y datos, el tipo y "Descargar".
- Código ✓ · Próximo evento del home suma "Agendar" (Google, Outlook).
- Figma pendiente · Código ✓ · Trabaja con nosotros: nuevo recuadro con GIF (`.media-rect`) bajo el título, la bajada y el acceso. GIF temporal hecho con el video de Inversionistas, `[gif por definir]`.
- Código ✓ · Noticias: el título se corta en 3 líneas con puntos suspensivos.

## 2026-10-21 · Ajustes del home
- Figma pendiente · Código ✓ · Productos: se quitan las dos marcas y entra el **círculo con video** (`[data-media-circle]`): la ilustración del salmón sobre un círculo blanco que, con hover, crece y se abre al video de productos, como en el relato vertical.
- Figma pendiente · Código ✓ · Inversionistas: sin título ni bajada de sección; dos **módulos enfrentados** (`.ir-pair--facing` + `.ir-module`) con sus propios títulos, "Últimos reportes" (acceso al Centro de Resultados) y "Próximo evento" (acceso al calendario, página aún sin construir).
- Figma pendiente · Código ✓ · Ofertas por región más llamativas: cantidad como cifra grande en coral corporativo (Coral 500), flecha en círculo Coral 500 que se rellena con hover y línea coral que recorre la fila.
- Código ✓ · Etiqueta de las noticias en coral corporativo (Coral 500, antes Coral 600). Excepción de contraste aprobada, igual que las cifras en coral.

## 2026-10-21 · Home con sus secciones
- Código ✓ · El home reemplaza los bloques vacíos por las secciones del mapa de navegación (FigJam): Quiénes somos (texto, círculo con video y regiones, 4 cifras en coral, acceso a Nosotros), Productos (bajada, acceso a Productos y marcas con hover), Sustentabilidad (4 cifras + acceso), Inversionistas (últimos resultados, próximo evento y accesos), Trabaja con nosotros (ofertas por región) y Noticias (tres últimas). Se omite el módulo temporal de acceso a documentación. Fondos alternados con Apertura / Horizonte.
- Figma pendiente · Código ✓ · Componentes nuevos: `.offer-list` (ofertas por región) y `.news-list` (noticias), sin cajas.

## 2026-10-21 · Nuevo video del hero de Inversionistas
- Código ✓ · Reemplazado por Video_Inversionistas_2, cortado a los primeros 45 s y en loop (720p H.264 sin audio, 74 MB → 6,1 MB), con su poster.

## 2026-10-21 · Inversionistas: compañía integrada más visual
- Figma pendiente · Código ✓ · La sección "Una compañía integrada del sur de Chile" pasa a texto + círculo con video (por ahora el del home) que crece con el scroll, con las regiones de operación alrededor que aparecen en secuencia. Nuevo comportamiento `[data-inview-video]` y patrón Firma en motion.md.

## 2026-10-21 · Video del hero de Inversionistas
- Código ✓ · El hero de Inversionistas usa su propio video (Video_Inversionistas: 720p H.264 sin audio, 24 fps, 2 min 6 s, 30,3 MB → 11,5 MB) y su poster.

## 2026-10-21 · "Limpiar filtros" en su propia fila y texto genérico del evento
- Código ✓ · "Limpiar filtros" sale de la fila de los selects y pasa a la fila del conteo de documentos (a la derecha); en el kit, al final de los filtros activos. Su aparición ya no cambia ningún ancho.
- Código ✓ · La bajada de "Próximo evento" pasa a un texto genérico, porque el evento cambia.

## 2026-10-21 · Ajustes en Inversionistas y Centro de Resultados
- Código ✓ · Cifras de "Multi X en una mirada" en coral corporativo (`.stats--accent`), misma excepción que en Mercados.
- Código ✓ · Filas de documento: el hover y el enlace quedan solo en "Descargar" (antes toda la fila). "Descargar" se ve también en mobile. Sobre fondo crema, el contenedor del ícono es blanco.
- Código ✓ · Agendar: se quita iCal; queda "Agendar" + Google y Outlook.
- Código ✓ · Centro de Resultados: más aire entre los filtros y los documentos; los selects tienen ancho fijo y "Limpiar filtros" reserva su espacio, así nada se mueve cuando aparece.

## 2026-10-21 · Páginas de Inversionistas y Centro de Resultados
- Código ✓ · Nueva página `inversionistas.html` según el mapa de navegación (Figma "Research y Definiciones"): hero con video y Display destacado, sub-menú, Multi X en una mirada (4 cifras), últimos documentos, próximo evento, descripción de la compañía, contacto y preguntas frecuentes. Transiciones Apertura / Horizonte en las secciones crema.
- Código ✓ · Nueva página `centro-de-resultados.html`: encabezado simple con ruta, sub-menú, resultados trimestrales con filtros reales (año, trimestre, tipo, búsqueda) y años desplegables, y memoria anual.
- Figma pendiente · Código ✓ · Componentes nuevos: `<ir-subnav>` (sub-menú fijo, transversal), `.page-head`, `.split`, `.doc-list`, `.ir-event` y `[data-doc-filter]`.
- Código ✓ · Sin cajas en la documentación: `.doc-years` y `.empty-state` pasan a líneas. También cambia el ejemplo del kit.
- Código ✓ · El desplegable y el menú enlazan Inversionistas e "Ir a Inversionistas" a `inversionistas.html` y Centro de Resultados a `centro-de-resultados.html`; el resto de las subpáginas sigue en "#".

## 2026-10-21 · Apertura más visible
- Código ✓ · La Apertura parte más recortada para que se note: 8 % del ancho por lado en mobile, 14 % en tablet y 20 % en desktop (antes 16, 48 y 96 px), con esquinas más redondeadas (48, 80 y 96 px).

## 2026-10-21 · Transiciones entre secciones en Productos (prueba)
- Figma pendiente · Código ✓ · Cada sección crema (Mercados, Catálogo, Certificaciones) entra con la **Apertura** (se abre de recortada a todo el ancho) y sale con el **Horizonte** (arco inferior que se aplana). El hero sigue con corte recto. Prueba para que Felipe decida si pasa a criterio general.
- Código ✓ · Con movimiento reducido, el Horizonte ahora queda recto (antes quedaba el arco fijo).

## 2026-10-21 · Certificaciones: solo descripción en el detalle
- Código ✓ · Al desplegar una certificación (grilla de Productos) se muestra solo la descripción: se quitan las etiquetas de cobertura y vigencia y el enlace "Ver certificado".

## 2026-10-21 · Logo de prueba en las certificaciones
- Código ✓ · Las 8 certificaciones muestran un logo de prueba (`assets/certs/logo-prueba.png`, el de ASC, recortado y con el fondo blanco quitado) en su espacio de logo, hasta tener los logos reales.

## 2026-10-21 · Productos: fondos de Certificaciones, Contacto y Preguntas frecuentes
- Código ✓ · Certificaciones pasa a fondo Offwhite; Contacto y Preguntas frecuentes a blanco. Preguntas frecuentes queda asociada a Contacto, separada por una línea delgada (nueva variante `.section--continued`).

## 2026-10-21 · Cifras de Mercados en coral corporativo
- Decisión · Felipe mantiene el coral corporativo en las cifras: el tamaño y el peso (Cifra L, Sora 600) compensan el contraste. Queda como excepción documentada a CLAUDE.md §4, solo para estas cifras.
- Código ✓ · Por pedido de Felipe, las tres cifras pasan a Coral 500 (coral corporativo) para probar. Advertencia: sobre el fondo Offwhite contrasta 2,86:1 y no llega al mínimo AA de 3:1 para texto grande (CLAUDE.md §4). Si se mantiene, hay que oscurecer un poco el coral de las cifras o ponerlas sobre fondo blanco (3,08:1).

## 2026-10-21 · Cursor sin ícono de play
- Código ✓ · Se quita el estado de play del cursor (`data-cursor="play"`): con el indicador del borde basta. Sobre la composición el cursor se comporta como en cualquier elemento clickeable.

## 2026-10-21 · Del cultivo a la mesa: indicador de video
- Figma pendiente · Código ✓ · Indicador de play sobre el borde del círculo (abajo a la derecha) que late para avisar que hay un video. Desaparece al abrirlo. Funciona también como señal en mobile, donde no hay hover.

## 2026-10-21 · Del cultivo a la mesa: datos del paso con el video
- Figma pendiente · Código ✓ · Al abrir el video de un paso aparecen 4 datos (cifra + texto) que detallan el proceso: a la derecha de la composición en desktop y en el lugar de la descripción en tablet y mobile. Datos de ejemplo [contenido por definir].

## 2026-10-21 · Cifras de Mercados en el color del título
- Código ✓ · Las cifras pasan de Navy 900 a Ink 900 (`--color-text-primary`), el mismo color del título.

## 2026-10-21 · Mercados: título de relato y tres cifras
- Código ✓ · Se quita el desglose por región y país. El título pasa a "Del sur de Chile a las mesas del mundo" [contenido por definir] y se suman dos cifras: +400 clientes y 90 mil toneladas al año (de ejemplo). Las tres cifras van en fila desde tablet, separadas por líneas delgadas, y cuentan al entrar en pantalla.

## 2026-10-21 · Botón comercial en coral corporativo
- Código ✓ · "Contactar al equipo comercial" usa Coral 500 (coral corporativo) en lugar de Coral 400, con texto Ink 900 (5,5:1, pasa AA). El hover se invierte a Coral 400. Excepción a la regla del botón de acento de CLAUDE.md §4 (fondo Coral 400, hover Coral 500), solo para este botón.

## 2026-10-21 · CTAs de sección en botón de línea
- Código ✓ · Por decisión de Felipe, los CTAs de las secciones usan botones de línea en vez de rellenos: "Descargar catálogo" pasa a Secundario (contorno Navy). "Contactar al equipo comercial" del hero se mantiene en Acento coral (se probó en contorno blanco y se revirtió por decisión de Felipe). El "Enviar" del formulario no cambia.

## 2026-10-21 · Del cultivo a la mesa: el círculo crece al abrir el video
- Código ✓ · Con el video abierto, el círculo crece un 15 %; vuelve a su tamaño al cerrarse.

## 2026-10-21 · Del cultivo a la mesa: video en el círculo al pasar el mouse
- Figma pendiente · Código ✓ · Al pasar el mouse por la composición, el círculo se abre a un video (por ahora el de Arka Fjord) y la ilustración se desvanece. Toque en mobile y Enter / Espacio con teclado. Al cambiar de paso se cierra.
- Figma pendiente · Código ✓ · Cursor: nuevo estado de play (`data-cursor="play"`): anillo más grande y triángulo en lugar del punto.

## 2026-10-21 · Paso de Del cultivo a la mesa en coral corporativo
- Código ✓ · El título del paso ("01. Genética y ovas") pasa de Coral 600 a Coral 500, el coral corporativo, por decisión de Felipe. Contradice la regla de CLAUDE.md §4 (Coral 500 nunca como texto sobre claro); se registra como excepción solo para este título grande, que pasa AA para texto grande (3,1:1; mínimo 3:1). Usa `--color-text-accent-on-dark` como en las etiquetas del menú; queda pendiente proponer un token propio (por ejemplo `--color-text-accent-large`).

## 2026-10-21 · Del cultivo a la mesa: sin segunda instancia; ilustración del paso 2
- Código ✓ · Se elimina la instancia B de cada paso (video en el círculo y segundo texto). Queda un paso a la vez, que se cambia con flechas o tramos.
- Código ✓ · Agua dulce (paso 2) usa su propia ilustración (`assets/img/paso-2.webp`, WebP sin pérdida de 800 px, 3 MB → 0,43 MB).

## 2026-10-21 · Del cultivo a la mesa: nuevo diseño con dos instancias por paso
- Figma pendiente · Código ✓ · Se rediseña según la nueva referencia de Felipe: título y paso actual en coral arriba a la izquierda, ilustración sobre círculo al centro, descripción abajo a la izquierda y línea de secuencia con flechas abajo a la derecha. Se deja de usar la textura de escamas (el archivo queda en assets/img).
- Figma pendiente · Código ✓ · Cada paso alterna solo entre ilustración + texto A y video en el círculo (por ahora el de Arka Fjord) + texto B. El cambio de paso es manual (flechas o tramos).

## 2026-10-21 · Catálogo con fondo propio; Del cultivo a la mesa más inmersivo
- Código ✓ · Nuestras marcas y la descarga del catálogo pasan a secciones separadas: marcas en blanco, catálogo en Offwhite. Del cultivo a la mesa pasa a fondo blanco.
- Código ✓ · Del cultivo a la mesa ocupa casi toda la pantalla en desktop (mín. 768 px o 92 % del alto de la ventana). Círculo más chico (62 % de su mitad en desktop, 46 % en tablet, 80 % en mobile) con los textos más angostos; más aire entre título, ilustración, descripción y línea de secuencia.

## 2026-10-21 · Del cultivo a la mesa: nueva composición
- Figma pendiente · Código ✓ · Nuevo relato vertical (`.chain[data-chain]`) según la referencia de Felipe: textura de escamas con círculo y título a la izquierda; a la derecha un paso a la vez con título, ilustración (ova, la misma en los seis por ahora) y descripción, línea de secuencia que avanza sola y flechas atrás/adelante. Reemplaza a la cadena de valor en lista en Productos (que queda en el kit). Patrón Firma en motion.md.
- Código ✓ · Textura e ilustración optimizadas a WebP: textura 1,7 MB → 0,5 MB; ova 2,2 MB → 0,35 MB (sin pérdida, con la transparencia limpia).

## 2026-10-21 · Soluciones: queda solo la órbita de puntos
- Código ✓ · Se elimina la opción 2 (círculo con video en hover) y su switch; queda la órbita de puntos. El switch compartido `.variant-switch` sigue en el catálogo.

## 2026-10-21 · Soluciones: opción 2 con video en el círculo y switch
- Figma pendiente · Código ✓ · La órbita de puntos queda como opción 1. Nueva opción 2: sin puntos; con hover, el círculo muestra un video (por ahora el de Latitude 45) y la ilustración desaparece. Switch discreto "Opción 1 · Opción 2" bajo la composición.
- Código ✓ · El switch pasa a ser un componente compartido (`.variant-switch`), que usan el catálogo y Soluciones.

## 2026-10-21 · Soluciones: órbita de puntos en lugar de las burbujas
- Figma pendiente · Código ✓ · Se reemplazan las burbujas (no convencieron) por 6 puntos Coral 500 sobre el borde del círculo que aparecen, recorren un tramo corto de la órbita y se desvanecen.

## 2026-10-21 · Soluciones: burbujas en lugar de la constelación
- Figma pendiente · Código ✓ · Se reemplaza la constelación de puntos (no convenció) por burbujas Coral 500 que suben dentro del círculo y se desvanecen. Se quita el desplazamiento con el mouse.

## 2026-10-21 · Soluciones: constelación de puntos
- Figma pendiente · Código ✓ · La composición de círculo e ilustración suma 7 puntos Coral 500 que flotan lento, acompañan al círculo cuando cambia de paso y se mueven levemente en contra del mouse (patrón Firma en motion.md).

## 2026-10-21 · Soluciones: composición más grande
- Código ✓ · La composición de ilustración y círculo ocupa todo el ancho de su columna (antes 80–90 %); en desktop su columna pasa a 6/11 y el texto a 5/11. La ilustración de Ahumado crece (de 78 % a 94 % del ancho del cuadro).

## 2026-10-21 · Soluciones: composición propia en cada paso
- Figma pendiente · Código ✓ · El círculo y la ilustración se ubican distinto en cada paso, según las referencias de Felipe (Fresco: círculo arriba a la izquierda y salmón grande abajo a la derecha; Congelado: círculo a la derecha y filetes abajo a la izquierda; Ahumado: casi centrado). La composición ocupa siempre el mismo cuadro y el círculo se desplaza con suavidad al cambiar de paso.

## 2026-10-21 · Ilustraciones de Congelado y Ahumado
- Código ✓ · Cada paso de Soluciones tiene su ilustración: salmón (Fresco), filetes con hielo (Congelado) y salmón ahumado con leña (Ahumado). Las nuevas se optimizaron a WebP sin pérdida de 800 px (el doble de su tamaño en pantalla), con la transparencia limpia: se quitó el resplandor casi invisible del original, que dibujaba un rectángulo tenue (~2,9 MB → ~450 KB). Se quita el giro por paso, que servía cuando las tres eran la misma imagen.

## 2026-10-21 · Soluciones en pasos (módulo 2 de Productos)
- Figma pendiente · Código ✓ · Nueva sección Soluciones después del hero: título y tres pasos (Fresco, Congelado, Ahumado) con descripción, e ilustración del salmón (`assets/img/pescado.png`) sobre el círculo Offwhite del catálogo. Componente `.steps[data-steps]`, patrón Firma en motion.md. Textos de ejemplo según la ficha del cliente (título 60, nombre 25 y texto 260 caracteres como máximo).

## 2026-10-21 · Borde curvo entre Mercados y Nuestras marcas (prueba)
- Figma pendiente · Código ✓ · Se reemplaza la mezcla de fondo (pasaba desapercibida) por un borde inferior curvo en Mercados que se aplana con el scroll (`.section--curve-bottom`, `[data-section-curve]`). Se elimina `[data-bg-blend]`.

## 2026-10-21 · Transición de fondo entre Mercados y Nuestras marcas (prueba)
- Figma pendiente · Código ✓ · En vez del corte recto entre el fondo Offwhite de Mercados y el blanco de Nuestras marcas, ambas secciones comparten un color que pasa de Offwhite a blanco con el scroll. Nuevo comportamiento `[data-bg-blend]` y patrón Firma en motion.md. Solo en ese corte, para probar.
- Código ✓ · `MX.isDarkAt` (layout.js) ahora entiende colores `color(srgb …)` que genera `color-mix`; antes el botón del asistente se veía blanco sobre la sección en transición.

## 2026-10-21 · Bajada del hero de Productos en blanco
- Código ✓ · Nueva variante `.hero__lead--inverse` (bajada en blanco pleno). Se usa en el hero de Productos; el resto de los heros mantiene la bajada en Navy 300.

## 2026-10-20 · Título de Nuestras marcas centrado
- Código ✓ · Nueva variante `.section-head--center` del encabezado de sección; se usa en Nuestras marcas para alinear el título con los dos círculos.

## 2026-10-20 · Marcas en círculos
- Figma pendiente · Código ✓ · Nuestras marcas pasan de celdas rectangulares separadas por líneas a círculos con contorno delgado. Con hover, el video de cada marca rellena el círculo desde el centro y el logo pasa a blanco.

## 2026-10-20 · Nuevo video del hero del home
- Código ✓ · Reemplazado por Video_Hero_4 (720p H.264 sin audio, 37 s, 47,3 MB → 4,5 MB). Comparte el primer segundo con el anterior, así que el poster no cambia.
- Código ✓ · El hero del home usa el nuevo video (Video_Hero_3: 720p H.264 sin audio, 38 s, 49,5 MB → 4,8 MB) y su poster. Mismo archivo `assets/video/hero.mp4` (también lo usa la página de prueba del hero).

## 2026-10-20 · Catálogo: imagen predeterminada y más grande
- Código ✓ · La vista "Imagen" pasa a ser la predeterminada del catálogo (el flipbook sigue disponible en el switch).
- Código ✓ · Composición de imagen y círculo más grande: ocupa la mitad del ancho desde tablet (antes 2/5 y 85 % de esa columna) y todo el ancho en mobile.

## 2026-10-20 · Video en el hover de las marcas
- Código ✓ · El hover de Latitude 45 y Arka Fjord muestra un video propio de cada marca en lugar de la foto de prueba. Los GIF entregados (88 MB y 111 MB) se convirtieron a MP4 en loop sin audio (0,4 MB y 0,5 MB). Se reproducen solo durante el hover y no se descargan hasta el primero (`video[data-hover-video]` en components.js).

## 2026-10-20 · Nuevo video del hero de Productos
- Código ✓ · El hero de Productos usa el nuevo video (Video_Productos_2: 720p H.264 sin audio, 17 s, 22 MB → 1,6 MB) y su poster. Mismo archivo `assets/video/productos.mp4`.

## 2026-10-20 · Títulos de sección más livianos y switch del catálogo
- Figma pendiente · Código ✓ · Título 2 (títulos de sección) pasa de Sora 400 a Sora 300 (`--text-h2-weight`). Aplica a todo el sitio.
- Código ✓ · Se quita la etiqueta "Catálogo Multi X": ninguna sección lleva etiqueta sobre el título.
- Código ✓ · Catálogo con dos vistas, flipbook o imagen con círculo, alternables con un switch discreto ("Flipbook · Imagen") para mostrar ambas opciones. Nuevo comportamiento `[data-variant-switch]` en components.js.

## 2026-10-20 · Catálogo con flipbook incrustado
- Código ✓ · La composición de imagen + círculo se reemplaza por el flipbook del catálogo (iframe de Heyzine), sin borde (sin cajas). En desktop el flipbook ocupa 7/12 y el texto 5/12; en tablet y mobile va debajo del texto a ancho completo.
- Código ✓ · El cursor personalizado se oculta sobre iframes (dentro del flipbook se ve el cursor nativo).

## 2026-10-20 · Catálogo: círculo más claro, centrado y que crece con el scroll
- Código ✓ · El círculo pasa de Coral 100 a Offwhite (Neutral 50, `--color-bg-subtle`), el crema más claro de la paleta, y queda centrado con la imagen del catálogo.
- Figma pendiente · Código ✓ · El círculo crece a medida que se hace scroll (de 0,6 a 1,1). Nuevo comportamiento `[data-scroll-grow]` en components.js.

## 2026-10-20 · Catálogo con imagen, círculo y entrada animada
- Figma pendiente · Código ✓ · Descarga del catálogo con la imagen del catálogo (`assets/img/catalogo.png`) sobre un círculo Coral 100 (`--color-bg-illustration`). En mobile también se muestra, debajo del texto.
- Figma pendiente · Código ✓ · Entrada animada del bloque: textos en secuencia, círculo que crece y catálogo que entra con un leve giro. Nuevo patrón Firma en motion.md.
- Código ✓ · Más margen alrededor del catálogo: 160 px sobre él y 64 px bajo él en desktop (96 / 32 en mobile).

## 2026-10-20 · Marcas con logos y hover, cifra destacada y sin etiquetas
- Figma pendiente · Código ✓ · Nuestras marcas con los logos oficiales (Latitude 45 y Arka Fjord, recortados y en versión blanca generada a partir del original). Hover con foto de fondo y logo en blanco: nuevo patrón Firma en motion.md.
- Figma pendiente · Código ✓ · Nueva variante "Cifra destacada" (`--text-figure-strong-weight`: 600, `.t-figure-strong`), usada en la cifra de Mercados.
- Código ✓ · Se quitan las etiquetas sobre los títulos de sección y del hero en Productos (el título basta). Quedan las etiquetas dentro de los componentes (catálogo, oficinas comerciales, contacto).
- Código ✓ · Más aire entre las marcas y la descarga del catálogo (80 px en mobile, 128 px en desktop).

## 2026-10-20 · Sin cajas en Productos
- Figma pendiente · Código ✓ · Principio nuevo (pedido del cliente): sin bloques con borde, fondo de color o sombra; separaciones con líneas delgadas y espaciado. Registrado en CLAUDE.md §3 y en ui-kit.md.
- Código ✓ · Nuestras marcas: columnas abiertas separadas por líneas (antes tarjetas con borde). Mobile: apiladas, sin slider.
- Código ✓ · Catálogo: fila abierta con fondo blanco y botón principal (antes bloque Navy 950 con botón Acento).
- Código ✓ · Certificaciones: celdas con una línea arriba y el espacio del logo sin relleno (antes tarjetas con borde).
- Código ✓ · `<ir-contact>`: sin caja, con línea arriba (deja de usar `.card`; también cambia en Inversionistas).
- Pendiente · Revisar con Felipe los demás componentes del kit que siguen siendo cajas (ver ui-kit.md).

## 2026-10-20 · Display destacado y contador en todas las cifras
- Figma pendiente · Código ✓ · Nuevo estilo "Display destacado": Display con la primera parte en Sora 200 (Extra Light) y la segunda en Sora 600 (Semibold), cada una en su línea. Tokens nuevos `--text-display-light-weight` y `--text-display-strong-weight`. Se usa en el hero de Productos ("Your salmon" / "solution partner") y en la frase del home, que deja de ser prueba.
- Código ✓ · Sora 200 y 600 se cargan en todas las páginas. CLAUDE.md 2.6 actualizado por decisión de Felipe (antes solo 300 y 400).
- Código ✓ · Regla: toda cifra o métrica destacada cuenta hasta su valor al entrar en pantalla (`data-count`). Se aplica a la cifra de Mercados en Productos.

## 2026-10-20 · Mercados: título a la derecha y globo más liviano
- Figma pendiente · Código ✓ · El título de "Mercado y oficinas comerciales" pasa a la columna derecha, junto con la cifra, las regiones y las oficinas. El globo queda a la izquierda.
- Figma pendiente · Código ✓ · Globo más chico (80 % de su columna en desktop, 60 % en tablet, 90 % en mobile) y sin fondo blanco: la esfera toma el color de su sección y solo conserva el contorno.

## 2026-10-20 · Botón comercial en el hero de Productos
- Figma pendiente · Código ✓ · Hero de Productos con los textos a la izquierda y "Contactar al equipo comercial" a la derecha, dentro del ancho de contenido (`.hero__content--split`). En mobile, el botón va debajo.
- Figma pendiente · Código ✓ · `<sales-contact variant="inline">`: el botón va en la página y el formulario se abre como modal centrado (panel inferior en mobile) sobre el sitio oscurecido. Productos deja de usar el botón flotante.

## 2026-10-20 · Productos: video, globo, catálogo aparte y 8 certificaciones
- Código ✓ · Hero de Productos con video de fondo (`assets/video/productos.mp4`, 720p H.264 sin audio, 69 MB → 6,2 MB) y poster.
- Código ✓ · Se quita la sección Soluciones de Productos por ahora (el componente sigue en el kit).
- Figma pendiente · Código ✓ · Nuevo globo de mercados interactivo (`[data-globe]`) en lugar del mapa: continentes en puntos, pines de oficinas y mercados. Nuevo patrón Firma en motion.md.
- Figma pendiente · Código ✓ · Nuestras marcas: solo Latitude 45 y Arka Fjord. El catálogo pasa a un bloque propio (`.catalog-cta`).
- Figma pendiente · Código ✓ · Certificaciones en grilla de 8 (`.cert-grid`), con espacio de logo y descripción desplegable.
- Código ✓ · Contacto con una sola persona.

## 2026-10-20 · Accesos principales a la derecha
- Figma pendiente · Código ✓ · En desktop, Productos · Sustentabilidad · Inversionistas dejan de ir centrados y pasan a la derecha, junto al botón hamburguesa. Mobile y tablet sin cambios.

## 2026-10-20 · Página Productos y home base
- Código ✓ · Nuevas páginas en la raíz: `index.html` (home base con el hero de video y la frase en prueba; bloques por definir) y `productos.html`. Productos (header y menú) enlaza a `productos.html` y el logo vuelve a `index.html`. Los enlaces internos se resuelven desde la raíz (helper `url()` en layout.js), así funcionan también desde `pruebas/`.
- Figma pendiente · Código ✓ · Componentes nuevos de página: encabezado de sección, hero de página, tarjetas de solución, mercados y oficinas, cadena de valor.
- Figma pendiente · Código ✓ · Nuevo componente transversal `<sales-contact>`: botón flotante "Contactar al equipo comercial" abajo a la izquierda que abre el formulario comercial. Vuelve la variante `.btn--speech` (Coral 400 con texto Ink 900). Nuevo campo de texto largo `.control--textarea`.
- Código ✓ · La bajada del hero ocupa todo el ancho en mobile (antes 60 %, quedaba muy angosta).

## 2026-10-20 · Footer: títulos alineados y banderas
- Código ✓ · El logo del footer pasa a su propia fila: "Direcciones", "Información" y "Personas y proveedores" quedan a la misma altura en desktop. En tablet, direcciones arriba y enlaces debajo.
- Código ✓ · El título "Direcciones y teléfonos" pasa a "Direcciones". Cada oficina lleva la bandera de su país (SVG con forma de emoji en `assets/flags/cl.svg` y `us.svg`: Windows no dibuja los emojis de bandera y mostraría "CL" / "US"). Los teléfonos no se cortan.

## 2026-10-20 · Datos reales del footer y redes sociales
- Código ✓ · Footer con las direcciones y teléfonos reales: Puerto Montt (Cardonal 2501, Región de Los Lagos · +56 65 2483 700), Santiago (Isidora Goyenechea 3621, Piso 17, Las Condes · +56 2 2430 1200) y Miami (703 Waterford Way Suite 510, FL 33126 · +1 305 647 2590). Desde tablet, en dos columnas.
- Figma pendiente · Código ✓ · Redes sociales: LinkedIn, X, Facebook e Instagram (se quita YouTube). Íconos de X y Facebook nuevos, en el estilo de línea del kit. Aplica al footer y al menú.

## 2026-10-20 · Logo y X blancos con el menú abierto
- Código ✓ · Con el menú abierto, el logo y la X quedan siempre en blanco (también fuera del hero), sobre el fondo oscurecido.

## 2026-10-20 · Header con el menú abierto
- Código ✓ · Con el menú abierto, el header se desvanece y solo quedan el logo y la X de cerrar: blancos sobre el hero y Navy 900 fuera de él (antes el header quedaba blanco y completo).

## 2026-10-20 · Sin botón comercial; asistente en outline
- Código ✓ · Se elimina el botón "Contactar al equipo comercial" del hero y la variante `.btn--speech`.
- Código ✓ · Botón del asistente: contenedor outline (sin relleno) e ícono de chat relleno, navy sobre claro y blanco sobre oscuro.

## 2026-10-20 · Botón del asistente y botón comercial del hero
- Figma pendiente · Código ✓ · Nuevo componente transversal `<chat-launcher>`: botón flotante del asistente, fijo abajo a la derecha en todo el sitio (se agrega solo desde layout.js). Navy 900 sobre fondos claros y blanco sobre oscuros. No abre nada por ahora. Ícono de chat nuevo, en el estilo del kit.
- Figma pendiente · Código ✓ · Nueva variante de botón `.btn--speech` (Acento con forma de diálogo, esquina inferior izquierda recta) para "Contactar al equipo comercial", abajo a la izquierda del hero. Usa Coral 400 con texto Ink 900 (la regla prohíbe texto blanco sobre coral).
- Código ✓ · La detección de fondo oscuro pasa a un helper compartido (`MX.isDarkAt` en layout.js) que usan el cursor y el botón del asistente.

## 2026-10-20 · El ícono de buscar abre el menú
- Código ✓ · El ícono de buscar de la barra utilitaria (desktop) y del header (mobile y tablet) pasa a ser un botón que abre el menú hamburguesa con el foco en su buscador. Si el menú ya está abierto, solo enfoca el buscador.

## 2026-10-20 · Etiquetas del menú
- Figma pendiente · Código ✓ · Nuevo primitivo `--color-ink-500` (#66787F) y semántico `--color-text-tertiary` (4,6:1 sobre blanco, pasa AA). Se usa en las etiquetas "Portales" y "Recursos" del menú, más claras que los enlaces.
- Código ✓ · **Excepción a la regla del coral (CLAUDE.md 4), aprobada por Felipe:** las etiquetas "La compañía" y "Negocio" del menú usan Coral 500 sobre blanco (3,1:1, no cumple AA para texto chico).

## 2026-10-20 · Secundarios del menú como la barra utilitaria
- Código ✓ · Portales y Recursos del panel pasan de UI/Navegación (14 px) a UI/Pequeño destacado (13 px, semibold), el mismo estilo de la barra utilitaria.

## 2026-10-20 · Noticia destacada: solo título
- Código ✓ · La tarjeta de noticia destacada muestra solo el título (sin bajada), con un máximo de 2 líneas y puntos suspensivos si no cabe. El título completo queda como tooltip.

## 2026-10-20 · Noticia destacada real en el menú
- Código ✓ · La tarjeta del menú usa una noticia real de ejemplo: "Multi X informa término de contingencia en centros Taraba 7 y 8, en la Región de Magallanes" (octubre de 2026), con su bajada e imagen (`assets/img/noticia-destacada.jpg`, JPG optimizado de 104 KB desde el PNG de 854 KB).
- Código ✓ · Con el título real el texto no cabía sobre la foto en 224 px: la tarjeta pasa a foto arriba y texto debajo sobre Navy 950, con alto según contenido (≈ 348 px en desktop). El título usa UI/Destacado y la bajada se limita a 2 líneas.

## 2026-10-20 · Cursor: blanco sobre oscuro y anillo que crece
- Código ✓ · El cursor es blanco sobre fondos oscuros y Navy 900 sobre claros (se deja la fusión "diferencia", que en el video daba tonos intermedios). Detecta el fondo visible bajo el puntero, incluso sobre el header fijo y al hacer scroll.
- Código ✓ · En hover sobre clickeables, además de desaparecer el punto, el anillo se agranda ×1,5.
- Código ✓ · El fondo del header (`.header__bg`) recibe el puntero para que el cursor lo detecte.

## 2026-10-20 · Cursor con anillo
- Código ✓ · El cursor pasa a ser un punto con un anillo fino alrededor (según referencia de Felipe). En hover sobre clickeables desaparece el punto y queda el anillo. Se quita la onda. Color por fusión "diferencia" en blanco (claro sobre oscuro, oscuro sobre claro) en lugar de Coral 500.

## 2026-10-20 · Ajustes al panel del menú
- Código ✓ · Redes sociales pasan del costado del buscador a la franja inferior, a la derecha (en mobile, al final).
- Código ✓ · Enlaces secundarios (Portales y Recursos) en Ink 600 (`--color-text-secondary`) para no competir con los accesos principales.
- Código ✓ · Más aire vertical: `--space-40` bajo el buscador (antes 24), `--space-48` bajo los accesos (antes 32) y `--space-32` sobre los secundarios (antes 24).

## 2026-10-20 · Idioma, menú, header blanco y cursor
- Código ✓ · Switch de idioma sintético: "ES | EN" en texto, sin caja ni fondo; el activo en color pleno y semibold.
- Código ✓ · Menú hamburguesa: accesos en tamaño Título 3 y Sora 300 (más grandes y livianos). La tarjeta de noticia destacada queda fija (sin vista previa dinámica).
- Código ✓ · Header al hacer scroll: siempre fondo blanco, sin importar el fondo del contenido. Solo es transparente sobre el hero con foto o video. Se elimina el tema oscuro por sección (`data-header-theme`) y la variante "tema oscuro" del kit.
- Código ✓ · Cursor: punto Coral 500 que reemplaza al cursor nativo y onda sutil al pasar por clickeables (reemplaza al "cursor ripple" al clic de motion.md). Solo con mouse; sin onda con movimiento reducido.

## 2026-10-20 · Línea bajo la barra utilitaria y acceso a la portada en el desplegable
- Código ✓ · Línea delgada entre la barra utilitaria y la fila principal, con el ancho de los elementos del header (no de borde a borde). Toma el color del tema y se oculta junto con la barra al hacer scroll.
- Código ✓ · Desplegable de Inversionistas: "Inicio" pasa a "Ir a Inversionistas", en semibold y separado de las subpáginas por un divisor de borde a borde; las subpáginas quedan en peso regular.

## 2026-10-20 · Ajustes al menú hamburguesa
- Código ✓ · Accesos solo con el nombre: sin ícono, sin descripción y sin las subpáginas de Inversionistas (quedan en el desplegable del header). Se quitan los íconos de accesos del sprite y el acordeón de Inversionistas en mobile.
- Código ✓ · Buscador del menú: la X nativa del campo se reemplaza por la misma X del botón que cierra el menú; aparece solo cuando hay texto y borra la búsqueda.
- Código ✓ · Tarjeta de noticia destacada más baja: alto fijo de `--space-128` + `--space-96` (224 px).
- Código ✓ · Se quitan los datos de contacto de la franja inferior del panel.
- Código ✓ · Diving X se agrega a Portales (panel) y a la barra utilitaria, a la derecha de Portal Proveedores.

## 2026-10-20 · Desplegable de Inversionistas
- Código ✓ · Los ítems del desplegable pasan de Cuerpo (16 px) a UI/Navegación (14 px, semibold), más cerca de los accesos del header (UI/Botón, 15 px).

## 2026-10-20 · Logo en el header
- Código ✓ · El header usa el logo oficial (`assets/brand/logo-multix.svg`) como SVG en línea: letras en el color del tema (Navy 900 en claro, blanco en oscuro y sobre el hero) y la X en Coral 500 (`--color-bg-accent-hover`). Alto `--space-20` en mobile y tablet, `--space-24` en desktop; al 85% en el header compacto.
- Código ✓ · El footer usa el mismo logo: letras blancas y X en Coral 500 sobre Navy 950, alto `--space-24`.

## 2026-10-20 · Video en el hero de prueba
- Código ✓ · `pruebas/navegacion-hero.html` usa el video del hero (`assets/video/hero.mp4`) a pantalla completa, con el velo oscuro de `.hero__media`. Con `prefers-reduced-motion` el video se detiene y queda la imagen `assets/video/hero-poster.jpg` (comportamiento `video[data-hero-video]` en components.js).
- Código ✓ · Video comprimido para web con ffmpeg: de 4K 59,94 fps (147 MB) a 1080p 30 fps, H.264 High, sin audio, faststart (6,4 MB). Se versiona en el repositorio y se ve también en GitHub Pages.

## 2026-10-19 · Ajustes a la Etapa 1 (revisión de Felipe)
- Figma pendiente · Código ✓ · Header vuelve a dos filas en desktop: barra utilitaria (Portal Proveedores · Contacto · buscador · ES/EN) y fila principal con logo, accesos centrados y hamburguesa. Al hacer scroll la barra utilitaria se oculta y la fila principal se compacta (80 → 64 px); al volver arriba reaparece.
- Figma pendiente · Código ✓ · Menú hamburguesa rehecho según el prototipo de venta aprobado (`.nav-overlay`, `.mega--preview`): panel flotante con buscador y redes, tarjeta de vista previa dinámica, accesos "La compañía" y "Negocio" con ícono y descripción, franja de Portales · Recursos · Contacto; fondo oscurecido y desenfocado; entrada con desfase. Mobile a pantalla completa.
- Figma pendiente · Código ✓ · Íconos de los accesos del menú tomados del prototipo de venta.
- Código ✓ · Footer: Canal de Denuncias pasa a ser un enlace más en "Información"; se quita la tarjeta con borde y el botón coral.
- Código ✓ · base.css: `ul/ol[role="list"]` pasa a `:where()` (especificidad 0). Antes anulaba el padding de las listas de los componentes (desplegable, subpáginas del menú, slider de marcas, enlaces del footer).
- Código ✓ · El desenfoque del fondo del menú usa `blur(var(--space-12))` de forma provisoria (falta un token de desenfoque).

## 2026-10-19 · Etapa 1: header, menú y footer definitivos
- Figma pendiente · Código ✓ · Nueva estructura de navegación definida por Felipe; reemplaza la barra utilitaria y el mega menú del Figma (node 75-353). Header de una fila: Productos · Sustentabilidad · Inversionistas (desplegable con Inicio, Centro de Resultados, Gobernanza, Calendario y Eventos, Acción, Contacto), Portal Proveedores y Contacto, buscador, switch ES/EN y hamburguesa.
- Figma pendiente · Código ✓ · Variantes del header: sólido (interiores) y transparente sobre el hero (`variant="overlay"`); compacto al hacer scroll (96 → 64 px con transform); tema oscuro sobre secciones con `data-header-theme="dark"`. Mobile y tablet: logo, buscador y hamburguesa; se oculta al bajar y aparece al subir.
- Figma pendiente · Código ✓ · Menú hamburguesa (overlay tipo mega menú) con columna principal, columna secundaria con contacto y panel de vista previa. En mobile: pantalla completa, Inversionistas en acordeón e idioma dentro. Se elimina el mega menú por sección.
- Figma pendiente · Código ✓ · Footer definitivo: direcciones y teléfonos, Información, Personas y proveedores, Canal de Denuncias, redes sociales y copyright. Reemplaza el borrador.
- Figma pendiente · Código ✓ · Íconos de redes sociales (LinkedIn, Instagram, YouTube) dibujados en el estilo del kit.
- Código ✓ · `--shadow-card` se aplica al desplegable de Inversionistas y al panel del overlay, que reemplazan al mega menú (pendiente de confirmar).
- Código ✓ · Páginas de prueba `pruebas/navegacion-hero.html` y `pruebas/navegacion-interior.html` (con `css/pruebas.css`), variantes del header en kit.html y `.nojekyll` para GitHub Pages.

## 2026-10-19 · Columnas del mega menú
- Código ✓ · Las columnas del mega menú dejan el ancho fijo de 17% y toman el ancho de su contenido (`flex: 1 1 0` + `min-width: max-content`); el espacio sobrante se reparte entre ellas. Corrige el corte de "Información financiera" en 1280. Verificado en 1280 y 1440 con textos en español y en inglés de prueba (más largos).

## 2026-10-19 · Token de indicador
- Figma ✓ Código ✓ · Nuevo token `--border-indicator` (2px, border/indicator en Figma) para el subrayado de la sección activa del menú. `--border-focus` queda solo para el foco. Las pestañas no lo usan: en Figma la activa es una píldora rellena (Navy 900), sin línea indicadora.

## 2026-10-19 · Ajustes tras la revisión del kit
- Figma ✓ Código ✓ · Nuevos tokens de grosor de borde: `--border-thin` 1px, `--border-medium` 1,5px, `--border-focus` 2px. Todos los bordes, el foco visible y el campo en foco usan estos tokens; el contorno coral sobre oscuro pasa a `--border-medium`. CLAUDE.md 2.1: la excepción "1px para bordes" se reemplaza por "grosores de borde solo con los tokens --border-*".
- Figma ✓ Código ✓ · Paginación con botones de `--touch-target` (44px).
- Figma ✓ Código ✓ · Suscripción: etiqueta visible "Correo electrónico" sobre el campo; botón alineado abajo con el input, separado 16px.
- Figma ✓ Código ✓ · Botón terciario sin subrayado (se corrige ui-kit.md).
- Código ✓ · Matriz en mobile: divisor junto a la columna "Período" fija en lugar de sombra (responsive.md).
- Código ✓ · Anchos de columnas y bloques pasan de px fijos a proporciones (`fr`, `minmax()`, porcentajes). Regla agregada a CLAUDE.md 2.1; no se crean tokens de ancho.
- Código ✓ · Footer queda como borrador hasta definir la home (también la variante del header sobre el hero).

## 2026-10-19 · Construcción del kit en código
- Figma ✓ Código ✓ · Nuevo token `--shadow-card` (0 10px 30px Navy 950 al 8%), equivalente al estilo de efecto Sombra/Tarjeta. Única sombra del sistema: Último resultado, Próximo evento, Acción y Mega menú.
- Figma ✓ Código ✓ · Nuevos tokens de tamaño (colección Tamaño): `--icon-sm` 12, `--icon-md` 16, `--icon-lg` 20, `--size-cert-logo` 52, `--size-event-date` 88, `--size-progress` 10. Íconos consolidados en tres tamaños (14→16, 18→20).
- Código ✓ · Se construyen `kit.html`, `css/base.css`, `css/components.css`, `css/kit.css`, `js/layout.js` y `js/components.js` con todos los componentes de ui-kit.md (desktop y mobile).

## 2026-10-19 · Definición inicial (Propuesta A "Corporativo liviano")
- Figma ✓ Código ✓ · Se elige la propuesta A: Sora (títulos y cifras) + Manrope (cuerpo e interfaz). Reemplaza a Montserrat del prototipo de venta.
- Figma ✓ Código ✓ · Botón de acento: Coral 400 (#FF7A7A) con texto Ink 900; hover Coral 500 (#FF5959, original de marca). Se agregan variantes sobre fondo oscuro: acento relleno y contorno coral.
- Figma ✓ Código ✓ · Coral 600 (#C44545) reemplaza al Coral 700 como coral de texto (etiquetas, badges). Es el más claro que pasa AA sobre blanco y Offwhite.
- Figma ✓ Código ✓ · Se agrega Coral 100 (#EBE2DC) para figuras detrás de ilustraciones.
- Figma ✓ Código ✓ · Offwhite 50 (#F7F7F2) reemplaza a Fog 50 como fondo claro. Bordes (#DCD8CD) y fondo atenuado (#ECE9E1) pasan a versiones cálidas.
- Figma ✓ Código ✓ · La propuesta A se convierte a variables (Primitivos, Color, Espaciado, Radio, Layout, Movimiento y tipografía) y 16 estilos de texto. Espaciados normalizados a la escala (10→12, 14→16, 18→20, 36→40, etc.) y radio de 10 a 12px.
- Figma pendiente Código ✓ · Escala tipográfica móvil propuesta en tokens.css (display 40, título 1 32, título 2 26, título 3 20): validar en prototipo y llevar a Figma.
- Figma ✓ Código ✓ · Tokens de movimiento alineados al prototipo de venta: fast 200, slow 350, reveal 800ms; nuevos counter 1100ms, stagger 100ms y distancia de entrada 28px. Catálogo de animaciones en motion.md.
- Código ✓ · Regla del coral: Coral 600 para todo texto coral sobre claro; Coral 500 solo rellenos y gráficos sobre claro; sobre oscuro, texto y contorno en Coral 500.
- Figma pendiente · Composición con ilustración (círculo Coral 100 + cifras): agregar al kit. Pendiente definir el destacado del título (Sora no tiene cursiva).
