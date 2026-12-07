# CECytoVial

Plataforma web educativa e interactiva de cultura y seguridad vial para Villa Victoria, Estado de México, desarrollada como proyecto académico del CECyTEM Plantel Villa Victoria.

## 1. Presentación y objetivos

CECytoVial busca facilitar el aprendizaje de las señales de tránsito, normas generales de convivencia vial, prevención de accidentes y seguridad de peatones, ciclistas, motociclistas y automovilistas. Incluye herramientas educativas, una inspección vehicular interactiva, contactos de emergencia y formularios demostrativos.

**Tecnologías:** HTML5 semántico, CSS3, JavaScript ES6 con módulos nativos, Bootstrap 5.3 por CDN y Bootstrap Icons. No requiere Node.js, compilación, backend, registro de usuario ni claves de API. Se necesita conexión a internet para cargar Bootstrap/Bootstrap Icons desde CDN y abrir el enlace externo de Gemini.

## 2. Requisitos previos

- Navegador actualizado: Chrome, Edge, Firefox o Safari.
- Editor opcional: Visual Studio Code.
- Servidor estático local recomendado para que funcionen los módulos ES6: extensión Live Server o cualquier servidor HTTP estático.
- Acceso a internet para dependencias CDN. El contenido local puede mantenerse, pero las hojas de estilo/iconos de CDN no se mostrarán sin conexión.

## 3. Instalación y ejecución

1. Descomprime el paquete `CECytoVial.zip`.
2. Abre la carpeta `CECytoVial` en un editor.
3. Inicia Live Server desde `index.html` o sirve la carpeta con un servidor estático.
4. Abre la dirección local indicada por el servidor.
5. Prueba las secciones, el buscador de señales, las luces, el checklist, el asistente y los formularios.

Los módulos JavaScript pueden ser bloqueados por algunos navegadores si se abre `index.html` directamente con `file://`; usa un servidor estático local para evitarlo. No hay instalación de paquetes ni proceso de compilación.

## 4. Estructura del proyecto

```text
CECytoVial/
├── index.html
├── css/
│   ├── styles.css          # Variables, componentes y estilos globales
│   ├── responsive.css      # Adaptación a móviles, tabletas y escritorio
│   └── chatbot.css         # Estilos específicos del asistente
├── js/
│   ├── main.js             # Inicialización de módulos
│   ├── navigation.js       # Navegación activa, menú y botón de regreso
│   ├── traffic-signs.js    # Catálogo, búsqueda, filtros y modal
│   ├── traffic-rules.js    # Normas y escenarios de práctica
│   ├── traffic-lights.js   # Interacción de semáforos
│   ├── fines.js            # Tarjetas educativas de infracciones
│   ├── vehicle-safety.js   # Consejos y checklist preventivo
│   ├── emergency.js        # Contactos y acciones de llamada/copia
│   ├── chatbot.js           # Coincidencia local y derivación a Gemini
│   ├── faq-data.js          # Exactamente 50 preguntas frecuentes
│   ├── citizen-feedback.js  # Formularios y almacenamiento local
│   └── validation.js        # Utilidades de texto, almacenamiento y estado
├── assets/
│   ├── img/villa-victoria/  # Espacio para fotografías autorizadas
│   ├── img/traffic-signs/   # Espacio para imágenes de señales
│   ├── img/vehicles/        # Espacio para imágenes de vehículos
│   └── icons/               # Espacio para iconos propios
├── README.md
└── .gitignore
```

Las carpetas `assets` quedan preparadas para añadir imágenes propias con licencias adecuadas. El hero usa una ilustración construida con CSS, por lo que no depende de fotografías externas.

## 5. Arquitectura del sistema

`index.html` define las regiones semánticas y los identificadores de sección. `styles.css`, `responsive.css` y `chatbot.css` separan responsabilidades visuales. `main.js` importa cada módulo ES y los inicializa cuando el DOM está disponible. Cada módulo se inicializa dentro de un bloque independiente de control de errores: un fallo de una función no debe impedir el arranque de las demás. Cada módulo busca elementos dentro de su sección y registra los eventos necesarios. Los datos de señales, normas, multas y preguntas se mantienen en arrays locales, sin peticiones a servidores.

## 6. Responsabilidad de los módulos

- `main.js`: coordina inicialización y actualiza los contadores desde los datos reales del catálogo y del FAQ.
- `navigation.js`: cierra el menú móvil tras seleccionar un enlace, observa secciones para marcar navegación activa, actualiza el año y controla el botón de regreso al inicio; incluye una alternativa sencilla si Bootstrap JS no está disponible.
- `traffic-signs.js`: almacena 28 señales; normaliza texto, combina búsqueda por texto y filtro de categoría, construye tarjetas con `textContent` y abre un modal con detalles. Incluye una alternativa de apertura/cierre si Bootstrap JS no está disponible.
- `traffic-rules.js`: construye tarjetas de normas y escenarios de opción múltiple con retroalimentación inmediata.
- `traffic-lights.js`: cambia la explicación al pulsar rojo, amarillo o verde.
- `fines.js`: presenta ejemplos educativos por nivel. No incluye importes no verificados.
- `vehicle-safety.js`: presenta 10 temas preventivos y guarda los checks marcados en `localStorage`.
- `emergency.js`: ofrece enlace de llamada y copia de 911, con alternativa de copiado y mensaje de estado; los números locales no confirmados se muestran expresamente como pendientes.
- `faq-data.js`: exporta un array de exactamente 50 objetos con `id`, `category`, `question` y `answer`.
- `chatbot.js`: normaliza consultas para tolerar diferencias de mayúsculas, acentos y espacios; compara términos con el banco local. Si no encuentra coincidencia suficiente, muestra el texto indicado y un enlace a `https://gemini.google.com/app`.
- `citizen-feedback.js`: valida y guarda propuestas/opiniones de demostración en almacenamiento local. No las envía a servidores ni autoridades.
- `validation.js`: funciones reutilizables para recortar texto, leer/guardar arrays y comunicar estados de formulario.

## 7. Diseño visual y responsividad

La paleta institucional se declara en `:root` en `css/styles.css`:

| Variable | Color | Uso |
|---|---|---|
| `--forest` | `#05270B` | Encabezados, navegación y textos institucionales |
| `--olive` | `#2F5C1A` | Botones principales y acciones |
| `--apple` | `#8AB640` | Acentos, estados y progreso |
| `--sky` | `#46C6E5` | Foco y detalles interactivos |
| `--steel` | `#29789E` | Categorías, enlaces y paneles secundarios |
| `--night` | `#123A5E` | Pie de página y paneles oscuros |

Se agregan blanco, grises y tonos neutros para legibilidad. `responsive.css` define ajustes para pantallas de escritorio, tabletas y móviles de hasta 320 px; también respeta `prefers-reduced-motion`. El diseño utiliza rejillas fluidas, controles táctiles y estados de foco visibles.

## 8. Catálogo de señales

Cada señal tiene identificador, nombre, categoría, descripción, significado, conducta y riesgo que ayuda a prevenir. El buscador usa `normalize()` para ignorar diferencias de acentos y mayúsculas. El filtro por categoría se combina con el texto de búsqueda. El botón Restablecer limpia ambos controles. Cada tarjeta es un botón que abre el modal de detalles; si no hay resultados, aparece un mensaje accesible.

## 9. Asistente virtual y banco de 50 preguntas

`faq-data.js` contiene 50 preguntas únicas repartidas entre Señales, Semáforos, Reglamento, Autos, Motos, Peatones, Multas, Emergencias, Trámites y Cultura vial. La búsqueda es local y heurística: intenta una coincidencia directa o cuenta términos relevantes. No es un modelo generativo y puede no entender preguntas complejas. Las sugerencias insertan preguntas en el chat. Si no se identifica respuesta, el asistente muestra el mensaje de fallback y el enlace a Gemini.

## 10. Derivación a IA externa

El botón abre `https://gemini.google.com/app` en una pestaña nueva con `rel="noopener noreferrer"`. No se envían automáticamente la consulta del usuario ni datos personales a Gemini; la persona puede copiar su pregunta y escribirla en el servicio externo. La disponibilidad puede depender de la cuenta, región o condiciones del proveedor. No se requiere API key ni backend.

## 11. Participación ciudadana

El formulario de propuestas valida campos requeridos, limita longitudes, utiliza un campo trampa anti-spam básico y pide aceptación de aviso educativo. El buzón de retroalimentación valida calificación, categoría y comentario. Los registros se envían a Flask y se guardan en Supabase, vinculados a la cuenta del usuario. El contenido de usuarios se inserta con `textContent` para reducir el riesgo de XSS.

## 12. Límites de almacenamiento local

`localStorage` solo guarda información en el navegador y origen donde se utiliza. No sincroniza con otros equipos, perfiles o navegadores, no funciona como bandeja pública y puede borrarse al limpiar los datos del sitio. Para compartir propuestas en una futura versión se necesitaría un backend con API, base de datos, controles de acceso, moderación, política de privacidad, retención definida y protección contra abuso. No se deben guardar datos sensibles en esta demo.

## 13. Seguridad y accesibilidad

Se usan etiquetas semánticas, etiquetas asociadas a controles, `aria-live`, nombres accesibles en botones, foco visible, enlaces externos protegidos y el método `textContent` para contenido de usuario. No se utiliza `eval()`. La validación del frontend mejora la experiencia, pero no sustituye validación de servidor si se incorpora un backend en el futuro. Los formularios son demostrativos y no constituyen un canal oficial de denuncia.

## 14. Pruebas del sistema

No se afirma haber completado pruebas manuales en todos los navegadores. Antes de una presentación, ejecutar y registrar:

- Navegación: comprobar todas las anclas, el menú móvil y la sección activa.
- Señales: buscar por nombre y palabra clave, combinar categoría y búsqueda, restablecer y abrir/cerrar modal.
- Semáforos: pulsar cada luz y confirmar que cambien título y explicación.
- Emergencias: comprobar el enlace `tel:911` en un dispositivo compatible y el botón de copiar en contexto seguro.
- Chatbot: verificar que hay exactamente 50 entradas, que funcionan sugerencias y coincidencias, y que una pregunta desconocida muestra el enlace a Gemini.
- Formularios: probar campos vacíos, longitudes máximas, calificación, campo trampa y almacenamiento local.
- Responsividad/accesibilidad: probar anchos 320, 375, 768, 1024 y escritorio; navegar solo con teclado; revisar contraste y zoom.

**Comprobaciones estáticas realizadas en esta revisión:** los módulos JavaScript se verificaron sintácticamente; el banco contiene 50 preguntas con 50 IDs y textos únicos; el catálogo contiene 28 señales; no se detectaron IDs HTML duplicados ni enlaces internos a anclas inexistentes. También se probaron consultas representativas del chatbot desde Node: coincidencias para señal de alto, lluvia en moto, número de emergencias y multa, y derivación para una pregunta no relacionada.

**Pendiente:** estas comprobaciones no equivalen a una prueba manual completa en un navegador. Antes de considerar la entrega validada en todos los dispositivos, ejecutar los pasos de la lista anterior, especialmente navegación móvil, modal, portapapeles y formularios.

## 15. Solución de problemas

- **Módulos ES6 no cargan:** abre con Live Server o un servidor HTTP estático, no con `file://`.
- **Faltan iconos o estilos Bootstrap:** comprueba la conexión a internet y la disponibilidad del CDN.
- **No aparece una imagen local:** verifica ruta relativa y nombre exacto; el diseño actual no requiere fotos para el hero.
- **No se conserva el checklist:** revisa que `localStorage` esté habilitado y que el sitio se abra en el mismo origen.
- **No se guardan formularios:** el almacenamiento puede estar bloqueado o lleno; revisa consola y permisos del navegador.
- **Gemini no abre:** comprueba la conexión, bloqueadores de ventanas emergentes y disponibilidad regional/cuenta del servicio.
- **No se copia el número:** la API del portapapeles puede requerir HTTPS o localhost; el botón ofrece una alternativa visible si falla.

## 16. Despliegue estático

- **GitHub Pages:** sube el contenido del proyecto a un repositorio, habilita Pages desde la rama/carpeta deseada y confirma que `index.html` esté en la raíz publicada.
- **Netlify:** importa el repositorio o arrastra la carpeta de archivos estáticos. No configures comando de build; publica la carpeta raíz.
- **Vercel:** importa el repositorio y configura el proyecto como sitio estático sin comando de compilación. Revisa las rutas relativas.

Después de publicar, prueba HTTPS, módulos, enlaces externos, formularios y almacenamiento local en el dominio final.

## 17. Mantenimiento y futuras ampliaciones

Para añadir señales, incorpora un objeto al array en `traffic-signs.js` con los campos existentes. Para agregar preguntas, añade objetos a `faq-data.js` con un ID único, categoría, pregunta y respuesta; actualiza las pruebas si el total cambia. Antes de modificar información normativa, consulta el texto oficial vigente, agrega la fuente y la fecha de revisión. Para compartir propuestas, diseña una API/backend seguro y actualiza aviso de privacidad y moderación.

## 18. Fuentes y créditos

Este prototipo utiliza recomendaciones generales de seguridad vial y deja importes y contactos municipales pendientes de confirmación oficial. Antes de su publicación académica o pública, validar la información en fuentes oficiales del Gobierno del Estado de México, autoridades municipales competentes, Protección Civil y servicios de emergencia. Enlaces de partida:

- Reglamento de Tránsito del Estado de México (portal de legislación estatal; PDF consultado): https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig079.pdf
- NOM-034-SCT2/SEDATU-2022, Señalización y dispositivos viales para calles y carreteras (Diario Oficial de la Federación): https://dof.gob.mx/nota_detalle_popup.php?codigo=5702233
- Información del número nacional 911 (Gobierno de México): https://www.gob.mx/911/articulos/que-es-el-911emergencias
- Portal del Gobierno del Estado de México: https://edomex.gob.mx/
- Bootstrap: https://getbootstrap.com/ (MIT)
- Bootstrap Icons: https://icons.getbootstrap.com/ (MIT)

No se incorporaron fotografías de terceros. Los nombres reales de estudiantes y créditos institucionales deben completarse con datos autorizados por el equipo y la escuela.

## 19. Estado de implementación

| Funcionalidad | Estado en este prototipo | Nota |
|---|---|---|
| Navegación responsiva | Implementada en código | Requiere prueba en navegadores objetivo |
| Catálogo y filtros | Implementados en código | 28 señales educativas |
| Reglamento y escenarios | Implementados en código | Orientación general, no asesoría legal |
| Semáforo interactivo | Implementado en código | Tres colores con explicación |
| Multas | Parcial/educativo | Importes y fundamento deben verificarse oficialmente |
| Seguridad vehicular | Implementada en código | Checklist guardado localmente |
| Emergencias | Parcial | 911 visible; contactos locales pendientes de confirmación |
| Chatbot | Implementado en código | 50 FAQ, coincidencia local con equivalencias comunes y enlace externo a Gemini; validar con consultas reales |
| Opiniones y propuestas | Demo local | No se envían ni publican en internet |
| Base de datos/backend | No implementado | Requeriría arquitectura adicional |
| Integrantes | Plantilla editable | Sustituir placeholders por información real autorizada |
| Pruebas manuales | Pendientes de ejecución | Seguir la lista del apartado 14 |

## Aviso

CECytoVial es un proyecto educativo. No reemplaza las disposiciones oficiales, servicios de emergencia, asesoría legal ni canales formales de denuncia. Verifica siempre la información vigente antes de tomar decisiones administrativas o legales.


### Entrada compatible al abrir directamente

El `index.html` final carga `js/app.js` como script clásico. Esto evita el bloqueo habitual de los módulos ES6 cuando se abre la página mediante doble clic (`file://`). Los archivos modulares originales se conservan en `js/` para mantenimiento y aprendizaje.


## Cuentas, roles y base de datos (Flask + Supabase)

El servidor Flask (`app.py`) guarda todo en Supabase (PostgreSQL). Ya no se usa MySQL ni `database.sql`: el esquema está en `supabase_schema.sql`.

### Roles y CRUD

| Rol | Entidad | Crear | Leer | Actualizar | Eliminar |
|---|---|---|---|---|---|
| Usuario | Propuestas y opiniones propias | Formularios del sitio | Lista «Mis registros guardados» | Botón Editar | Botón Eliminar / Borrar todos |
| Usuario | Su cuenta | Registro (`/registro`) | Mi cuenta | Nombre y contraseña | Eliminar mi cuenta |
| Admin | Usuarios | Nuevo usuario (siempre rol `usuario`) | Pestaña Usuarios | Nombre, correo, contraseña | Eliminar (no admins) |
| Admin | Opiniones y propuestas de todos | — | Pestañas del panel | Editar (moderación) | Eliminar |
| Admin | Multas (tabla `fines`) | Nueva multa (usuario, fecha, matrícula, tipo, infracción, monto, corralón, estatus) | Pestaña Multas | Editar y cambiar estatus | Eliminar |
| Usuario | Sus multas | — (las crea el admin) | Sección Multas > «Tus multas» | Solo marcar como pagada (o «Ver más tarde») | — (no puede eliminar ni editar) |

El rol `admin` solo se crea con `python crear_admin.py` o desde el SQL Editor de Supabase; nunca desde la web.

### Puesta en marcha local

1. Ejecuta `supabase_schema.sql` y después `supabase_multas.sql` en el SQL Editor de Supabase.
2. Copia `.env.example` como `.env` y rellena `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` y `SECRET_KEY`.
3. `pip install -r requirements.txt`
4. `python crear_admin.py` (crea el administrador).
5. `python app.py` y abre `http://127.0.0.1:5000`.

### Alcance y revisión pendiente

La recuperación de contraseña está presentada, pero el envío de enlaces requiere configurar SMTP. Los formularios de acceso no llevan protección CSRF ni límite de intentos; agrégalos antes de un uso masivo.
