# ESPECIFICACIÓN DE REQUISITOS Y DISEÑO DE SOFTWARE (ESTÁNDARES IEEE)
**Proyecto:** Sitio Web Corporativo — Pedrozo Abogados (`pedrozoabogados.com`)  
**Titular del Despacho:** Dra. Diana Pedrozo Torres — ABOGADA  
**Versión:** 1.0.0  
**Fecha:** 27 de noviembre de 2026  
**Normativa Aplicada:** IEEE Std 830-1998 (SRS), IEEE Std 1016-2009 (SDD), W3C HTML5, W3C CSS3, WCAG 2.1 Nivel AA.

---

## 1. Introducción (IEEE Std 830 - Sección 1)
### 1.1 Propósito
Este documento describe la arquitectura, especificaciones funcionales, diseño visual y estándares de codificación implementados en el portal web corporativo de la firma **Pedrozo Abogados**, creada hace 3 años por la **Dra. Diana Pedrozo Torres (Abogada)**.

### 1.2 Alcance del Sistema
El sistema web está compuesto por cuatro (4) vistas HTML5 independientes y enlazadas entre sí:
1. **`index.html` (Inicio):** Presentación ejecutiva de la firma, perfil de la directora y resumen de las tres áreas de práctica.
2. **`conocenos.html` (Conócenos):** Reseña histórica de los 3 años de trayectoria bajo la visión de la Dra. Diana Pedrozo Torres, línea de tiempo, misión, visión y valores éticos.
3. **`servicios.html` (Servicios):** Desglose técnico-normativo detallado de las actuaciones en **Derecho Familiar**, **Derecho Laboral** y **Contratación Estatal**.
4. **`contacto.html` (Contacto):** Canales oficiales (teléfono `3238356659`, correos corporativos `contacto@pedrozoabogados.com` y `diana.pedrozo@pedrozoabogados.com`, dominio `pedrozoabogados.com`) y formulario con validación en tiempo real.

---

## 2. Arquitectura y Sistema de Diseño (IEEE Std 1016)
### 2.1 Estructura de Directorios
```text
pedrozo-abogados-web/
├── index.html                   # Página principal (Inicio)
├── conocenos.html               # Página institucional (Historia de 3 años)
├── servicios.html               # Página de servicios jurídicos detallados
├── contacto.html                # Página de contacto y validación de consultas
├── css/
│   └── styles.css               # Hoja de estilos CSS3 con variables y diseño responsivo
├── js/
│   └── main.js                  # Lógica ES6+, navegación móvil, WhatsApp y validación
├── assets/
│   └── img/
│       ├── logo-pedrozo.svg     # Logotipo vectorial institucional (fondo claro)
│       └── logo-pedrozo-light.svg # Logotipo vectorial institucional (fondo oscuro)
└── docs/
    └── DOCUMENTACION_IEEE.md    # Documentación técnica del proyecto
```

### 2.2 Paleta de Colores Oficial Implementada
| Token CSS | Nombre Institucional | Código Hexadecimal | Uso en la Interfaz |
| :--- | :--- | :--- | :--- |
| `--color-azul-medianoche` | Azul Medianoche | `#0F1E36` | Cabeceras, botones secundarios, tarjetas destacadas y pie de página |
| `--color-oro-bronce` | Oro Bronce | `#B89758` | Acentos institucionales, botones primarios, bordes y divisores |
| `--color-gris-pizarra` | Gris Pizarra | `#2D3436` | Tipografía principal de lectura |
| `--color-blanco-marfil` | Blanco Marfil | `#F8F9FA` | Fondo base limpio de alta legibilidad |

### 2.3 Integración de Canal Directo WhatsApp
- **Número configurado:** `+57 323 835 6659` (`3238356659`).
- **Implementación:** Botón flotante persistente en las 4 páginas (`class="boton-whatsapp-flotante"`) y enlaces contextuales gestionados mediante `construirUrlWhatsApp()` en `js/main.js` con codificación segura `encodeURIComponent`.
