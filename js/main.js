/**
 * ============================================================================
 * MÓDULO DE INTERACTIVIDAD Y VALIDACIÓN (JAVASCRIPT ES6+)
 * ============================================================================
 * @file        main.js
 * @project     Sitio Web Corporativo - Pedrozo Abogados (pedrozoabogados.com)
 * @author      Departamento de Ingeniería de Software
 * @version     1.0.0
 * @date        2026-11-27
 * @standard    IEEE Std 1016-2009 / ECMAScript 2023 (Modo Estricto)
 * @description Controla la navegación responsiva, el enlace directo a WhatsApp
 *              corporativo (3238356659), la validación de integridad de datos
 *              en el formulario de contacto y la actualización del año legal.
 * ============================================================================
 */

'use strict';

/**
 * Configuración global inmutable de la firma jurídica.
 * @constant {Object} CONFIGURACION_FIRMA
 */
const CONFIGURACION_FIRMA = Object.freeze({
  nombreFirma: 'Pedrozo Abogados',
  directora: 'Diana Pedrozo Torres - ABOGADA',
  dominio: 'pedrozoabogados.com',
  telefonoLocal: '3238356659',
  codigoPais: '57',
  correoPrincipal: 'contacto@pedrozoabogados.com',
  correoJuridico: 'diana.pedrozo@pedrozoabogados.com',
  mensajeWhatsAppBase:
    'Cordial saludo Dra. Diana Pedrozo Torres. Me comunico desde pedrozoabogados.com para solicitar asesoría jurídica.'
});

/**
 * Inicializa todos los controladores de interfaz una vez cargado el DOM.
 * @function inicializarAplicacion
 * @returns {void}
 */
function inicializarAplicacion() {
  configurarMenuMovil();
  configurarEnlacesWhatsApp();
  configurarFormularioContacto();
  actualizarAnioActual();
}

/**
 * Gestiona la apertura y cierre accesible del menú de navegación en móviles.
 * @function configurarMenuMovil
 * @returns {void}
 */
function configurarMenuMovil() {
  const botonMenu = document.getElementById('btnMenuMovil');
  const listaMenu = document.getElementById('menuNavegacion');

  if (!botonMenu || !listaMenu) {
    return;
  }

  botonMenu.addEventListener('click', () => {
    const estaExpandido = botonMenu.getAttribute('aria-expanded') === 'true';
    botonMenu.setAttribute('aria-expanded', String(!estaExpandido));
    listaMenu.classList.toggle('abierto');
  });

  const enlaces = listaMenu.querySelectorAll('a');
  enlaces.forEach((enlace) => {
    enlace.addEventListener('click', () => {
      listaMenu.classList.remove('abierto');
      botonMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Construye la URL oficial de la API de WhatsApp con codificación URI segura
 * dirigida al número corporativo 3238356659 (+57 323 835 6659).
 * @function construirUrlWhatsApp
 * @param {string} [mensajePersonalizado] - Texto opcional prellenado.
 * @returns {string} URL completa hacia wa.me.
 */
function construirUrlWhatsApp(mensajePersonalizado) {
  const numeroInternacional = `${CONFIGURACION_FIRMA.codigoPais}${CONFIGURACION_FIRMA.telefonoLocal}`;
  const texto = mensajePersonalizado || CONFIGURACION_FIRMA.mensajeWhatsAppBase;
  return `https://wa.me/${numeroInternacional}?text=${encodeURIComponent(texto)}`;
}

/**
 * Asigna dinámicamente los enlaces de WhatsApp a todos los botones del sitio.
 * @function configurarEnlacesWhatsApp
 * @returns {void}
 */
function configurarEnlacesWhatsApp() {
  const botonesWhatsApp = document.querySelectorAll('[data-whatsapp-link]');

  botonesWhatsApp.forEach((boton) => {
    const mensajeEspecifico = boton.getAttribute('data-whatsapp-msg');
    boton.setAttribute('href', construirUrlWhatsApp(mensajeEspecifico));
    boton.setAttribute('target', '_blank');
    boton.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Valida los campos del formulario de contacto jurídico y genera una opción
 * directa de envío por WhatsApp o correo corporativo.
 * @function configurarFormularioContacto
 * @returns {void}
 */
function configurarFormularioContacto() {
  const formulario = document.getElementById('formularioContacto');
  if (!formulario) {
    return;
  }

  const campoNombre = document.getElementById('nombreCompleto');
  const campoCorreo = document.getElementById('correoElectronico');
  const campoTelefono = document.getElementById('telefonoCliente');
  const campoArea = document.getElementById('areaJuridica');
  const campoMensaje = document.getElementById('mensajeConsulta');
  const alertaResultado = document.getElementById('alertaEnvio');

  /**
   * Evalúa un campo individual y actualiza su estado visual de validación.
   * @param {HTMLElement} input - Elemento de entrada HTML.
   * @param {boolean} esValido - Resultado de la regla de validación.
   * @returns {boolean} Estado final de validez.
   */
  const validarCampo = (input, esValido) => {
    const grupo = input.closest('.grupo-campo');
    if (!grupo) return esValido;

    if (!esValido) {
      grupo.classList.add('invalido');
      input.setAttribute('aria-invalid', 'true');
    } else {
      grupo.classList.remove('invalido');
      input.setAttribute('aria-invalid', 'false');
    }
    return esValido;
  };

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTelefono = /^[0-9+\s()-]{7,15}$/;

    const nombreValido = validarCampo(campoNombre, campoNombre.value.trim().length >= 3);
    const correoValido = validarCampo(campoCorreo, regexCorreo.test(campoCorreo.value.trim()));
    const telefonoValido = validarCampo(campoTelefono, regexTelefono.test(campoTelefono.value.trim()));
    const areaValida = validarCampo(campoArea, campoArea.value.trim() !== '');
    const mensajeValido = validarCampo(campoMensaje, campoMensaje.value.trim().length >= 15);

    if (nombreValido && correoValido && telefonoValido && areaValida && mensajeValido) {
      const textoResumen =
        `Hola Dra. Diana Pedrozo Torres, soy ${campoNombre.value.trim()}. ` +
        `Requiero asesoría en *${campoArea.value}*. ` +
        `Correo: ${campoCorreo.value.trim()} | Tel: ${campoTelefono.value.trim()}. ` +
        `Consulta: ${campoMensaje.value.trim()}`;

      const urlDirectaWhatsApp = construirUrlWhatsApp(textoResumen);

      alertaResultado.style.display = 'block';
      alertaResultado.innerHTML = `
        <strong>¡Solicitud validada correctamente!</strong><br>
        Hemos registrado los datos de su consulta jurídica para la <strong>Dra. Diana Pedrozo Torres</strong>.<br><br>
        <a href="${urlDirectaWhatsApp}" target="_blank" rel="noopener noreferrer" class="boton boton-primario" style="padding: 0.6rem 1.2rem; font-size: 0.88rem;">
          Enviar consulta ahora por WhatsApp (323 835 6659)
        </a>
      `;

      formulario.reset();
    }
  });
}

/**
 * Inserta el año vigente en el aviso de derechos de autor del pie de página.
 * @function actualizarAnioActual
 * @returns {void}
 */
function actualizarAnioActual() {
  const elementoAnio = document.getElementById('anioActual');
  if (elementoAnio) {
    elementoAnio.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', inicializarAplicacion);
