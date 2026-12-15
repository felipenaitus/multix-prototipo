/* ==========================================================================
   Multi X · layout.js
   Componentes transversales como Web Components. Única definición del
   header, el footer y los bloques que se repiten en más de una página.
   Un cambio aquí se refleja en todas las páginas.

   <site-header variant current>             Header de dos filas + desplegable + menú hamburguesa
   <site-footer>                             Footer
   <season-strip label text href cta>        Franja temporal del hero
   <ir-contact name role-title phone email>  Contacto IR
   <ir-alerts email>                         Alertas al inversionista (suscripción)
   <chat-launcher>                           Botón flotante del asistente (se agrega solo)
   <sales-contact product>                   Botón flotante + formulario comercial
   <ir-subnav current>                       Sub-menú fijo de las páginas de Inversionistas
   <results-release label title meta href>   Presentación del último trimestre (temporal; inactive la oculta)
   <vertical-integration>                    Integración vertical (Del cultivo a la mesa): Productos e inicio

   Estilos en css/components.css. Íconos: sprite de Figma (UI Kit), salvo las
   redes sociales (linkedin, x, facebook, instagram), dibujadas en el mismo estilo
   y pendientes de llevar a Figma.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Íconos (trazos exportados de Figma, node 75-2) ---------- */
  var ICONS = {
    arrow: ['0 0 16 16', '2.25 3.25', 1.5, ['M0.75 4.75H10.75M6.75 8.75L10.75 4.75L6.75 0.75']],
    download: ['0 0 16 16', '2.25 1.75', 1.5, ['M5.75 0.75V8.75M9.25 5.25L5.75 8.75L2.25 5.25M0.75 11.75H10.75']],
    external: ['0 0 16 16', '3.25 2.75', 1.5, ['M9.25 6.75V0.75H3.25M9.25 0.75L0.75 9.25']],
    calendar: ['0 0 16 16', '1.75 1.25', 1.5, [
      'M2.25 2.25H10.25C11.0784 2.25 11.75 2.92157 11.75 3.75V10.75C11.75 11.5784 11.0784 12.25 10.25 12.25H2.25C1.42157 12.25 0.75 11.5784 0.75 10.75V3.75C0.75 2.92157 1.42157 2.25 2.25 2.25Z',
      'M0.75 5.75H11.75M3.75 0.75V3.75M8.75 0.75V3.75']],
    'chev-down': ['0 0 16 16', '3.25 5.25', 1.5, ['M0.75 0.75L4.75 4.75L8.75 0.75']],
    'chev-right': ['0 0 12 12', '3.9375 2.4375', 1.125, ['M0.5625 0.5625L3.5625 3.5625L0.5625 6.5625']],
    search: ['0 0 16 16', '1.75 1.75', 1.5, [
      'M9.75 5.25C9.75 7.73528 7.73528 9.75 5.25 9.75C2.76472 9.75 0.75 7.73528 0.75 5.25C0.75 2.76472 2.76472 0.75 5.25 0.75C7.73528 0.75 9.75 2.76472 9.75 5.25Z',
      'M8.75 8.75L12.25 12.25']],
    check: ['0 0 14 14', '2.1875 3.0625', 1.75, ['M0.875 4.37502L3.5 7.00002L8.75 0.875016']],
    close: ['0 0 16 16', '3.75 3.75', 1.5, ['M0.75 0.75L4.25 4.25M4.25 4.25L7.75 7.75M4.25 4.25L7.75 0.75M4.25 4.25L0.75 7.75']],
    doc: ['0 0 18 18', '3.65625 1.18125', 1.6875, [
      'M0.84375 0.84375H6.46875L9.84375 4.21875V14.7937H0.84375V0.84375Z',
      'M6.46875 0.84375V4.21875H9.84375M3.09375 8.94375H7.59375M3.09375 11.7562H7.59375']],
    globe: ['0 0 14 14', '1.53125 1.53125', 1.3125, [
      'M10.2812 5.46875C10.2812 8.12662 8.12662 10.2812 5.46875 10.2812C2.81088 10.2812 0.65625 8.12662 0.65625 5.46875C0.65625 2.81088 2.81088 0.65625 5.46875 0.65625C8.12662 0.65625 10.2812 2.81088 10.2812 5.46875Z',
      'M0.65625 5.46875H3.28125M3.28125 5.46875H7.65625M3.28125 5.46875C3.28125 7.30625 3.98125 8.88125 5.46875 10.2812C6.95625 8.88125 7.65625 7.30625 7.65625 5.46875M3.28125 5.46875C3.28125 3.63125 3.98125 2.05625 5.46875 0.65625C6.95625 2.05625 7.65625 3.63125 7.65625 5.46875M7.65625 5.46875H10.2812']],
    mail: ['0 0 16 16', '1.25 2.75', 1.5, [
      'M1.75 0.75H11.75C12.3023 0.75 12.75 1.19772 12.75 1.75V8.75C12.75 9.30229 12.3023 9.75 11.75 9.75H1.75C1.19772 9.75 0.75 9.30229 0.75 8.75V1.75C0.75 1.19772 1.19772 0.75 1.75 0.75Z',
      'M1.25 1.45L6.75 5.75L12.25 1.45']],
    pin: ['0 0 16 16', '0 0', 1.5, ['M8 14.5C8 14.5 3 10 3 6.5A5 5 0 0 1 13 6.5C13 10 8 14.5 8 14.5Z', 'M8 8.5A2 2 0 1 0 8 4.5A2 2 0 0 0 8 8.5Z']],
    phone: ['0 0 16 16', '1.75 1.75', 1.5, ['M1.75 0.75H4.25L5.45 3.75L3.85 4.85C4.20185 5.7025 4.71868 6.47706 5.37081 7.12919C6.02294 7.78132 6.7975 8.29815 7.65 8.65L8.75 7.05L11.75 8.25V10.75C11.75 11.0152 11.6446 11.2696 11.4571 11.4571C11.2696 11.6446 11.0152 11.75 10.75 11.75C5.75 11.75 0.75 6.75 0.75 1.75C0.75 1.48478 0.855357 1.23043 1.04289 1.04289C1.23043 0.855357 1.48478 0.75 1.75 0.75Z']],
    minus: ['0 0 18 18', '2.53125 8.15625', 1.6875, ['M0.84375 0.84375H12.0938']],
    plus: ['0 0 18 18', '2.53125 2.53125', 1.6875, ['M6.46875 0.84375V6.46875M6.46875 6.46875V12.0938M6.46875 6.46875H0.84375M6.46875 6.46875H12.0938']],
    // Mano tipo cursor (indica pasar el mouse para ver el video): dibujada en el estilo del kit, pendiente de Figma
    hand: ['0 0 16 16', '0 0', 1.5, ['M6 9V2.75A1.25 1.25 0 0 1 8.5 2.75V7.5', 'M8.5 6.75A1.25 1.25 0 0 1 11 6.75V8', 'M11 7.75A1.25 1.25 0 0 1 13.5 7.75V10.5C13.5 12.8 11.8 14.75 9.5 14.75H8.6C7.2 14.75 6.2 14.1 5.4 13L3 9.8A1.2 1.2 0 0 1 4.9 8.3L6 9.5']],
    up: ['0 0 14 14', '3.0625 2.1875', 1.75, ['M3.9375 9.1875V0.875M7 3.9375L3.9375 0.875L0.875 3.9375']],
    // Íconos representativos (40 px, --icon-xl): dibujados en el estilo del kit,
    // pendientes de llevar a Figma. Áreas de trabajo de Trabaja con Nosotros
    'agua-dulce': ['0 0 32 32', '0 0', 1.5, ['M16 4C16 4 7 14.5 7 20A9 9 0 0 0 25 20C25 14.5 16 4 16 4Z', 'M11.5 20.5A4.5 4.5 0 0 0 16 25']],
    'agua-mar': ['0 0 32 32', '0 0', 1.5, ['M3 11Q7 7 11 11T19 11T27 11', 'M3 17Q7 13 11 17T19 17T27 17', 'M3 23Q7 19 11 23T19 23T27 23']],
    planta: ['0 0 32 32', '0 0', 1.5, ['M4 27V15L11 19V15L18 19V5H23V27Z', 'M23 13H28V27H23', 'M3 27H29', 'M8 23H10M13 23H15M18 23H19']],
    salmon: ['0 0 32 32', '0 0', 1.5, ['M29 16C26 11.5 21.5 9.5 16.5 9.5C12.5 9.5 9.5 11.5 7 14.5L3 11V21L7 17.5C9.5 20.5 12.5 22.5 16.5 22.5C21.5 22.5 26 20.5 29 16Z', 'M14.5 9.8L17.5 6.5L20 10', 'M23 12.5C22 14.5 22 17.5 23 19.5']],
    cerdo: ['0 0 32 32', '0 0', 1.5, ['M8 12H21C24 12 26 13.5 26.5 16H28.5V19.5H26.5C26 21.5 24 22.5 21 22.5H8C5.8 22.5 4.5 20.8 4.5 17.3C4.5 13.8 5.8 12 8 12Z', 'M20 12L21.5 8.5L23.5 12.3', 'M8.5 22.5V26M12 22.5V26M18.5 22.5V26M22 22.5V26', 'M4.6 15.5C3 15 2.5 13.5 3.5 12.5']],
    pollo: ['0 0 32 32', '0 0', 1.5, ['M5 11L8.5 14C10 12.5 12.5 12 15 12.5H19.5V11.5C19.5 9.3 21.3 7.5 23.5 7.5C25.7 7.5 27 9.3 27 11.5V12.5L29.5 13.5L27 15C26.5 19.5 23 22.5 18 22.5H14C9.5 22.5 6 19.5 5.5 15Z', 'M22 7.8L22.8 5.5L24.3 7.2L25.5 5.8L25.8 8.3', 'M11.5 16.5C13.5 18.5 16.5 19 19 17', 'M14 22.5V26.5M18 22.5V26.5M12.5 26.5H15.5M16.5 26.5H19.5']],
    vacuno: ['0 0 32 32', '0 0', 1.5, ['M6.5 12H21.5L23.5 10.5L27.5 11.5L29.5 16.5L27.5 18.5L24.5 17.5L22.5 16V21.5H6.5C5.7 21.5 5 20.8 5 20V13.5C5 12.7 5.7 12 6.5 12Z', 'M24.3 10.8L24 8', 'M7.5 21.5V26M10.5 21.5V26M17.5 21.5V26M20.5 21.5V26', 'M5 13.5C3.5 14.5 3.3 17 3.8 19.5']],
    mensaje: ['0 0 32 32', '0 0', 1.5, ['M5 7H27A1 1 0 0 1 28 8V21A1 1 0 0 1 27 22H13L7 27V22H5A1 1 0 0 1 4 21V8A1 1 0 0 1 5 7Z', 'M10 13H22', 'M10 17H18']],
    registro: ['0 0 32 32', '0 0', 1.5, ['M9 6H23A1 1 0 0 1 24 7V27A1 1 0 0 1 23 28H9A1 1 0 0 1 8 27V7A1 1 0 0 1 9 6Z', 'M12 4H20V8H12Z', 'M12 17L15 20L21 14']],
    escudo: ['0 0 32 32', '0 0', 1.5, ['M16 4L26 8V15C26 21 21.5 25.5 16 28C10.5 25.5 6 21 6 15V8Z', 'M12 16L15 19L20.5 13']],
    gestion: ['0 0 32 32', '0 0', 1.5, ['M5 11H27A1 1 0 0 1 28 12V25A1 1 0 0 1 27 26H5A1 1 0 0 1 4 25V12A1 1 0 0 1 5 11Z', 'M12 11V8A1 1 0 0 1 13 7H19A1 1 0 0 1 20 8V11', 'M4 17H28', 'M16 15.5V18.5']],
    // Redes sociales: dibujadas en el estilo del kit (no vienen de Figma)
    linkedin: ['0 0 16 16', '0 0', 1.5, ['M4 2.5H12A1.5 1.5 0 0 1 13.5 4V12A1.5 1.5 0 0 1 12 13.5H4A1.5 1.5 0 0 1 2.5 12V4A1.5 1.5 0 0 1 4 2.5Z', 'M5.5 7V11M5.5 5V5.01M8 11V7M8 9C8 7.9 8.9 7 10 7S11.5 7.6 11.5 8.5V11']],
    instagram: ['0 0 16 16', '0 0', 1.5, ['M5.5 2.5H10.5A3 3 0 0 1 13.5 5.5V10.5A3 3 0 0 1 10.5 13.5H5.5A3 3 0 0 1 2.5 10.5V5.5A3 3 0 0 1 5.5 2.5Z', 'M10.5 8A2.5 2.5 0 1 1 5.5 8A2.5 2.5 0 0 1 10.5 8Z', 'M11.25 4.75V4.76']],
    x: ['0 0 24 24', '0 0', 2.25, ['M4 4H8.5L20 20H15.5Z', 'M19.5 4.5L13.3 11.4M4.5 19.5L10.7 12.6']],
    whatsapp: ['0 0 16 16', '0 0', 1.5, ['M4.9 12.6A5.5 5.5 0 1 0 3.4 11L2.5 13.5Z', 'M6 6.2C6 8.4 7.6 10 9.8 10L10.6 9.1L9.4 8.4L8.8 8.9C8 8.5 7.5 8 7.1 7.2L7.6 6.6L6.9 5.4Z']],
    facebook: ['4 3 18 18', '0 0', 1.7, ['M14.5 21V13.5H17L17.5 10.5H14.5V8.5C14.5 7.6 14.9 7 16.1 7H17.6V4.3C17.2 4.2 16.3 4.1 15.3 4.1C12.9 4.1 11.4 5.5 11.4 8.1V10.5H8.8V13.5H11.4V21']]
  };

  function injectSprite() {
    if (document.getElementById('mx-icons')) return;
    var symbols = Object.keys(ICONS).map(function (name) {
      var d = ICONS[name];
      var paths = d[3].map(function (p) {
        return '<path d="' + p + '" stroke-width="' + d[2] + '"/>';
      }).join('');
      return '<symbol id="i-' + name + '" viewBox="' + d[0] + '"><g transform="translate(' + d[1] + ')">' + paths + '</g></symbol>';
    }).join('');
    var holder = document.createElement('div');
    holder.innerHTML = '<svg id="mx-icons" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">' + symbols + '</svg>';
    document.body.insertBefore(holder.firstChild, document.body.firstChild);
  }

  /* Devuelve el SVG de un ícono. size: 'sm' (12) · 'md' (16, por defecto) · 'lg' (20). */
  function icon(name, size, extra) {
    var cls = 'icon icon--' + name + (size && size !== 'md' ? ' icon--' + size : '') + (extra ? ' ' + extra : '');
    return '<svg class="' + cls + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  /* Logo Multi X (assets/brand/logo-multix.svg). Letras en currentColor (siguen el tema
     del header) y la X en Coral 500 (--color-bg-accent-hover). */
  var LOGO_PATHS = '<path d="M17.8844 17.0165V22.1192C17.8844 22.2235 17.9734 22.3104 18.0799 22.3104H22.6014C22.7081 22.3104 22.7971 22.2235 22.7971 22.1192V0.191133C22.7971 0.0868783 22.7081 0 22.6014 0H18.0919C18.0207 0 17.9615 0.0347513 17.9259 0.0926703L13.6889 6.79969C12.5333 8.63572 12.0415 9.49291 11.834 9.8578C11.6681 10.1474 11.6089 10.2459 11.4193 10.2459C11.1941 10.2459 11.1407 10.1474 10.9748 9.8578C10.7615 9.49291 10.2696 8.62992 9.12 6.79969L4.87111 0.0926703C4.83556 0.0347513 4.77037 0 4.70519 0H0.201481C0.0888889 0 0 0.0868783 0 0.191133V22.1192C0 22.2235 0.0888889 22.3104 0.195556 22.3104H4.71111C4.81778 22.3104 4.90667 22.2235 4.90667 22.1192V17.0165C4.90667 13.0955 4.79999 10.5992 4.75852 9.52766C4.72888 8.79209 4.72888 8.79209 4.82963 8.68783C4.88889 8.62992 4.96592 8.59517 5.04889 8.59517C5.28 8.59517 5.28 8.59517 7.00445 11.4621C7.22963 11.8329 7.40148 12.1225 7.45482 12.2093L10.0563 16.5532C10.0919 16.6112 10.157 16.6459 10.2281 16.6459H12.563C12.6341 16.6459 12.6993 16.6112 12.7348 16.5532L15.3363 12.2151C15.3897 12.1283 15.5615 11.8386 15.7866 11.4679C17.5111 8.60096 17.5111 8.60096 17.7126 8.60096C17.7955 8.60096 17.9081 8.63572 17.9674 8.69363C18.0681 8.79209 18.0681 8.79209 18.0385 9.52187C17.9911 10.5818 17.8844 13.078 17.8844 17.0165Z"/><path d="M49.7896 0.191133C49.7896 0.0868784 49.7007 0 49.5941 0H44.9778C44.8711 0 44.7822 0.0868784 44.7822 0.191133V12.302C44.7822 16.2925 43.1348 18.2329 39.7511 18.2329C36.3674 18.2329 34.72 16.2925 34.72 12.302V0.191133C34.72 0.0868784 34.6311 0 34.5244 0H29.9082C29.8015 0 29.7126 0.0868784 29.7126 0.191133V12.4294C29.7126 18.9047 33.4637 22.7679 39.7511 22.7679C46.0386 22.7679 49.7955 18.9047 49.7955 12.4294V0.191133H49.7896Z"/><path d="M91.3067 4.54084C91.4134 4.54084 91.5022 4.45397 91.5022 4.34971V0.191133C91.5022 0.0868783 91.4134 0 91.3067 0H72.5216C72.4149 0 72.3259 0.0868783 72.3259 0.191133V4.34392C72.3259 4.44817 72.4149 4.53506 72.5216 4.53506H78.5482C78.9926 4.53506 79.36 4.88836 79.36 5.32854V22.1192C79.36 22.2235 79.4489 22.3104 79.5556 22.3104H84.1719C84.2785 22.3104 84.3674 22.2235 84.3674 22.1192V5.33433C84.3674 4.89994 84.729 4.54084 85.1793 4.54084H91.3067Z"/><path d="M101.387 22.3104C101.493 22.3104 101.582 22.2235 101.582 22.1192V0.191133C101.582 0.0868783 101.493 0 101.387 0H96.7703C96.6638 0 96.5748 0.0868783 96.5748 0.191133V22.1192C96.5748 22.2235 96.6638 22.3104 96.7703 22.3104H101.387Z"/><path d="M57.5349 0C57.4282 0 57.3394 0.0868783 57.3394 0.191133V17.0281C57.3394 19.9415 59.763 22.3104 62.7438 22.3104H73.2386C73.3452 22.3104 73.4341 22.2235 73.4341 22.1192V17.9664C73.4341 17.8622 73.3452 17.7753 73.2386 17.7753H64.0534C63.117 17.7753 62.3526 17.0281 62.3526 16.1131V0.191133C62.3526 0.0868783 62.2637 0 62.157 0H57.5349Z"/><path class="logo__accent" d="M116.753 21.9521C116.646 22.0853 116.735 22.288 116.912 22.2996C120.119 22.4849 123.182 21.0833 125.09 18.5927L127.443 15.5172C127.603 15.3088 127.449 15.0076 127.182 15.0076H123.733C122.767 15.0076 121.855 15.4478 121.268 16.2007L116.753 21.9521Z"/><path class="logo__accent" d="M116.699 0.799727L125.013 11.4163L127.835 15.0072L131.253 19.467C132.623 21.2567 134.779 22.3108 137.073 22.3108H138.377C138.785 22.3108 139.022 21.8532 138.773 21.5289L131.781 12.4994C131.247 11.8101 131.247 10.8487 131.787 10.1652L139.141 0.799727C139.39 0.481174 139.159 0.0178223 138.743 0.0178223H137.5C135.206 0.0178223 133.049 1.07774 131.674 2.87322L128.356 7.21715C128.155 7.47778 127.757 7.47778 127.556 7.21715L124.99 3.82889C123.171 1.43104 120.302 0.0178223 117.251 0.0178223H117.084C116.681 0.0178223 116.444 0.475382 116.699 0.799727Z"/><path d="M145.102 11.1728C146.149 11.1728 146.999 10.343 146.999 9.31935C146.999 8.29574 146.149 7.46594 145.102 7.46594C144.055 7.46594 143.206 8.29574 143.206 9.31935C143.206 10.343 144.055 11.1728 145.102 11.1728Z"/><path d="M155.621 9.79986L150.572 3.2666C148.996 1.22785 146.531 0.0289307 143.917 0.0289307C143.514 0.0289307 143.289 0.480698 143.526 0.793461L150.957 10.3964C151.236 10.7555 151.236 11.2536 150.951 11.6127L143.159 21.5458C142.915 21.8586 143.141 22.3103 143.544 22.3103H143.568C146.133 22.3103 148.558 21.1346 150.11 19.1364L155.621 12.0355C156.13 11.3753 156.13 10.4659 155.621 9.79986Z"/>';
  function logo() {
    return '<svg class="logo" viewBox="0 0 156 22.7737" fill="currentColor" aria-hidden="true" focusable="false">' + LOGO_PATHS + '</svg>';
  }

  window.MX = window.MX || {};

  /* ¿El fondo visible en (x, y) es oscuro? Recorre las capas de arriba hacia abajo
     y toma la primera con color de fondo opaco y visible. Lo usan el botón de chat
     y el cursor (components.js). skip: elemento a ignorar (el propio botón). */
  window.MX.isDarkAt = function (x, y, skip) {
    var stack = document.elementsFromPoint(x, y);
    for (var i = 0; i < stack.length; i++) {
      var el = stack[i];
      if (skip && (el === skip || skip.contains(el))) continue;
      var s = getComputedStyle(el);
      if (parseFloat(s.opacity) < 0.5 || s.visibility === 'hidden') continue;
      // Menú abierto desde tablet: fondo oscurecido con una capa ::before (Navy 950).
      // En mobile el menú es blanco a pantalla completa y se sigue de largo.
      if (el.classList && el.classList.contains('menu-overlay__scrim') &&
          window.matchMedia('(min-width: 768px)').matches) return true;
      // rgb()/rgba() vienen en 0–255; color(srgb …) (por ejemplo, de color-mix) en 0–1
      var bg = s.backgroundColor;
      var max = bg.indexOf('color(') === 0 ? 1 : 255;
      var m = bg.match(/[\d.]+/g);
      if (m && (m.length < 4 || parseFloat(m[3]) > 0.5)) {
        return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / max < 0.5;
      }
    }
    return false;
  };
  window.MX.icon = icon;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var uid = 0;
  function nextId(prefix) {
    uid += 1;
    return prefix + '-' + uid;
  }

  /* Raíz del sitio, a partir de la ubicación de este script (js/layout.js).
     Permite usar el header y el footer desde subcarpetas (por ejemplo, pruebas/). */
  var ROOT = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? new URL('../', s).href : '';
  })();

  // Enlaces internos: relativos a la raíz del sitio (funciona también desde pruebas/)
  function url(href) {
    return !href || href.charAt(0) === '#' || /^[a-z]+:/i.test(href) ? (href || '#') : ROOT + href;
  }

  function telHref(phone) {
    return 'tel:' + String(phone).replace(/[^\d+]/g, '');
  }

  /* ---------- Arquitectura de navegación (Etapa 1, ajustada) ----------
     Páginas aún no construidas apuntan a "#". [contenido por definir] en textos. */
  // id: identifica la página en el sub-menú (<ir-subnav current="...">); short: nombre en el sub-menú
  var INVESTOR_PAGES = [
    { id: 'inicio', label: 'Ir a Inversionistas', short: 'Inversionistas', href: 'inversionistas.html', home: true },
    { id: 'resultados', label: 'Centro de Resultados', href: 'centro-de-resultados.html' },
    { id: 'gobernanza', label: 'Gobernanza', href: 'gobernanza.html' },
    { id: 'calendario', label: 'Calendario y Eventos', href: 'calendario.html' },
    { id: 'accion', label: 'Acción', href: 'accion.html' },
    { id: 'contacto', label: 'Contacto', href: 'contacto-inversionistas.html' }
  ];

  // Accesos visibles en la fila principal del header (desktop), centrados
  var HEADER_MAIN = [
    { id: 'nosotros', label: 'Nosotros', href: 'nosotros.html' },
    { id: 'productos', label: 'Productos', href: 'productos.html' },
    { id: 'sustentabilidad', label: 'Sustentabilidad', href: 'sustentabilidad.html' },
    { id: 'inversionistas', label: 'Inversionistas', href: 'inversionistas.html', children: INVESTOR_PAGES }
  ];

  // Barra utilitaria (desktop). Diving X se agrega cuando esté listo.
  var UTILITY = [
    { label: 'Contacto', href: 'contacto.html' },
    { label: 'Noticias', href: 'noticias.html' }
  ];

  /* Panel del menú hamburguesa (según el prototipo de venta aprobado:
     .nav-overlay / .mega--preview). Cada acceso muestra solo su nombre. */
  var MENU_GROUPS = [
    {
      title: 'La compañía',
      items: [
        { id: 'nosotros', label: 'Nosotros', href: 'nosotros.html' },
        { id: 'trabaja', label: 'Trabaja con Nosotros', href: 'trabaja-con-nosotros.html' },
        { id: 'proveedores', label: 'Portal Proveedores', href: 'proveedores.html' },
        { id: 'noticias', label: 'Noticias', href: 'noticias.html' }
      ]
    },
    {
      title: 'Negocio',
      items: [
        { id: 'productos', label: 'Productos', href: 'productos.html' },
        { id: 'sustentabilidad', label: 'Sustentabilidad', href: 'sustentabilidad.html' },
        { id: 'inversionistas', label: 'Inversionistas', href: 'inversionistas.html' }
      ]
    }
  ];

  // Tarjeta fija del menú: noticia destacada (no cambia con el hover de los accesos)
  var FEATURED = {
    tag: 'Noticias · Septiembre de 2026',
    label: 'Multi X reduce 78% su accidentabilidad y cumple tres años sin accidentes graves ni fatales',
    image: 'assets/img/noticias/accidentabilidad.jpg',
    cta: 'Leer noticia',
    href: 'noticia.html?id=accidentabilidad'
  };

  // internal: página del sitio (sin pestaña nueva ni ícono de enlace externo).
  // Vacío por decisión de Felipe: Portal Proveedores está en "La compañía" y
  // Diving X se agrega cuando esté listo. Sin enlaces, "Portales" no se muestra.
  var MENU_PORTALS = [];
  // external: sitio externo (pestaña nueva e ícono de enlace externo, como en Portales)
  var MENU_RESOURCES = [
    { label: 'Contacto', href: 'contacto.html' },
    { label: 'Preguntas Frecuentes', href: 'preguntas-frecuentes.html' },
    { label: 'Canal de Denuncias', href: 'https://mef.integridadcorporativa.cl/', external: true }
  ];

  var LANGS = [
    { code: 'ES', lang: 'es', label: 'Español', href: '#', current: true },
    { code: 'EN', lang: 'en', label: 'English', href: '#' }
  ];

  var CONTACT = {
    phone: '+56 65 248 3700',
    email: 'contacto@multi-x.cl'
  };

  var OFFICES = [
    { name: 'Puerto Montt, Chile', flag: 'cl', country: 'Chile', address: 'Cardonal 2501, Puerto Montt, Región de Los Lagos', phone: '+56 65 2483 700' },
    { name: 'Santiago, Chile', flag: 'cl', country: 'Chile', address: 'Isidora Goyenechea 3621, Piso 17, Las Condes, Región Metropolitana', phone: '+56 2 2430 1200' },
    { name: 'Miami, Estados Unidos', flag: 'us', country: 'Estados Unidos', address: '703 Waterford Way Suite 510, Miami, FL 33126', phone: '+1 305 647 2590' }
  ];

  var SOCIAL = [
    { id: 'linkedin', label: 'LinkedIn', href: '#' },
    { id: 'x', label: 'X', href: '#' },
    { id: 'facebook', label: 'Facebook', href: '#' },
    { id: 'instagram', label: 'Instagram', href: '#' }
  ];

  // Switch de idioma sintético: "ES | EN", el idioma activo en semibold y color pleno
  function langSwitch(extraCls) {
    return '<div class="lang-switch' + (extraCls ? ' ' + extraCls : '') + '" role="group" aria-label="Idioma">' +
      LANGS.map(function (l) {
        return '<a class="lang-switch__item hit" href="' + l.href + '" lang="' + l.lang + '" hreflang="' + l.lang + '"' +
          (l.current ? ' aria-current="true"' : '') + ' aria-label="' + esc(l.label) + '">' + esc(l.code) + '</a>';
      }).join('<span class="lang-switch__sep" aria-hidden="true"></span>') +
      '</div>';
  }

  function socialList(extraCls) {
    return '<ul class="social' + (extraCls ? ' ' + extraCls : '') + '" role="list">' +
      SOCIAL.map(function (s) {
        return '<li><a class="social__link" href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + ' (abre en una pestaña nueva)">' + icon(s.id, 'md') + '</a></li>';
      }).join('') +
      '</ul>';
  }

  var desktopMq = window.matchMedia('(min-width: 1024px)');
  var mobileMq = window.matchMedia('(max-width: 767px)');
  var hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ======================================================================
     <site-header>
       Dos filas en desktop: barra utilitaria (Contacto · Noticias ·
       ES/EN; el buscador está en el menú) y fila principal (logo · accesos centrados · hamburguesa).
       variant="overlay"   Transparente sobre el hero; pasa a sólido al hacer scroll.
       (sin variant)       Sólido desde el inicio (páginas interiores).
       current="..."       Acceso activo (nosotros | productos | sustentabilidad | inversionistas).
       demo + demo-state   Solo kit.html: estado fijo (transparent | light | compact).
     Al hacer scroll la barra utilitaria se oculta y la fila principal se compacta.
     Fuera del hero (o en páginas sin hero) el header es siempre blanco.
     ====================================================================== */
  class SiteHeader extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();

      var demo = this.hasAttribute('demo');
      var current = (this.getAttribute('current') || '').toLowerCase();
      var ddId = nextId('dd-inversionistas');
      var menuId = nextId('menu-overlay');
      var searchId = nextId('menu-search');

      this.classList.add('site-header');
      if (this.getAttribute('variant') === 'overlay') this.classList.add('site-header--overlay');
      if (demo) this.classList.add('site-header--demo');
      if (!demo) this.setAttribute('role', 'banner');

      var nav = HEADER_MAIN.map(function (item) {
        var cur = item.id === current ? ' is-current' : '';
        if (item.children) {
          return '<li class="nav__item nav__item--dropdown">' +
            '<button type="button" class="nav__link' + cur + '" aria-expanded="false" aria-controls="' + ddId + '" aria-haspopup="true">' +
              esc(item.label) + icon('chev-down', 'sm') +
            '</button>' +
            '<ul class="dropdown" id="' + ddId + '" role="list">' +
              item.children.map(function (c) {
                // El acceso a la portada se distingue de las subpáginas y va separado por un divisor
                if (c.home) {
                  return '<li class="dropdown__home"><a class="dropdown__link dropdown__link--home" href="' + url(c.href) + '">' + esc(c.label) + '</a></li>';
                }
                return '<li><a class="dropdown__link" href="' + url(c.href) + '">' + esc(c.label) + '</a></li>';
              }).join('') +
            '</ul>' +
          '</li>';
        }
        return '<li class="nav__item"><a class="nav__link' + cur + '" href="' + url(item.href) + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(item.label) + '</a></li>';
      }).join('');

      var bar =
        '<div class="header__bar">' +
          '<div class="header__bg" aria-hidden="true"></div>' +
          '<div class="header__utility">' +
            '<div class="container header__utility-inner">' +
              '<ul class="header__utility-list" role="list">' +
                UTILITY.map(function (l) { return '<li><a class="hit" href="' + l.href + '">' + esc(l.label) + '</a></li>'; }).join('') +
              '</ul>' +
              langSwitch('header__lang') +
            '</div>' +
          '</div>' +
          '<div class="container header__inner">' +
            '<a class="header__logo" href="' + ROOT + 'index.html" aria-label="Multi X, ir al inicio">' + logo() + '</a>' +
            '<nav class="header__nav" aria-label="Principal"><ul class="nav__list" role="list">' + nav + '</ul></nav>' +
            '<div class="header__tools">' +
              '<button type="button" class="header__icon-btn header__search-mobile" data-open-search aria-haspopup="dialog" aria-label="Buscar en el sitio">' + icon('search', 'lg') + '</button>' +
              '<button type="button" class="header__icon-btn" data-menu-toggle aria-expanded="false"' + (demo ? '' : ' aria-controls="' + menuId + '"') + ' aria-label="Abrir menú">' +
                '<span class="burger" aria-hidden="true"><span></span><span></span><span></span></span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      var groups = MENU_GROUPS.map(function (g, gi) {
        return '<div class="menu-group">' +
          '<p class="t-label menu-group__title">' + esc(g.title) + '</p>' +
          '<ul class="menu-group__list" role="list">' +
            g.items.map(function (item, i) {
              // Solo el nombre: sin ícono, sin descripción y sin subpáginas
              var cur = item.id === current ? ' is-current' : '';
              var step = ' style="--step:' + Math.min(i, 3) + '"';
              return '<li class="menu-item"' + step + '><a class="menu-link' + cur + '" href="' + url(item.href) + '">' +
                '<span class="menu-link__name">' + esc(item.label) + '</span></a></li>';
            }).join('') +
          '</ul>' +
        '</div>';
      }).join('');

      var overlay = demo ? '' :
        '<div class="menu-overlay" id="' + menuId + '">' +
          '<div class="menu-overlay__scrim" data-menu-close aria-hidden="true"></div>' +
          '<div class="container menu-overlay__wrap">' +
            '<div class="menu-panel" role="dialog" aria-modal="true" aria-label="Menú">' +
              '<div class="menu-panel__search">' +
                '<form class="menu-search" role="search" action="' + url('buscar.html') + '">' +
                  '<label class="visually-hidden" for="' + searchId + '">Buscar en el sitio</label>' +
                  icon('search', 'lg') +
                  '<input class="menu-search__input" id="' + searchId + '" name="q" type="search" placeholder="Buscar en el sitio" autocomplete="off" required>' +
                  // Borrar búsqueda: misma X que cierra el menú (hamburguesa abierta)
                  '<button type="button" class="menu-search__clear" aria-label="Borrar búsqueda" hidden>' +
                    '<span class="burger burger--x" aria-hidden="true"><span></span><span></span><span></span></span>' +
                  '</button>' +
                  // Buscar: aparece junto a la X al escribir (también se busca con Enter)
                  '<button type="submit" class="btn btn--secondary btn--sm hit menu-search__submit" hidden>Buscar</button>' +
                '</form>' +
              '</div>' +
              '<div class="menu-panel__body">' +
                '<div class="menu-panel__groups">' + groups + '</div>' +
                '<a class="menu-preview" href="' + FEATURED.href + '">' +
                  '<span class="menu-preview__media"><img src="' + ROOT + FEATURED.image + '" alt="" loading="lazy" decoding="async"></span>' +
                  '<span class="menu-preview__content">' +
                    '<span class="t-label menu-preview__tag">' + esc(FEATURED.tag) + '</span>' +
                    '<span class="menu-preview__title" title="' + esc(FEATURED.label) + '">' + esc(FEATURED.label) + '</span>' +
                    '<span class="menu-preview__cta">' + esc(FEATURED.cta) + icon('arrow', 'md', 'icon--arrow') + '</span>' +
                  '</span>' +
                '</a>' +
              '</div>' +
              '<div class="menu-panel__foot">' +
                (MENU_PORTALS.length ? '<div class="menu-foot-group"><p class="t-label menu-foot-group__title">Portales</p><ul class="menu-foot-group__list" role="list">' +
                  MENU_PORTALS.map(function (l) {
                    return l.internal
                      ? '<li><a href="' + l.href + '">' + esc(l.label) + '</a></li>'
                      : '<li><a href="' + l.href + '" target="_blank" rel="noopener">' + esc(l.label) + icon('external') + '<span class="visually-hidden"> (abre en una pestaña nueva)</span></a></li>';
                  }).join('') +
                '</ul></div>' : '') +
                '<div class="menu-foot-group"><p class="t-label menu-foot-group__title">Recursos</p><ul class="menu-foot-group__list" role="list">' +
                  MENU_RESOURCES.map(function (l) {
                    return l.external
                      ? '<li><a href="' + l.href + '" target="_blank" rel="noopener">' + esc(l.label) + icon('external') + '<span class="visually-hidden"> (abre en una pestaña nueva)</span></a></li>'
                      : '<li><a href="' + l.href + '">' + esc(l.label) + '</a></li>';
                  }).join('') +
                '</ul></div>' +
                '<div class="menu-panel__extras">' + langSwitch('menu-panel__lang') + socialList('menu-panel__social') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      this.innerHTML = (demo ? '' : '<a class="skip-link" href="#main">Saltar al contenido</a>') + bar + overlay;

      this._bindDropdown();

      if (demo) {
        var state = this.getAttribute('demo-state') || 'light';
        this.dataset.state = state === 'transparent' ? 'transparent' : 'solid';
        this.dataset.tone = state === 'dark' || state === 'transparent' ? 'dark' : 'light';
        this.classList.toggle('is-compact', state === 'compact');
        // En el kit, la hamburguesa y el buscador de los ejemplos abren el menú real de la página
        this.querySelectorAll('[data-menu-toggle], [data-open-search]').forEach(function (b) {
          b.addEventListener('click', function (e) {
            e.stopPropagation();
            var main = document.querySelector('site-header:not([demo])');
            if (main && main._setMenu) main._setMenu(true);
          });
        });
        return;
      }

      this._bindMenu();
      this._bindScroll();
    }

    /* --- Desplegable de Inversionistas: mouse y teclado --- */
    _bindDropdown() {
      var item = this.querySelector('.nav__item--dropdown');
      if (!item) return;
      var btn = item.querySelector('.nav__link');
      var list = item.querySelector('.dropdown');
      var links = Array.prototype.slice.call(list.querySelectorAll('a'));
      var timer = null;

      function open(focusIndex) {
        clearTimeout(timer);
        btn.setAttribute('aria-expanded', 'true');
        item.classList.add('is-open');
        if (typeof focusIndex === 'number') links[(focusIndex + links.length) % links.length].focus();
      }
      function close(returnFocus) {
        clearTimeout(timer);
        btn.setAttribute('aria-expanded', 'false');
        item.classList.remove('is-open');
        if (returnFocus) btn.focus();
      }
      this._closeDropdown = close;

      btn.addEventListener('click', function () {
        if (btn.getAttribute('aria-expanded') === 'true') close();
        else open();
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); open(0); }
        if (e.key === 'ArrowUp') { e.preventDefault(); open(-1); }
      });
      list.addEventListener('keydown', function (e) {
        var i = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
        if (e.key === 'Home') { e.preventDefault(); links[0].focus(); }
        if (e.key === 'End') { e.preventDefault(); links[links.length - 1].focus(); }
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { e.stopPropagation(); close(true); }
      });
      item.addEventListener('focusout', function (e) {
        if (!item.contains(e.relatedTarget)) close();
      });
      item.addEventListener('mouseenter', function () { if (hoverMq.matches) open(); });
      item.addEventListener('mouseleave', function () {
        if (!hoverMq.matches) return;
        clearTimeout(timer);
        timer = setTimeout(close, 200);
      });
      document.addEventListener('click', function (e) {
        if (!item.contains(e.target)) close();
      });
    }

    /* --- Menú hamburguesa (panel flotante; pantalla completa en mobile) --- */
    _bindMenu() {
      var self = this;
      var btn = this.querySelector('[data-menu-toggle]');
      var overlay = this.querySelector('.menu-overlay');
      var panel = overlay.querySelector('.menu-panel');
      function setMenu(open) {
        if (self._closeDropdown) self._closeDropdown();
        self.classList.toggle('is-menu-open', open);
        self.classList.remove('is-hidden');
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        overlay.classList.toggle('is-open', open);
        document.body.classList.toggle('is-locked', open);
        self._update();
        if (open) {
          setTimeout(function () {
            var input = overlay.querySelector('.menu-search__input');
            if (input) input.focus();
          }, 60);
        }
      }
      this._setMenu = setMenu;

      btn.addEventListener('click', function () {
        setMenu(btn.getAttribute('aria-expanded') !== 'true');
      });

      // El ícono de buscar (barra utilitaria y header mobile) abre el menú, donde está el buscador
      this.querySelectorAll('[data-open-search]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (btn.getAttribute('aria-expanded') === 'true') {
            overlay.querySelector('.menu-search__input').focus();
          } else {
            setMenu(true);
          }
        });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
          setMenu(false);
          btn.focus();
        }
      });
      // Clic fuera del panel: scrim o márgenes del overlay
      overlay.addEventListener('click', function (e) {
        if (!panel.contains(e.target)) { setMenu(false); btn.focus(); }
      });
      document.addEventListener('click', function (e) {
        if (btn.getAttribute('aria-expanded') === 'true' && !self.contains(e.target)) setMenu(false);
      });

      // Buscador: la X para borrar y el botón Buscar aparecen solo cuando hay texto
      var input = overlay.querySelector('.menu-search__input');
      var clear = overlay.querySelector('.menu-search__clear');
      var submit = overlay.querySelector('.menu-search__submit');
      function syncSearch() { clear.hidden = submit.hidden = !input.value; }
      input.addEventListener('input', syncSearch);
      clear.addEventListener('click', function () {
        input.value = '';
        syncSearch();
        input.focus();
      });

      desktopMq.addEventListener('change', function () { self._update(); });
    }

    /* --- Scroll: transparente → sólido, barra utilitaria, compactación y ocultar en mobile --- */
    _bindScroll() {
      var self = this;
      var ticking = false;
      this._lastY = window.scrollY;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () { self._update(); ticking = false; });
      }, { passive: true });
      window.addEventListener('resize', function () { self._update(); });
      this._update();
    }

    _update() {
      if (this.hasAttribute('demo')) return;
      var y = window.scrollY;
      var css = getComputedStyle(this);
      var util = parseFloat(css.getPropertyValue('--util-h')) || 0;
      var main = parseFloat(css.getPropertyValue('--main-h')) || 0;
      var mainCompact = parseFloat(css.getPropertyValue('--main-h-compact')) || main;
      var menuOpen = this.classList.contains('is-menu-open');
      var desktop = desktopMq.matches;
      var scrolled = y > Math.max(util, mainCompact / 2);

      // Desktop: al bajar se oculta la barra utilitaria y se compacta la fila principal
      var compact = desktop && scrolled;
      this.classList.toggle('is-compact', compact);

      var overlayVariant = this.classList.contains('site-header--overlay');
      this.dataset.state = overlayVariant && !scrolled ? 'transparent' : 'solid';

      // Textos claros sobre el hero y con el menú abierto (logo y X blancos sobre el
      // fondo oscurecido); en el resto del sitio, header blanco con textos oscuros.
      // En mobile el menú es una pantalla blanca: header blanco con el logo en color.
      var menuSheet = menuOpen && mobileMq.matches;
      this.dataset.tone = !menuSheet && (this.dataset.state === 'transparent' || menuOpen) ? 'dark' : 'light';

      // Borde inferior visible del header (para ubicar el panel del menú)
      var bottom = compact ? mainCompact : util + main;

      // Mobile y tablet: se oculta al bajar y aparece al subir
      if (!desktop && !menuOpen) {
        this.classList.toggle('is-hidden', y > this._lastY && y > util + main);
      } else {
        this.classList.remove('is-hidden');
      }
      this._lastY = y;

      var overlay = this.querySelector('.menu-overlay');
      if (overlay) overlay.style.setProperty('--overlay-top', bottom + 'px');
    }
  }

  /* ======================================================================
     <site-footer>
     Mobile: columnas en acordeón; direcciones y teléfonos siempre visibles.
     ====================================================================== */
  var FOOTER_COLS = [
    { title: 'Información', links: [{ label: 'Preguntas Frecuentes', href: 'preguntas-frecuentes.html' }, { label: 'Canal de Denuncias', href: '#' }] },
    { title: 'Personas y proveedores', links: [{ label: 'Trabaja con Nosotros', href: 'trabaja-con-nosotros.html' }, { label: 'Portal Proveedores', href: 'proveedores.html' }] }
  ];

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      this.classList.add('site-footer', 'on-dark');
      this.setAttribute('role', 'contentinfo');

      var offices = OFFICES.map(function (o) {
        // Todo en el mismo tamaño y peso (Pequeño): ciudad en blanco; dirección y
        // teléfono en Navy 300. Sin banderas ni íconos.
        return '<li class="footer__office">' +
          '<p class="t-small footer__office-name">' + esc(o.name) + '</p>' +
          '<address class="t-small footer__address">' + esc(o.address) + '</address>' +
          '<a class="t-small footer__contact-link" href="' + telHref(o.phone) + '">' + esc(o.phone) + '</a>' +
        '</li>';
      }).join('');

      var cols = FOOTER_COLS.map(function (c) {
        var pid = nextId('footer-col');
        return '<div class="footer__col">' +
          '<button type="button" class="footer__col-trigger" aria-expanded="false" aria-controls="' + pid + '">' +
            '<span class="t-label">' + esc(c.title) + '</span>' + icon('chev-down', 'md', 'acc-icon') +
          '</button>' +
          '<p class="t-label footer__col-title footer__col-title--static">' + esc(c.title) + '</p>' +
          '<div class="footer__panel" id="' + pid + '"><ul class="footer__links" role="list">' +
            c.links.map(function (l) { return '<li><a href="' + l.href + '">' + esc(l.label) + '</a></li>'; }).join('') +
          '</ul></div>' +
        '</div>';
      }).join('');

      this.innerHTML =
        '<div class="container">' +
          // El logo va en su propia fila para que los títulos de las columnas queden alineados
          '<a class="footer__logo" href="' + ROOT + 'index.html" aria-label="Multi X, ir al inicio">' + logo() + '</a>' +
          '<div class="footer__top">' +
            '<div class="footer__brand">' +
              '<p class="t-label footer__col-title">Direcciones</p>' +
              '<ul class="footer__offices" role="list">' + offices + '</ul>' +
            '</div>' +
            '<div class="footer__cols">' + cols + '</div>' +
          '</div>' +
          '<div class="footer__bottom">' +
            socialList('footer__social') +
            '<p>© 2026 Multi X S.A. Todos los derechos reservados.</p>' +
          '</div>' +
        '</div>';

      this.querySelectorAll('.footer__col-trigger').forEach(function (t) {
        t.addEventListener('click', function () {
          var open = t.getAttribute('aria-expanded') !== 'true';
          t.setAttribute('aria-expanded', String(open));
          t.parentElement.classList.toggle('is-open', open);
        });
      });
    }
  }

  /* ======================================================================
     <season-strip> · Franja temporal administrable del hero.
     Se oculta si no tiene texto o si lleva el atributo "inactive".
     ====================================================================== */
  class SeasonStrip extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      var text = this.getAttribute('text');
      if (!text || this.hasAttribute('inactive')) {
        this.hidden = true;
        return;
      }
      var label = this.getAttribute('label');
      var href = this.getAttribute('href');
      var cta = this.getAttribute('cta');
      this.classList.add('season-strip');
      this.setAttribute('role', 'region');
      this.setAttribute('aria-label', 'Destacado de temporada');
      this.innerHTML =
        (label ? '<span class="badge badge--accent">' + esc(label) + '</span>' : '') +
        '<div class="season-strip__row">' +
          '<p class="season-strip__text">' + esc(text) + '</p>' +
          (href && cta ? '<a class="btn btn--tertiary hit" href="' + esc(href) + '">' + esc(cta) + icon('arrow') + '</a>' : '') +
        '</div>';
    }
  }

  /* ======================================================================
     <ir-contact> · Contacto de Relación con Inversionistas.
     Teléfono y correo siempre como enlaces (tel: / mailto:).
     ====================================================================== */
  /* <ir-alerts email> · Alertas al inversionista: bloque crema a todo el ancho
     (composición .subscribe del kit), bajo el contacto IR en Inversionistas y
     Contacto. "Suscribir" valida el correo y abre un correo al mismo `email` del
     Head of Investor Relations con la suscripción (en el prototipo no se envía). */
  var irAlertsCount = 0;
  class IrAlerts extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      var email = this.getAttribute('email');
      if (!email) { this.hidden = true; return; }
      irAlertsCount += 1;
      var id = 'ir-alert-' + irAlertsCount;
      this.classList.add('ir-alerts');
      this.innerHTML =
        '<div class="subscribe">' +
          '<div class="subscribe__text">' +
            '<h3 class="t-h3" id="' + id + '-title">Alertas al inversionista</h3>' +
            '<p class="t-body">Recibe en tu correo los resultados, hechos esenciales y eventos de Multi X.</p>' +
            '<p class="t-small c-secondary ir-alerts__status" role="status" hidden></p>' +
          '</div>' +
          '<form class="subscribe__form" novalidate aria-labelledby="' + id + '-title" data-alert-to="' + esc(email) + '">' +
            '<div class="field"><label class="field__label" for="' + id + '">Correo electrónico</label>' +
              '<div class="control"><input class="control__input" id="' + id + '" name="correo" type="email" autocomplete="email" placeholder="nombre@empresa.com" required></div></div>' +
            '<button class="btn btn--accent" type="submit">Suscribir</button>' +
          '</form>' +
        '</div>';
      bindIrSubscribe(this);
    }
  }
  function bindIrSubscribe(el) {
    var form = el.querySelector('.subscribe__form');
    if (!form) return;
    var input = form.querySelector('input');
    var status = el.querySelector('.ir-alerts__status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = input.value.trim();
      status.hidden = false;
      if (!value || !input.checkValidity()) {
        status.textContent = 'Ingresa un correo válido para suscribirte.';
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      var to = form.getAttribute('data-alert-to');
      var subject = 'Suscripción a alertas al inversionista';
      var body = 'Quiero recibir alertas de resultados, hechos esenciales y eventos de Multi X en: ' + value;
      status.textContent = 'Se abrirá tu correo para enviar la suscripción a ' + to + '.';
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  class IrContact extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      var name = this.getAttribute('name');
      var phone = this.getAttribute('phone');
      var email = this.getAttribute('email');
      var address = this.getAttribute('address');
      if (!name && !phone && !email) {
        this.hidden = true;
        return;
      }
      var label = this.getAttribute('label') || 'Contacto inversionistas';
      var role = this.getAttribute('role-title');
      this.classList.add('ir-contact');
      this.innerHTML =
        '<p class="t-label c-accent">' + esc(label) + '</p>' +
        (name ? '<p class="t-h3">' + esc(name) + '</p>' : '') +
        (role ? '<p class="t-small c-secondary">' + esc(role) + '</p>' : '') +
        '<ul class="ir-contact__links" role="list">' +
          (phone ? '<li><a class="ir-contact__link" href="' + telHref(phone) + '">' + icon('phone') + esc(phone) + '</a></li>' : '') +
          (email ? '<li><a class="ir-contact__link" href="mailto:' + esc(email) + '">' + icon('mail') + esc(email) + '</a></li>' : '') +
          (address ? '<li><span class="ir-contact__link ir-contact__address">' + icon('pin') + esc(address) + '</span></li>' : '') +
        '</ul>';
    }
  }

  /* Cualquier botón con data-open-menu abre el menú del header de la página (usado en kit.html). */
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-open-menu]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var main = document.querySelector('site-header:not([demo])');
        if (main && main._setMenu) main._setMenu(true);
      });
    });
  });

  /* ======================================================================
     <sales-contact> · Módulo de acceso al formulario comercial.
     Botón flotante abajo a la izquierda ("Contactar al equipo comercial", Acento
     con forma de diálogo) que abre un formulario: panel sobre el botón en
     desktop y panel inferior a lo ancho en mobile. Se cierra con la X, Escape o
     clic fuera. product="fresco|congelado|ahumado" preselecciona el producto.
     variant="inline": el botón va en el flujo de la página (por ejemplo en el
     hero) y el formulario se abre como modal centrado sobre el sitio oscurecido
     (panel inferior en mobile).
     El envío es de prototipo: muestra un mensaje de confirmación.
     ====================================================================== */
  var PRODUCTS = ['Fresco', 'Congelado', 'Ahumado'];

  class SalesContact extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      var self = this;
      var demo = this.hasAttribute('demo');
      var inline = this.getAttribute('variant') === 'inline';
      var panelId = nextId('sales-panel');
      var f = nextId('sales');
      var preset = (this.getAttribute('product') || '').toLowerCase();
      this.classList.add('sales-contact');
      if (inline) this.classList.add('sales-contact--inline');

      this.innerHTML =
        (inline && !demo ? '<div class="sales-contact__scrim" aria-hidden="true" hidden></div>' : '') +
        '<div class="sales-contact__panel' + (inline ? ' sales-contact__panel--modal' : '') + '" id="' + panelId + '" role="dialog" aria-modal="' + inline + '" aria-labelledby="' + f + '-title"' + (demo ? '' : ' hidden') + '>' +
          '<div class="sales-contact__head">' +
            '<p class="t-h3" id="' + f + '-title">Contactar al equipo comercial</p>' +
            '<button type="button" class="header__icon-btn sales-contact__close" aria-label="Cerrar formulario">' +
              '<span class="burger burger--x" aria-hidden="true"><span></span><span></span><span></span></span>' +
            '</button>' +
          '</div>' +
          '<form class="sales-contact__form" action="#" novalidate>' +
            '<div class="field"><label class="field__label" for="' + f + '-name">Nombre</label><div class="control"><input class="control__input" id="' + f + '-name" name="nombre" autocomplete="name" required></div></div>' +
            '<div class="field"><label class="field__label" for="' + f + '-company">Empresa</label><div class="control"><input class="control__input" id="' + f + '-company" name="empresa" autocomplete="organization" required></div></div>' +
            '<div class="field"><label class="field__label" for="' + f + '-email">Correo electrónico</label><div class="control"><input class="control__input" id="' + f + '-email" name="correo" type="email" autocomplete="email" placeholder="nombre@empresa.com" required></div></div>' +
            '<div class="field"><label class="field__label" for="' + f + '-product">Producto de interés</label><div class="control control--select"><select class="control__input" id="' + f + '-product" name="producto">' +
              '<option value="">Seleccionar</option>' +
              PRODUCTS.map(function (p) { return '<option' + (p.toLowerCase() === preset ? ' selected' : '') + '>' + p + '</option>'; }).join('') +
            '</select>' + icon('chev-down') + '</div></div>' +
            '<div class="field"><label class="field__label" for="' + f + '-msg">Mensaje</label><div class="control control--textarea"><textarea class="control__input" id="' + f + '-msg" name="mensaje" rows="3"></textarea></div></div>' +
            '<button type="submit" class="btn btn--primary">Enviar</button>' +
            '<p class="t-small c-secondary sales-contact__done" role="status" hidden>Gracias. Te contactaremos dentro de 48 horas hábiles. [prototipo: no se envía]</p>' +
          '</form>' +
        '</div>' +
        '<button type="button" class="btn btn--accent btn--speech sales-contact__toggle" aria-expanded="false" aria-controls="' + panelId + '">Contactar al equipo comercial</button>';

      if (demo) return;

      var toggle = this.querySelector('.sales-contact__toggle');
      var panel = this.querySelector('.sales-contact__panel');
      var form = this.querySelector('form');
      var done = this.querySelector('.sales-contact__done');
      var scrim = this.querySelector('.sales-contact__scrim');
      // Modal: el panel y el fondo pasan al body para quedar fijos a la ventana
      // (la animación de entrada del hero deja un transform en sus hijos)
      if (inline) {
        document.body.appendChild(scrim);
        document.body.appendChild(panel);
      }

      function setOpen(open) {
        panel.hidden = !open;
        if (scrim) scrim.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        self.classList.toggle('is-open', open);
        if (open) setTimeout(function () { panel.querySelector('input').focus(); }, 30);
      }
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(panel.hidden);
      });
      panel.querySelector('.sales-contact__close').addEventListener('click', function () {
        setOpen(false);
        toggle.focus();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !panel.hidden) { setOpen(false); toggle.focus(); }
      });
      document.addEventListener('click', function (e) {
        if (!panel.hidden && ((!self.contains(e.target) && !panel.contains(e.target)) || e.target === scrim)) setOpen(false);
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        done.hidden = false;
        form.querySelector('button[type="submit"]').disabled = true;
      });
    }
  }

  /* ======================================================================
     <ir-subnav current="inicio|resultados|..."> · Sub-menú de Inversionistas.
     Tira de accesos a las páginas de Inversionistas (INVESTOR_PAGES), fija bajo
     el header al hacer scroll. En mobile se desliza de lado y centra el acceso
     activo. Es transversal a todas las páginas de Inversionistas.
     ====================================================================== */
  /* ======================================================================
     <results-release> · Presentación de resultados del último trimestre.
     Módulo administrable que se activa en ciertos períodos (tras cada
     publicación de resultados): bajo el sub-menú de Inversionistas, da acceso
     directo a la presentación ("Ver PDF" y "Descargar"). Sin title, o con el
     atributo inactive, no se muestra.
       label   Etiqueta (ej. "Nuevo")
       title   Nombre del documento (ej. "Presentación de resultados Q2 2026")
       meta    Fecha y peso (ej. "Publicada el 28 ago 2026 · PDF 4,6 MB")
       href    Archivo PDF
     ====================================================================== */
  class ResultsRelease extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      // Variante con documentos: <a data-doc data-label data-meta href>Nombre</a>
      // dentro de la etiqueta. Se muestran en tres partes en fila, la primera
      // más ancha (Análisis razonado, Estados financieros, Memoria anual).
      var docs = Array.prototype.slice.call(this.querySelectorAll('a[data-doc]'));
      if (docs.length) {
        if (this.hasAttribute('inactive')) { this.hidden = true; return; }
        this.classList.add('results-release');
        this.setAttribute('role', 'region');
        this.setAttribute('aria-label', 'Últimos documentos publicados');
        this.innerHTML =
          '<div class="container"><div class="results-release__inner results-release__inner--docs">' +
            docs.map(function (a, i) {
              var name = a.textContent.trim();
              var href = a.getAttribute('href') || '#';
              var label = a.getAttribute('data-label');
              var meta = a.getAttribute('data-meta');
              return '<div class="release-doc">' +
                (label ? '<p class="t-label results-release__label">' + esc(label) + '</p>' : '') +
                '<p class="' + (i === 0 ? 't-h2' : 't-h3') + ' release-doc__title">' + esc(name) + '</p>' +
                (meta ? '<p class="t-small results-release__meta">' + esc(meta) + '</p>' : '') +
                '<span class="release-doc__actions">' +
                  '<a class="doc-link doc-link--view" href="' + esc(href) + '" target="_blank" rel="noopener">Ver PDF' + icon('external') + '<span class="visually-hidden"> ' + esc(name) + ' (abre en una pestaña nueva)</span></a>' +
                  '<a class="doc-link" href="' + esc(href) + '" download>Descargar' + icon('download') + '<span class="visually-hidden"> ' + esc(name) + '</span></a>' +
                '</span>' +
              '</div>';
            }).join('') +
          '</div></div>';
        return;
      }
      var title = this.getAttribute('title');
      if (!title || this.hasAttribute('inactive')) {
        this.hidden = true;
        return;
      }
      var label = this.getAttribute('label');
      var meta = this.getAttribute('meta');
      var href = this.getAttribute('href') || '#';
      this.removeAttribute('title'); // sin tooltip nativo sobre todo el bloque
      this.classList.add('results-release');
      this.setAttribute('role', 'region');
      this.setAttribute('aria-label', 'Últimos resultados publicados');
      this.innerHTML =
        '<div class="container"><div class="results-release__inner">' +
          '<span class="results-release__icon">' + icon('doc', 'lg') + '</span>' +
          '<div class="results-release__body">' +
            (label ? '<p class="t-label results-release__label">' + esc(label) + '</p>' : '') +
            '<p class="t-h3 results-release__title">' + esc(title) + '</p>' +
            (meta ? '<p class="t-small results-release__meta">' + esc(meta) + '</p>' : '') +
          '</div>' +
          '<div class="results-release__actions">' +
            '<a class="btn btn--secondary hit" href="' + esc(href) + '" target="_blank" rel="noopener">' + icon('external') + 'Ver PDF<span class="visually-hidden"> ' + esc(title) + ' (abre en una pestaña nueva)</span></a>' +
            '<a class="btn btn--primary hit" href="' + esc(href) + '" download>' + icon('download') + 'Descargar<span class="visually-hidden"> ' + esc(title) + '</span></a>' +
          '</div>' +
        '</div></div>';
    }
  }

  class IrSubnav extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      var current = this.getAttribute('current');
      this.classList.add('subnav');
      this.innerHTML =
        '<nav class="container subnav__inner" aria-label="Inversionistas">' +
          '<ul class="subnav__list" role="list">' +
            INVESTOR_PAGES.map(function (p) {
              var on = p.id === current;
              return '<li><a class="subnav__link t-ui-nav' + (on ? ' is-current' : '') + '" href="' + url(p.href) + '"' + (on ? ' aria-current="page"' : '') + '>' + esc(p.short || p.label) + '</a></li>';
            }).join('') +
          '</ul>' +
          '<button type="button" class="subnav__more subnav__more--prev" aria-label="Ver secciones anteriores" hidden>' + icon('chev-right') + '</button>' +
          '<button type="button" class="subnav__more" aria-label="Ver más secciones" hidden>' + icon('chev-right') + '</button>' +
        '</nav>';
      var list = this.querySelector('.subnav__list');
      var more = this.querySelector('.subnav__more:not(.subnav__more--prev)');
      var prev = this.querySelector('.subnav__more--prev');
      var active = this.querySelector('.is-current');
      if (active && active.scrollIntoView) {
        list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
      }
      // Las flechas indican que hay más secciones hacia ese lado; se ocultan al llegar al extremo
      function updateMore() {
        more.hidden = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
        prev.hidden = list.scrollLeft <= 2;
      }
      more.addEventListener('click', function () {
        list.scrollBy({ left: list.clientWidth * 0.6, behavior: 'smooth' });
      });
      prev.addEventListener('click', function () {
        list.scrollBy({ left: -list.clientWidth * 0.6, behavior: 'smooth' });
      });
      list.addEventListener('scroll', updateMore, { passive: true });
      window.addEventListener('resize', updateMore);
      updateMore();
    }
  }

  /* ======================================================================
     <chat-launcher> · Botón flotante del asistente (chatbot).
     Transversal: se agrega solo en todas las páginas (no hace falta la etiqueta).
     Fijo abajo a la derecha. Blanco sobre fondos oscuros y Navy 900 sobre claros.
     Por ahora no abre nada (el asistente está por definir).
     ====================================================================== */
  class ChatLauncher extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      var self = this;
      this.classList.add('chat-launcher');
      this.innerHTML =
        '<button type="button" class="chat-launcher__btn" aria-label="Asistente virtual (próximamente)" title="Asistente virtual · próximamente">' +
          // Ícono relleno: globo de diálogo con tres puntos calados (no viene de Figma)
          '<svg class="chat-launcher__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M5 3.5H19A2.5 2.5 0 0 1 21.5 6V15A2.5 2.5 0 0 1 19 17.5H10.5L5.6 21.3A.75.75 0 0 1 4.4 20.7V17.5H5A2.5 2.5 0 0 1 2.5 15V6A2.5 2.5 0 0 1 5 3.5ZM8 9.25A1.25 1.25 0 1 0 8 11.75A1.25 1.25 0 1 0 8 9.25ZM12 9.25A1.25 1.25 0 1 0 12 11.75A1.25 1.25 0 1 0 12 9.25ZM16 9.25A1.25 1.25 0 1 0 16 11.75A1.25 1.25 0 1 0 16 9.25Z"/></svg>' +
        '</button>';
      if (this.hasAttribute('demo')) return;
      var ticking = false;
      function update() {
        var r = self.getBoundingClientRect();
        self.classList.toggle('is-on-dark', window.MX.isDarkAt(r.left + r.width / 2, r.top + r.height / 2, self));
        ticking = false;
      }
      function schedule() {
        if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
      }
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      // el header o el menú pueden cambiar lo que hay detrás
      setTimeout(update, 300);
      update();
    }
  }

  /* <site-offices> · Oficinas (Contacto): los mismos datos del footer (OFFICES;
     el correo general va en Contacto › Contactos directos), en piezas con una línea
     arriba: ciudad (Título 3), dirección y teléfono (tel:). Tres en fila desde
     1024 px, apiladas en mobile. */
  class SiteOffices extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      this.classList.add('offices');
      this.innerHTML =
        '<ul class="offices__list" role="list">' +
          OFFICES.map(function (o) {
            return '<li class="offices__item">' +
              '<h3 class="t-h3">' + esc(o.name) + '</h3>' +
              '<address class="t-body offices__address">' + esc(o.address) + '</address>' +
              '<a class="offices__link" href="' + telHref(o.phone) + '">' + icon('phone') + esc(o.phone) + '</a>' +
            '</li>';
          }).join('') +
        '</ul>';
    }
  }

  /* <vertical-integration> · Integración vertical "Control en cada etapa, calidad
     en cada producto" (Del cultivo a la mesa): título, bajada y los seis pasos del
     recorrido ([data-journey], comportamiento en components.js). Una sola
     definición para Productos y el inicio. Cada página pone su <section> y su
     .container alrededor. Solo fotos (sin video): el paso activo muestra su foto
     en color. */
  var VERTICAL_INTEGRATION = `<div class="journey journey--five" data-journey>
  <div class="section-head reveal">
    <h2 class="t-h2" id="chain-title">Control en cada etapa, calidad en cada producto</h2>
    <p class="t-body-l section-head__lead">Nuestra integración vertical abarca desde la ova hasta el producto final. El control de cada etapa permite asegurar la trazabilidad y mantener estándares de calidad e inocuidad, para entregar productos consistentes a nuestros clientes.</p>
  </div>
  <ol class="journey__steps reveal" role="list">
    <li class="journey__step is-active">
      <button class="journey__trigger" type="button" aria-controls="journey-1" aria-expanded="true">
        <span class="journey__media" aria-hidden="true">
          <img class="journey__photo" src="assets/img/paso-01-genetica.webp" alt="" width="800" height="800" loading="lazy">
        </span>
        <span class="t-label journey__num">01</span>
        <span class="t-ui-strong journey__name">Genética y reproducción</span>
        <span class="t-body journey__desc">Programa genético propio para peces sanos y de crecimiento eficiente. [contenido por definir]</span>
        <span class="journey__progress" aria-hidden="true"></span>
      </button>
    </li>
    <li class="journey__step">
      <button class="journey__trigger" type="button" aria-controls="journey-2" aria-expanded="false">
        <span class="journey__media" aria-hidden="true">
          <img class="journey__photo" src="assets/img/paso-02-agua-dulce.webp" alt="" width="800" height="800" loading="lazy">
        </span>
        <span class="t-label journey__num">02</span>
        <span class="t-ui-strong journey__name">Agua dulce</span>
        <span class="t-body journey__desc">Pisciculturas con recirculación donde crecen alevines y smolts. [contenido por definir]</span>
        <span class="journey__progress" aria-hidden="true"></span>
      </button>
    </li>
    <li class="journey__step">
      <button class="journey__trigger" type="button" aria-controls="journey-3" aria-expanded="false">
        <span class="journey__media" aria-hidden="true">
          <img class="journey__photo" src="assets/img/paso-03-centros-mar.webp" alt="" width="800" height="800" loading="lazy">
        </span>
        <span class="t-label journey__num">03</span>
        <span class="t-ui-strong journey__name">Agua de mar</span>
        <span class="t-body journey__desc">Engorda en las regiones de Los Lagos, Aysén y Magallanes. [contenido por definir]</span>
        <span class="journey__progress" aria-hidden="true"></span>
      </button>
    </li>
    <li class="journey__step">
      <button class="journey__trigger" type="button" aria-controls="journey-4" aria-expanded="false">
        <span class="journey__media" aria-hidden="true">
          <img class="journey__photo" src="assets/img/paso-05-proceso.webp" alt="" width="800" height="800" loading="lazy">
        </span>
        <span class="t-label journey__num">04</span>
        <span class="t-ui-strong journey__name">Procesos</span>
        <span class="t-body journey__desc">Plantas propias de proceso primario, secundario y ahumado. [contenido por definir]</span>
        <span class="journey__progress" aria-hidden="true"></span>
      </button>
    </li>
    <li class="journey__step">
      <button class="journey__trigger" type="button" aria-controls="journey-5" aria-expanded="false">
        <span class="journey__media" aria-hidden="true">
          <img class="journey__photo" src="assets/img/paso-06-distribucion.webp" alt="" width="800" height="800" loading="lazy">
        </span>
        <span class="t-label journey__num">05</span>
        <span class="t-ui-strong journey__name">Distribución y venta</span>
        <span class="t-body journey__desc">Despacho aéreo y marítimo a clientes en más de 30 países. [contenido por definir]</span>
        <span class="journey__progress" aria-hidden="true"></span>
      </button>
    </li>
  </ol>
  <div class="journey__foot reveal">
    <div class="journey__detail" aria-live="polite">
      <div class="journey__panel" id="journey-1">
        <p class="t-h3 journey__title">01. Genética y reproducción</p>
        <p class="t-body-l journey__text">Programa genético propio para peces sanos y de crecimiento eficiente. [contenido por definir]</p>
      </div>
      <div class="journey__panel" id="journey-2" hidden>
        <p class="t-h3 journey__title">02. Agua dulce</p>
        <p class="t-body-l journey__text">Pisciculturas con recirculación donde crecen alevines y smolts. [contenido por definir]</p>
      </div>
      <div class="journey__panel" id="journey-3" hidden>
        <p class="t-h3 journey__title">03. Agua de mar</p>
        <p class="t-body-l journey__text">Engorda en las regiones de Los Lagos, Aysén y Magallanes. [contenido por definir]</p>
      </div>
      <div class="journey__panel" id="journey-4" hidden>
        <p class="t-h3 journey__title">04. Procesos</p>
        <p class="t-body-l journey__text">Plantas propias de proceso primario, secundario y ahumado. [contenido por definir]</p>
      </div>
      <div class="journey__panel" id="journey-5" hidden>
        <p class="t-h3 journey__title">05. Distribución y venta</p>
        <p class="t-body-l journey__text">Despacho aéreo y marítimo a clientes en más de 30 países. [contenido por definir]</p>
      </div>
    </div>
    <div class="chain__arrows">
      <button class="chain__arrow chain__arrow--prev" type="button" aria-label="Paso anterior"><svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></button>
      <button class="chain__arrow" type="button" aria-label="Paso siguiente"><svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></button>
    </div>
  </div>
</div>
`;

  class VerticalIntegration extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      injectSprite();
      this.innerHTML = VERTICAL_INTEGRATION;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.querySelector('chat-launcher:not([demo])')) {
      document.body.appendChild(document.createElement('chat-launcher'));
    }
  });

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
  customElements.define('site-offices', SiteOffices);
  customElements.define('vertical-integration', VerticalIntegration);
  customElements.define('season-strip', SeasonStrip);
  customElements.define('ir-contact', IrContact);
  customElements.define('ir-alerts', IrAlerts);
  customElements.define('chat-launcher', ChatLauncher);
  customElements.define('ir-subnav', IrSubnav);
  customElements.define('results-release', ResultsRelease);
  customElements.define('sales-contact', SalesContact);
})();
