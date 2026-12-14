/* ==========================================================================
   Preguntas frecuentes · un solo lugar para todo el sitio
   Cada tema es una lista de [pregunta, respuesta (HTML)]. Las listas con
   data-faq="tema" se arman desde aquí (js/components.js: initFaqs): la página
   Preguntas frecuentes (todas, en pestañas) y la sección de cada página
   (Inversionistas, Productos, Sustentabilidad y Portal Proveedores: facturas y
   canal de denuncias). Un cambio aquí se ve en todas.
   ========================================================================== */
window.MX_FAQS = {
  inversionistas: [
    ["¿Dónde puedo encontrar la documentación referente a la próxima junta de accionistas?","Toda la información y documentación necesaria para la asistencia a las juntas de accionistas de la sociedad se puede encontrar en <a href=\"gobernanza.html#junta-de-accionistas\">Junta de Accionistas</a>."],
    ["¿Dónde se puede encontrar la información de resultados trimestrales?","La información se encuentra disponible en el <a href=\"centro-de-resultados.html#resultados-trimestrales\">Centro de Resultados</a>. Para cada entrega trimestral se podrá encontrar Estados Financieros, Análisis Razonado y Presentación de Resultados."],
    ["¿Cuándo se llevará a cabo la próxima entrega de resultados y/o próximos eventos relevantes?","Lo anterior se encuentra detallado en la sección de <a href=\"calendario.html\">Calendario</a>. Para cualquier información adicional, por favor contactar directamente a <a href=\"contacto-inversionistas.html\">Investor Relations</a>."],
    ["¿Dónde se encuentra la información referente a hechos esenciales?","El listado histórico de hechos esenciales publicados con la Comisión para el Mercado Financiero (CMF) se puede encontrar en <a href=\"gobernanza.html#hechos-esenciales\">Hechos Esenciales</a>."],
    ["¿Dónde se encuentra la memoria integrada de la compañía?","La última edición de la Memoria Anual integrada puede ser descargada directamente en <a href=\"centro-de-resultados.html#memoria-anual\">Memoria anual</a>."],
    ["¿Cuál es la estructura societaria de la compañía?","Multiexport Foods S.A. transa en la Bolsa de Comercio de Santiago y mantiene el control sobre su filial Multi X mediante una participación accionaria de 51%. Al cierre del 2025, el 64,43% de la propiedad de Multiexport Foods S.A. se encuentra en manos del grupo controlador, a través de distintas sociedades de inversión."]
  ],
  productos: [
    ["¿Qué productos de salmón ofrece Multi X?","Multi X produce y comercializa salmón fresco, congelado y ahumado, desde salmón entero, filetes y porciones hasta productos de valor agregado. Su portafolio responde a distintas necesidades de procesamiento, distribución y consumo."],
    ["¿En qué cortes y presentaciones está disponible el salmón de Multi X?","El portafolio incluye salmón entero eviscerado, con y sin cabeza; filetes en distintos trims; y porciones con o sin piel. Según el producto, existen presentaciones frescas o congeladas y alternativas de envasado al vacío. Las especificaciones se detallan en el catálogo."],
    ["¿De dónde proviene el salmón de Multi X y cómo se asegura su trazabilidad?","El salmón de Multi X se cultiva en el sur de Chile, en las regiones de Los Lagos, Aysén y Magallanes. Su integración vertical permite monitorear el producto desde la ova hasta el producto final. Los registros de lote y caja permiten seguir su recorrido hasta el cliente."],
    ["¿Multi X desarrolla productos de salmón a medida para clientes?","Multi X desarrolla productos de valor agregado para responder a las necesidades de clientes y mercados. Para evaluar una solución a medida, el cliente puede presentar al equipo comercial sus requerimientos de producto, formato y aplicación."],
    ["¿Qué certificaciones respaldan los productos y procesos de Multi X?","El programa de certificaciones de Multi X incluye BAP, ASC, IFS, BRCGS, Kosher e ISO 9001, 14001 y 45001. Abarca producción responsable, inocuidad, trazabilidad y sistemas de gestión. Su aplicación depende del producto, la instalación y el alcance de cada certificado."],
    ["¿Qué tipos de salmón ahumado produce Multi X?","Multi X ofrece salmón ahumado en frío y en caliente, en formatos como láminas y porciones. Su proceso incorpora humo natural de roble chileno para aportar sabor y textura. El portafolio incluye desarrollos de valor agregado para distintas aplicaciones y ocasiones de consumo."],
    ["¿Qué relación tienen Latitude 45 y Arka Fjord con Multi X?","Latitude 45 y Arka Fjord forman parte del portafolio de marcas de Multi X. Latitude 45 ofrece propuestas de salmón ahumado y congelado, mientras Arka Fjord presenta una propuesta de salmón ultra premium antártico, originario de Magallanes."],
    ["¿Dónde puedo consultar las especificaciones técnicas y contactar al equipo comercial de Multi X?","El catálogo descargable reúne información sobre productos, cortes, formatos, presentaciones y especificaciones técnicas. Para evaluar una necesidad específica o solicitar información adicional, el equipo comercial de Multi X está disponible en <a href=\"mailto:ventas@multi-xsalmon.com\">ventas@multi-xsalmon.com</a>."]
  ],
  sustentabilidad: [
    ["¿Qué es la Estrategia ABC?","Es la estrategia de sustentabilidad de Multi X. Cada letra es un pilar, Animal, Biósfera y Comunidades, que agrupa iniciativas y metas con seguimiento periódico. [contenido por definir]"],
    ["¿Dónde encuentro la Memoria Integrada?","En Sustentabilidad, en la sección Memoria integrada, donde puedes verla o descargarla en PDF; las anteriores están en Inversionistas › Centro de Resultados. [contenido por definir]"],
    ["¿Qué certificaciones tienen sus centros y plantas?","Contamos con BAP, ASC, MSC, ISO 9001, 14001 y 45001, IFS, BRCGS y Kosher. El detalle está en Sustentabilidad › Certificaciones y membresías. [contenido por definir]"],
    ["¿Cómo puede postular mi comunidad al Banco de Proyectos?","Escribe a nuestro equipo de Asuntos Corporativos y Sustentabilidad. [contenido por definir]"]
  ],
  proveedores: [
    ["¿Qué es el portal de facturas Infopag?","Muestra el detalle de tu cuenta corriente con el grupo Multi X, incluidas las fechas en que se pagaron tus facturas. No entrega información de pagos futuros: solo muestra los pagos ya realizados."],
    ["¿Qué puedo hacer en el portal?","Revisar el historial de tus facturas y la fecha en que se pagó cada una. Si es tu primera vez, revisa la guía de primeros pasos. [video por definir]"],
    ["¿Cómo desbloqueo mi clave?","[contenido por definir] En el sitio actual esta respuesta es un video."]
  ],
  denuncias: [
    ["¿Qué puedo denunciar?","Conductas contrarias al Código de Ética, al Código de conducta para proveedores o a la ley: por ejemplo, cohecho, conflictos de interés, fraude, acoso o incumplimientos de seguridad y medio ambiente. [contenido por definir]"],
    ["¿Puedo hacer la denuncia de forma anónima?","Sí. El canal es confidencial y permite denunciar sin identificarse. Si entregas tus datos, solo los conocerá el equipo a cargo de la investigación. [contenido por definir]"],
    ["¿Quién recibe y revisa la denuncia?","El canal es administrado por una empresa externa e independiente, que deriva cada denuncia al Encargado de Prevención de Delitos de Multi X. [contenido por definir]"],
    ["¿Cómo sé en qué estado está mi denuncia?","Al ingresarla recibes un código con el que puedes revisar su avance y responder preguntas en el mismo canal. [contenido por definir]"]
  ]
};
