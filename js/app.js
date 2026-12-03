/* CECytoVial: compilación clásica para funcionar incluso al abrir index.html directamente. */
window.__cecytoModules = window.__cecytoModules || {};

/* ---- módulo faq-data ---- */
{
const faqData = [
  {
    "id": 1,
    "category": "Señales",
    "question": "¿Qué significa la señal de alto?",
    "answer": "Indica que debes detener completamente el vehículo antes de la línea o del cruce y avanzar solo cuando sea seguro."
  },
  {
    "id": 2,
    "category": "Señales",
    "question": "¿Qué hago ante una señal de ceda el paso?",
    "answer": "Reduce la velocidad y cede el paso a quienes tengan prioridad. Detente si es necesario para evitar un conflicto."
  },
  {
    "id": 3,
    "category": "Señales",
    "question": "¿Qué indican las señales preventivas?",
    "answer": "Advierten sobre condiciones o riesgos que puedes encontrar más adelante, para que ajustes tu conducción."
  },
  {
    "id": 4,
    "category": "Señales",
    "question": "¿Para qué sirven las señales informativas?",
    "answer": "Orientan sobre destinos, rutas, servicios y lugares de interés."
  },
  {
    "id": 5,
    "category": "Señales",
    "question": "¿Qué debo hacer ante una señal de zona escolar?",
    "answer": "Reduce la velocidad, mantente alerta y presta especial atención a estudiantes y cruces peatonales."
  },
  {
    "id": 6,
    "category": "Señales",
    "question": "¿Qué significa prohibido estacionarse?",
    "answer": "Que no debes estacionar el vehículo en el tramo o lugar indicado por la señal."
  },
  {
    "id": 7,
    "category": "Semáforos",
    "question": "¿Qué significa la luz roja?",
    "answer": "Debes detenerte antes de la línea de alto o del cruce y esperar una indicación que permita avanzar."
  },
  {
    "id": 8,
    "category": "Semáforos",
    "question": "¿Qué debo hacer con la luz amarilla?",
    "answer": "Advierte el cambio de señal. Detente si puedes hacerlo con seguridad, sin frenadas peligrosas."
  },
  {
    "id": 9,
    "category": "Semáforos",
    "question": "¿Puedo avanzar con luz verde si el cruce está bloqueado?",
    "answer": "No. Espera hasta que puedas cruzar sin bloquear la intersección y sea seguro avanzar."
  },
  {
    "id": 10,
    "category": "Semáforos",
    "question": "¿Qué hago si el semáforo no funciona?",
    "answer": "Reduce la velocidad, extrema precauciones, observa la señalización y sigue las indicaciones de la autoridad. No asumas que tienes prioridad."
  },
  {
    "id": 11,
    "category": "Reglamento",
    "question": "¿Por qué debo respetar el límite de velocidad?",
    "answer": "Porque te da más tiempo para reaccionar y ayuda a reducir la gravedad de un posible siniestro."
  },
  {
    "id": 12,
    "category": "Reglamento",
    "question": "¿Debo ceder el paso a peatones?",
    "answer": "Debes respetar los cruces y las reglas de prioridad aplicables, y evitar poner en riesgo a las personas que caminan."
  },
  {
    "id": 13,
    "category": "Reglamento",
    "question": "¿Es obligatorio usar cinturón de seguridad?",
    "answer": "El cinturón es una medida esencial de protección. Utilízalo correctamente y consulta la normativa vigente aplicable."
  },
  {
    "id": 14,
    "category": "Reglamento",
    "question": "¿Puedo usar el celular mientras conduzco?",
    "answer": "Manipular el teléfono distrae. Evítalo y detente en un lugar permitido y seguro si necesitas usarlo."
  },
  {
    "id": 15,
    "category": "Reglamento",
    "question": "¿Puedo conducir después de beber alcohol?",
    "answer": "No. No conduzcas si el alcohol u otra sustancia afecta tus capacidades; busca una alternativa segura."
  },
  {
    "id": 16,
    "category": "Reglamento",
    "question": "¿Cómo debo cambiar de carril?",
    "answer": "Señaliza con anticipación, revisa espejos y puntos ciegos y cambia solo si hay espacio suficiente y está permitido."
  },
  {
    "id": 17,
    "category": "Reglamento",
    "question": "¿Qué distancia debo dejar con el vehículo de adelante?",
    "answer": "Deja suficiente espacio para reaccionar y frenar; aumenta la distancia con lluvia, poca visibilidad o pavimento resbaladizo."
  },
  {
    "id": 18,
    "category": "Reglamento",
    "question": "¿Dónde puedo estacionarme?",
    "answer": "En lugares permitidos, sin bloquear banquetas, rampas, accesos, cruces ni visibilidad."
  },
  {
    "id": 19,
    "category": "Autos",
    "question": "¿Qué reviso antes de un viaje en automóvil?",
    "answer": "Revisa llantas, frenos, luces, espejos, limpiaparabrisas, cinturones y documentación necesaria."
  },
  {
    "id": 20,
    "category": "Autos",
    "question": "¿Por qué debo revisar las llantas?",
    "answer": "La presión inadecuada, el desgaste o los daños pueden afectar el agarre y el control del vehículo."
  },
  {
    "id": 21,
    "category": "Autos",
    "question": "¿Qué hago si fallan los frenos?",
    "answer": "Mantén la calma, evita movimientos bruscos, intenta reducir la velocidad de forma controlada y busca detenerte en un lugar seguro. Solicita asistencia."
  },
  {
    "id": 22,
    "category": "Autos",
    "question": "¿Cuándo debo usar las luces del vehículo?",
    "answer": "Utiliza las luces apropiadas a las condiciones de visibilidad y a las reglas vigentes; mantenlas limpias y funcionando."
  },
  {
    "id": 23,
    "category": "Autos",
    "question": "¿Para qué sirven los espejos y puntos ciegos?",
    "answer": "Ayudan a observar el entorno, pero no muestran todo. Revisa los puntos ciegos antes de cambiar de carril."
  },
  {
    "id": 24,
    "category": "Motos",
    "question": "¿Es importante usar casco en motocicleta?",
    "answer": "Sí. Un casco adecuado, bien ajustado y abrochado ayuda a proteger la cabeza. Usa equipo de protección apropiado."
  },
  {
    "id": 25,
    "category": "Motos",
    "question": "¿Puede viajar un pasajero en motocicleta sin casco?",
    "answer": "No es una práctica segura. Conductor y pasajero deben utilizar casco adecuado y respetar la normativa vigente."
  },
  {
    "id": 26,
    "category": "Motos",
    "question": "¿Cómo debo conducir bajo la lluvia en moto?",
    "answer": "Reduce la velocidad, aumenta la distancia, evita frenadas o giros bruscos y extrema la atención sobre superficies resbaladizas."
  },
  {
    "id": 27,
    "category": "Motos",
    "question": "¿Cómo me hago visible en motocicleta?",
    "answer": "Usa iluminación funcional, ropa visible cuando sea posible y señaliza tus maniobras con anticipación."
  },
  {
    "id": 28,
    "category": "Peatones",
    "question": "¿Por dónde debo caminar?",
    "answer": "Utiliza la banqueta cuando exista y cruza por lugares habilitados, observando el tránsito antes de avanzar."
  },
  {
    "id": 29,
    "category": "Peatones",
    "question": "¿Cómo cruzo una calle de forma segura?",
    "answer": "Busca un cruce adecuado, observa ambos sentidos, respeta los semáforos peatonales y evita salir de forma repentina."
  },
  {
    "id": 30,
    "category": "Peatones",
    "question": "¿Puedo mirar el celular al cruzar?",
    "answer": "Es más seguro guardar el teléfono y prestar atención a vehículos, bicicletas y señales."
  },
  {
    "id": 31,
    "category": "Peatones",
    "question": "¿Qué deben hacer niñas y niños al cruzar?",
    "answer": "Deben cruzar acompañados por una persona adulta cuando corresponda, usar cruces seguros y seguir las señales."
  },
  {
    "id": 32,
    "category": "Multas",
    "question": "¿Cuánto cuesta una multa de tránsito?",
    "answer": "El importe depende de la infracción y de la normativa vigente. Consulta una fuente oficial del Estado de México; este sitio no publica montos sin verificar."
  },
  {
    "id": 33,
    "category": "Multas",
    "question": "¿Dónde verifico el fundamento de una infracción?",
    "answer": "Consulta el reglamento y los canales oficiales de las autoridades competentes del Estado de México y del municipio."
  },
  {
    "id": 34,
    "category": "Multas",
    "question": "¿Esta página sustituye una consulta legal?",
    "answer": "No. CECytoVial es un recurso educativo y no sustituye la consulta de las disposiciones oficiales ni la asesoría correspondiente."
  },
  {
    "id": 35,
    "category": "Multas",
    "question": "¿Qué pasa si ignoro una señal vial?",
    "answer": "Puedes crear una situación peligrosa y, según la norma aplicable, enfrentar consecuencias administrativas. Verifica el supuesto legal oficial."
  },
  {
    "id": 36,
    "category": "Emergencias",
    "question": "¿Cuál es el número nacional de emergencias en México?",
    "answer": "El 911 es el número de emergencias. Úsalo solo cuando exista una situación que requiera atención inmediata."
  },
  {
    "id": 37,
    "category": "Emergencias",
    "question": "¿Qué información doy al llamar a emergencias?",
    "answer": "Indica ubicación, tipo de incidente, riesgos visibles, número de personas afectadas y responde con calma las preguntas del operador."
  },
  {
    "id": 38,
    "category": "Emergencias",
    "question": "¿Debo mover a una persona lesionada en un choque?",
    "answer": "No la muevas salvo que exista un peligro inmediato que lo haga indispensable. Llama a emergencias y sigue las instrucciones del operador."
  },
  {
    "id": 39,
    "category": "Emergencias",
    "question": "¿Qué hago si presencio un accidente vial?",
    "answer": "Detente únicamente en un lugar seguro, evita exponerte, solicita ayuda a los servicios de emergencia y no obstruyas el acceso."
  },
  {
    "id": 40,
    "category": "Trámites",
    "question": "¿Dónde consulto los trámites de licencia?",
    "answer": "Consulta los portales oficiales del Gobierno del Estado de México para conocer requisitos, costos y citas actualizados."
  },
  {
    "id": 41,
    "category": "Trámites",
    "question": "¿Dónde verifico requisitos de circulación?",
    "answer": "Revisa las páginas oficiales estatales y municipales pertinentes. Los requisitos pueden cambiar según el vehículo y el trámite."
  },
  {
    "id": 42,
    "category": "Trámites",
    "question": "¿Puedo usar esta página como comprobante oficial?",
    "answer": "No. La plataforma es educativa y no emite documentos, permisos, multas ni constancias oficiales."
  },
  {
    "id": 43,
    "category": "Cultura vial",
    "question": "¿Qué es la cultura vial?",
    "answer": "Es el conjunto de conocimientos, hábitos y actitudes que ayudan a convivir de manera segura y respetuosa en las vías."
  },
  {
    "id": 44,
    "category": "Cultura vial",
    "question": "¿Cómo puedo ayudar a prevenir accidentes?",
    "answer": "Respeta las señales, evita distracciones, adapta tu velocidad, usa protección y considera a las personas más vulnerables."
  },
  {
    "id": 45,
    "category": "Cultura vial",
    "question": "¿Por qué es importante la cortesía vial?",
    "answer": "La paciencia y el respeto facilitan la convivencia y ayudan a evitar maniobras agresivas o peligrosas."
  },
  {
    "id": 46,
    "category": "Cultura vial",
    "question": "¿Qué hago si una señal está dañada?",
    "answer": "Evita maniobras arriesgadas y reporta la situación mediante un canal oficial local. Esta web no envía reportes a autoridades."
  },
  {
    "id": 47,
    "category": "Cultura vial",
    "question": "¿Cómo propongo mejorar una calle de mi comunidad?",
    "answer": "Puedes registrar una propuesta en el formulario de esta página como ejercicio educativo; recuerda que se guarda en la base de datos de la plataforma y no es una denuncia oficial."
  },
  {
    "id": 48,
    "category": "Cultura vial",
    "question": "¿Qué es un punto ciego?",
    "answer": "Es una zona alrededor del vehículo que no se observa directamente con los espejos. Verifícala antes de maniobrar."
  },
  {
    "id": 49,
    "category": "Cultura vial",
    "question": "¿Qué hago si estoy cansado al conducir?",
    "answer": "Detente en un lugar seguro y descansa. No continúes si el cansancio reduce tu atención o capacidad de reacción."
  },
  {
    "id": 50,
    "category": "Cultura vial",
    "question": "¿Qué debo hacer ante una zona de obras?",
    "answer": "Reduce la velocidad, respeta las señales temporales, mantén distancia y sigue las indicaciones del personal autorizado."
  }
];

window.__cecytoModules["faq-data"] = {faqData: faqData};
}


/* ---- módulo validation ---- */
{
// Funciones auxiliares para normalizar, limitar, guardar y mostrar mensajes.
function normalizeText(value=''){return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function cleanText(value='',max=600){return String(value).trim().slice(0,max)}
function readLocalArray(key){try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[]}catch{return []}}
function saveLocalArray(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
function setStatus(element,message,success=false){if(!element)return;element.textContent=message;element.style.color=success?'#2F5C1A':'#a33a2e'}

window.__cecytoModules["validation"] = {normalizeText: normalizeText, cleanText: cleanText, readLocalArray: readLocalArray, saveLocalArray: saveLocalArray, setStatus: setStatus};
}


/* ---- módulo navigation ---- */
{
/** Navegación accesible, menú móvil, sección activa y regreso al inicio. */
// Inicializa navegación, menú móvil, sección activa y botón de regreso al inicio.
function initNavigation() {
  const nav = document.querySelector('#mainNav');
  const toggler = document.querySelector('.navbar-toggler');
  const links = [...document.querySelectorAll('.navbar-nav .nav-link')];
  const top = document.querySelector('#backToTop');
  const year = document.querySelector('#currentYear');

  // Bootstrap controla el menú cuando está disponible; este respaldo mantiene la interacción sin él.
  if (nav && toggler) {
    toggler.addEventListener('click', () => {
      if (window.bootstrap?.Collapse) return;
      const expanded = toggler.getAttribute('aria-expanded') === 'true';
      nav.classList.toggle('show', !expanded);
      toggler.setAttribute('aria-expanded', String(!expanded));
      toggler.setAttribute('aria-label', expanded ? 'Abrir menú' : 'Cerrar menú');
    });
  }

  links.forEach(link => link.addEventListener('click', () => {
    if (window.innerWidth >= 992 || !nav?.classList.contains('show')) return;
    if (window.bootstrap?.Collapse) window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
    else {
      nav.classList.remove('show');
      toggler?.setAttribute('aria-expanded', 'false');
      toggler?.setAttribute('aria-label', 'Abrir menú');
    }
  }));

  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(section => observer.observe(section));
  }

  if (top) {
    const updateTop = () => top.classList.toggle('visible', window.scrollY > 450);
    window.addEventListener('scroll', updateTop, { passive: true });
    updateTop();
    top.addEventListener('click', () => window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    }));
  }
  if (year) year.textContent = String(new Date().getFullYear());
}

window.__cecytoModules["navigation"] = {initNavigation: initNavigation};
}


/* ---- módulo traffic-signs ---- */
{
const signs = [{"id": 1, "name": "ALTO", "category": "restrictiva", "title": "Detención obligatoria", "description": "Debes detener completamente el vehículo antes de la línea o del cruce y continuar solo cuando sea seguro.", "meaning": "Evita conflictos en intersecciones.", "behavior": "Evita conflictos en intersecciones.", "risk": "Colisiones laterales o atropellamientos."}, {"id": 2, "name": "CEDA EL PASO", "category": "restrictiva", "title": "Ceder prioridad", "description": "Reduce la velocidad y cede el paso a quienes tengan prioridad. Detente si es necesario.", "meaning": "Observa ambos sentidos y avanza solo cuando no obligues a otros a frenar.", "behavior": "Observa ambos sentidos y avanza solo cuando no obligues a otros a frenar.", "risk": "Choques en incorporaciones y cruces."}, {"id": 3, "name": "LÍMITE DE VELOCIDAD", "category": "restrictiva", "title": "Velocidad máxima indicada", "description": "No excedas la velocidad señalada y adapta la marcha al clima y al camino.", "meaning": "Mantén una velocidad prudente y respeta los límites aplicables.", "behavior": "Mantén una velocidad prudente y respeta los límites aplicables.", "risk": "Pérdida de control y mayor gravedad de impactos."}, {"id": 4, "name": "NO GIRAR EN U", "category": "restrictiva", "title": "Maniobra prohibida", "description": "No realices un giro de retorno en el tramo señalizado.", "meaning": "Continúa hasta un lugar permitido para cambiar de sentido.", "behavior": "Continúa hasta un lugar permitido para cambiar de sentido.", "risk": "Choques frontales o laterales."}, {"id": 5, "name": "NO ESTACIONARSE", "category": "restrictiva", "title": "Estacionamiento prohibido", "description": "No dejes el vehículo estacionado en la zona señalizada.", "meaning": "Busca un espacio permitido sin obstruir accesos ni visibilidad.", "behavior": "Busca un espacio permitido sin obstruir accesos ni visibilidad.", "risk": "Obstrucción del tránsito y riesgos para peatones."}, {"id": 6, "name": "PROHIBIDO REBASAR", "category": "restrictiva", "title": "Rebase prohibido", "description": "No adelantes a otro vehículo en el tramo restringido.", "meaning": "Conserva distancia y espera una zona permitida y segura.", "behavior": "Conserva distancia y espera una zona permitida y segura.", "risk": "Choques frontales."}, {"id": 7, "name": "PROHIBIDO EL PASO", "category": "restrictiva", "title": "Acceso restringido", "description": "No ingreses al área o vía indicada.", "meaning": "Busca una ruta alterna autorizada.", "behavior": "Busca una ruta alterna autorizada.", "risk": "Ingreso a zonas peligrosas o de circulación contraria."}, {"id": 8, "name": "SENTIDO OBLIGATORIO", "category": "restrictiva", "title": "Dirección de circulación", "description": "Sigue el sentido indicado por la señal.", "meaning": "Planea tu maniobra con anticipación y no circules en sentido contrario.", "behavior": "Planea tu maniobra con anticipación y no circules en sentido contrario.", "risk": "Choques frontales y confusión vial."}, {"id": 9, "name": "CURVA PELIGROSA", "category": "preventiva", "title": "Curva próxima", "description": "Advierte una curva que requiere precaución.", "meaning": "Reduce la velocidad antes de entrar y evita maniobras bruscas.", "behavior": "Reduce la velocidad antes de entrar y evita maniobras bruscas.", "risk": "Derrapes y salidas del camino."}, {"id": 10, "name": "ZONA ESCOLAR", "category": "preventiva", "title": "Presencia de estudiantes", "description": "Advierte la proximidad de una zona escolar.", "meaning": "Reduce la velocidad, presta atención y cede el paso donde corresponda.", "behavior": "Reduce la velocidad, presta atención y cede el paso donde corresponda.", "risk": "Atropellamientos de niñas, niños y jóvenes."}, {"id": 11, "name": "CRUCE PEATONAL", "category": "preventiva", "title": "Paso de peatones", "description": "Advierte un lugar donde pueden cruzar peatones.", "meaning": "Observa ambos lados y cede el paso conforme a la señalización.", "behavior": "Observa ambos lados y cede el paso conforme a la señalización.", "risk": "Atropellamientos."}, {"id": 12, "name": "REDUCCIÓN DE CARRILES", "category": "preventiva", "title": "Menos carriles adelante", "description": "Indica que la vía perderá uno o más carriles.", "meaning": "Ajusta velocidad e incorpórate con anticipación y señalización.", "behavior": "Ajusta velocidad e incorpórate con anticipación y señalización.", "risk": "Frenados repentinos y choques laterales."}, {"id": 13, "name": "TOPES", "category": "preventiva", "title": "Reductor de velocidad", "description": "Advierte la presencia de un tope o irregularidad.", "meaning": "Reduce la velocidad de forma gradual.", "behavior": "Reduce la velocidad de forma gradual.", "risk": "Pérdida de control o daños al vehículo."}, {"id": 14, "name": "CRUCE DE CAMINOS", "category": "preventiva", "title": "Intersección próxima", "description": "Advierte un cruce de vías.", "meaning": "Disminuye la velocidad y verifica prioridades y señalización.", "behavior": "Disminuye la velocidad y verifica prioridades y señalización.", "risk": "Colisiones en intersecciones."}, {"id": 15, "name": "ZONA DE OBRAS", "category": "preventiva", "title": "Trabajos en la vía", "description": "Advierte trabajos, personal o maquinaria.", "meaning": "Obedece indicaciones temporales y mantén distancia.", "behavior": "Obedece indicaciones temporales y mantén distancia.", "risk": "Golpes con trabajadores, maquinaria u obstáculos."}, {"id": 16, "name": "SUPERFICIE RESBALADIZA", "category": "preventiva", "title": "Menor adherencia", "description": "Advierte que la superficie puede reducir el agarre.", "meaning": "Evita frenadas, aceleraciones y giros bruscos.", "behavior": "Evita frenadas, aceleraciones y giros bruscos.", "risk": "Derrapes y pérdida de control."}, {"id": 17, "name": "PENDIENTE PRONUNCIADA", "category": "preventiva", "title": "Pendiente fuerte", "description": "Advierte una bajada o subida pronunciada.", "meaning": "Modera la velocidad y usa correctamente la transmisión y los frenos.", "behavior": "Modera la velocidad y usa correctamente la transmisión y los frenos.", "risk": "Sobrecalentamiento de frenos o pérdida de control."}, {"id": 18, "name": "CRUCE FERROVIARIO", "category": "preventiva", "title": "Vía de tren próxima", "description": "Advierte la cercanía de una vía ferroviaria.", "meaning": "Observa y obedece señales; nunca te detengas sobre las vías.", "behavior": "Observa y obedece señales; nunca te detengas sobre las vías.", "risk": "Colisión con tren."}, {"id": 19, "name": "HOSPITAL", "category": "informativa", "title": "Servicio médico cercano", "description": "Identifica la ubicación de un hospital o servicio de salud.", "meaning": "Sigue la ruta indicada y no obstruyas accesos de emergencia.", "behavior": "Sigue la ruta indicada y no obstruyas accesos de emergencia.", "risk": "Retrasos al buscar atención médica."}, {"id": 20, "name": "GASOLINERA", "category": "informativa", "title": "Combustible disponible", "description": "Señala un servicio de combustible.", "meaning": "Estaciónate solo en zonas autorizadas y apaga el motor al cargar.", "behavior": "Estaciónate solo en zonas autorizadas y apaga el motor al cargar.", "risk": "Incidentes por manejo inseguro de combustible."}, {"id": 21, "name": "ESTACIONAMIENTO", "category": "informativa", "title": "Área para estacionar", "description": "Indica un área destinada al estacionamiento.", "meaning": "Respeta cajones reservados, accesos y señalización del lugar.", "behavior": "Respeta cajones reservados, accesos y señalización del lugar.", "risk": "Bloqueo de circulación y accesibilidad."}, {"id": 22, "name": "DESTINOS Y RUTAS", "category": "informativa", "title": "Orientación de trayecto", "description": "Muestra destinos, direcciones o rutas.", "meaning": "Lee la señal con anticipación y evita manipular el celular al conducir.", "behavior": "Lee la señal con anticipación y evita manipular el celular al conducir.", "risk": "Cambios bruscos de carril por desorientación."}, {"id": 23, "name": "SERVICIOS TURÍSTICOS", "category": "informativa", "title": "Atractivos y servicios", "description": "Orienta hacia servicios o sitios de interés turístico.", "meaning": "Planifica la ruta y detente en un lugar seguro para consultar mapas.", "behavior": "Planifica la ruta y detente en un lugar seguro para consultar mapas.", "risk": "Distracciones y maniobras repentinas."}, {"id": 24, "name": "POBLACIÓN", "category": "informativa", "title": "Localidad cercana", "description": "Indica el nombre o la ubicación de una población.", "meaning": "Respeta los límites y las condiciones de la zona urbana.", "behavior": "Respeta los límites y las condiciones de la zona urbana.", "risk": "Riesgos por cambios de entorno vial."}, {"id": 25, "name": "SERVICIOS DE EMERGENCIA", "category": "informativa", "title": "Ayuda disponible", "description": "Orienta hacia servicios de emergencia.", "meaning": "Facilita el paso de vehículos de emergencia y sigue instrucciones oficiales.", "behavior": "Facilita el paso de vehículos de emergencia y sigue instrucciones oficiales.", "risk": "Retrasos en la atención."}, {"id": 26, "name": "PEATONES", "category": "preventiva", "title": "Presencia peatonal", "description": "Advierte que puede haber personas caminando cerca de la vía.", "meaning": "Reduce la velocidad y mantén atención en banquetas y accesos.", "behavior": "Reduce la velocidad y mantén atención en banquetas y accesos.", "risk": "Atropellamientos."}, {"id": 27, "name": "DOBLE SENTIDO", "category": "preventiva", "title": "Tránsito en ambos sentidos", "description": "Advierte circulación vehicular en sentidos opuestos.", "meaning": "Mantente en tu carril y evita rebasar sin visibilidad y autorización.", "behavior": "Mantente en tu carril y evita rebasar sin visibilidad y autorización.", "risk": "Choques frontales."}, {"id": 28, "name": "ANIMALES EN LA VÍA", "category": "preventiva", "title": "Posible cruce de animales", "description": "Advierte presencia posible de animales.", "meaning": "Reduce velocidad y evita maniobras repentinas.", "behavior": "Reduce velocidad y evita maniobras repentinas.", "risk": "Colisiones o pérdida de control."}];
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
// Inicializa la búsqueda, el filtro por categoría y el modal de señales.
function initTrafficSigns(){
 const grid=document.querySelector('#signGrid'), search=document.querySelector('#signSearch'), category=document.querySelector('#signCategory'), count=document.querySelector('#signCount'), empty=document.querySelector('#noSigns');
 if(!grid)return;
 const modalEl=document.querySelector('#signModal'); const modal=window.bootstrap?.Modal?.getOrCreateInstance(modalEl);
 function showModal(){if(modal){modal.show();return}modalEl.style.display='block';modalEl.classList.add('show');modalEl.setAttribute('aria-hidden','false');document.body.classList.add('modal-open')}
 function hideModal(){if(modal){modal.hide();return}modalEl.style.display='none';modalEl.classList.remove('show');modalEl.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}
 modalEl?.querySelector('.btn-close')?.addEventListener('click',hideModal);
 modalEl?.addEventListener('click',event=>{if(event.target===modalEl)hideModal()});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modalEl?.classList.contains('show'))hideModal()});
 function render(){const q=normalize(search.value);const cat=category.value;const results=signs.filter(s=>(cat==='todas'||s.category===cat)&&normalize([s.name,s.title,s.description,s.meaning,s.risk].join(' ')).includes(q));grid.replaceChildren();count.textContent=`${results.length} de ${signs.length} señales mostradas`;
 results.forEach(s=>{const card=document.createElement('button');card.type='button';card.className='sign-card text-start';card.setAttribute('aria-label',`Ver detalles de la señal ${s.name}`);const art=document.createElement('div');art.className='sign-art';const symbol=document.createElement('span');symbol.className=`sign-symbol ${s.category}`;const inner=document.createElement('span');inner.textContent=s.name;symbol.append(inner);art.append(symbol);const catLabel=document.createElement('span');catLabel.className='sign-category';catLabel.textContent=s.category==='restrictiva'?'Restrictiva':s.category==='preventiva'?'Preventiva':'Informativa';const title=document.createElement('h3');title.textContent=s.name;const desc=document.createElement('p');desc.textContent=s.title;card.append(art,catLabel,title,desc);card.addEventListener('click',()=>openDetails(s));grid.append(card)});empty.classList.toggle('d-none',results.length!==0)}
 function openDetails(s){document.querySelector('#modalSignSymbol').textContent=s.category==='restrictiva'?'!':s.category==='preventiva'?'⚠':'i';document.querySelector('#modalSignCategory').textContent=s.category;document.querySelector('#signModalTitle').textContent=s.name;document.querySelector('#modalSignDescription').textContent=s.description;document.querySelector('#modalSignMeaning').textContent=s.meaning;document.querySelector('#modalSignBehavior').textContent=s.behavior;document.querySelector('#modalSignRisk').textContent=s.risk;showModal()}
 search.addEventListener('input',render);category.addEventListener('change',render);document.querySelector('#resetSigns').addEventListener('click',()=>{search.value='';category.value='todas';render();search.focus()});render();
}

window.__cecytoModules["traffic-signs"] = {initTrafficSigns: initTrafficSigns};
}


/* ---- módulo traffic-rules ---- */
{
const rules=[
['Respeto a peatones','Cede el paso en cruces y evita invadir banquetas o pasos peatonales.','Si alguien espera para cruzar, reduce la velocidad y detente cuando corresponda.','Prioriza la seguridad de las personas vulnerables.','Atropellamientos.','bi-person-walking'],
['Prioridad de paso','Respeta semáforos, señales, indicaciones de agentes y reglas de prioridad aplicables.','En una intersección, observa antes de avanzar aunque tengas preferencia.','Confirma que el cruce esté despejado.','Colisiones laterales.','bi-signpost-split'],
['Semáforos','Obedece la indicación luminosa y no bloquees la intersección.','No aceleres para intentar pasar cuando ya no es seguro.','Detente en rojo y avanza con precaución cuando esté permitido.','Choques y bloqueos.','bi-stoplights'],
['Velocidad prudente','Respeta límites vigentes y adapta la velocidad a la visibilidad, el clima y el tránsito.','Cerca de una escuela, reduce la velocidad con anticipación.','Conduce a una velocidad que permita detenerte con seguridad.','Pérdida de control.','bi-speedometer2'],
['Cinturón de seguridad','Utiliza el cinturón correctamente y verifica que los ocupantes también lo usen.','Antes de iniciar el viaje, todos se abrochan el cinturón.','Ajusta la banda sin holguras y sigue las instrucciones del vehículo.','Lesiones graves en una colisión.','bi-shield-check'],
['Casco para motociclistas','Usa casco adecuado, abrochado y en buen estado; también equipo protector.','Antes de arrancar, comprueba el ajuste y la correa del casco.','Utiliza equipo certificado conforme a las normas aplicables.','Lesiones en la cabeza.','bi-bicycle'],
['Distancia de seguridad','Mantén espacio suficiente para reaccionar y frenar sin golpear al vehículo de adelante.','Aumenta la distancia cuando llueve o hay poca visibilidad.','Evita seguir demasiado cerca.','Choques por alcance.','bi-arrows-expand'],
['Direccionales y cambios de carril','Señaliza con anticipación y verifica espejos y puntos ciegos antes de maniobrar.','Antes de cambiar de carril, señaliza y confirma que haya espacio.','No cortes el paso ni hagas movimientos repentinos.','Choques laterales.','bi-arrow-left-right'],
['Alcohol, drogas y conducción','No conduzcas bajo los efectos de alcohol, drogas o sustancias que afecten tus capacidades.','Organiza un conductor sobrio o transporte alternativo.','Nunca te pongas al volante si tu capacidad está alterada.','Siniestros graves.','bi-slash-circle'],
['Celular y distracciones','Evita manipular el teléfono mientras conduces; programa la ruta antes de salir.','Si necesitas revisar un mensaje, detente en un sitio permitido y seguro.','Mantén la atención en el entorno.','Reacciones tardías.','bi-phone'],
['Estacionamiento responsable','Estaciona en sitios permitidos sin bloquear rampas, banquetas, accesos o visibilidad.','No estaciones sobre una rampa para personas con discapacidad.','Respeta las señales y espacios reservados.','Obstrucción y riesgo peatonal.','bi-p-square'],
['Bicicletas y motocicletas','Respeta el espacio de quienes usan vehículos de dos ruedas y verifica puntos ciegos.','Antes de girar, revisa si hay una bicicleta junto al vehículo.','Adelanta solo con espacio suficiente y de forma permitida.','Colisiones con usuarios vulnerables.','bi-bicycle'],
['Zonas escolares','Reduce la velocidad y atiende la presencia de estudiantes, cruces y personal escolar.','No rebases un vehículo detenido para dejar pasar estudiantes sin verificar el entorno.','Sigue señalización y medidas temporales.','Atropellamientos.','bi-backpack'],
['Luces y visibilidad','Mantén luces y limpiaparabrisas funcionales y utiliza iluminación apropiada.','En lluvia o baja visibilidad, aumenta precaución y usa las luces pertinentes.','No circules con sistemas de iluminación defectuosos.','Colisiones por baja visibilidad.','bi-lightbulb']
];
const scenarios=[{q:'Te acercas a un cruce peatonal y una persona espera para cruzar. ¿Qué debes hacer?',opts:['Acelerar para pasar primero','Reducir la velocidad y ceder el paso cuando corresponda','Tocar el claxon para que espere'],correct:1,feedback:'Correcto. Reduce la velocidad y facilita el cruce peatonal de forma segura, conforme a la señalización.'},{q:'Comienza a llover y el pavimento está resbaladizo. ¿Qué es lo más seguro?',opts:['Aumentar la velocidad para salir pronto','Frenar de golpe en cada curva','Reducir velocidad y aumentar la distancia de seguridad'],correct:2,feedback:'Correcto. La lluvia reduce la adherencia; evita maniobras bruscas y deja más espacio para frenar.'},{q:'Necesitas leer un mensaje mientras conduces. ¿Qué haces?',opts:['Detenerte en un lugar permitido y seguro antes de revisarlo','Leerlo rápidamente en movimiento','Sostener el teléfono con una mano'],correct:0,feedback:'Correcto. La conducción exige atención. Detente en un sitio seguro y permitido antes de usar el teléfono.'},{q:'El semáforo está en verde, pero la intersección está bloqueada. ¿Qué haces?',opts:['Avanzar y quedar en medio','Esperar hasta poder cruzar sin bloquear la intersección','Seguir al vehículo de adelante sin mirar'],correct:1,feedback:'Correcto. Solo avanza si puedes cruzar sin obstruir la intersección y si es seguro hacerlo.'}];
// Genera las reglas y controla las preguntas de práctica vial.
function initTrafficRules(){const grid=document.querySelector('#rulesGrid');if(!grid)return;rules.forEach(r=>{const card=document.createElement('article');card.className='rule-card';const icon=document.createElement('i');icon.className=`rule-icon bi ${r[5]}`;const title=document.createElement('h3');title.textContent=r[0];const desc=document.createElement('p');desc.textContent=r[1];const example=document.createElement('p');example.textContent=`Ejemplo: ${r[2]}`;const meta=document.createElement('div');meta.className='rule-meta';const correct=document.createElement('p');correct.innerHTML='<strong>Conducta correcta:</strong> ';correct.append(document.createTextNode(r[3]));const risk=document.createElement('p');risk.innerHTML='<strong>Riesgo que previene:</strong> ';risk.append(document.createTextNode(r[4]));meta.append(correct,risk);card.append(icon,title,desc,example,meta);grid.append(card)});
 let index=0;const q=document.querySelector('#scenarioText'),opts=document.querySelector('#scenarioOptions'),feedback=document.querySelector('#scenarioFeedback'),next=document.querySelector('#nextScenario');function render(){const s=scenarios[index];q.textContent=s.q;opts.replaceChildren();feedback.textContent='';s.opts.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.addEventListener('click',()=>{if(opts.dataset.answered==='true')return;opts.dataset.answered='true';[...opts.children].forEach((x,j)=>{x.disabled=true;if(j===s.correct)x.classList.add('correct');else if(j===i)x.classList.add('incorrect')});feedback.textContent=i===s.correct?s.feedback:`No es la opción más segura. ${s.feedback}`});opts.append(b)});opts.dataset.answered='false'}next.addEventListener('click',()=>{index=(index+1)%scenarios.length;render()});render()}

window.__cecytoModules["traffic-rules"] = {initTrafficRules: initTrafficRules};
}


/* ---- módulo traffic-lights ---- */
{
const lights={rojo:{title:'Rojo: detente',tag:'Alto obligatorio',description:'Detente antes de la línea de alto o del cruce peatonal. No avances hasta que la señal lo permita y puedas hacerlo con seguridad.',action:'No bloquees el cruce ni te detengas sobre el paso peatonal.'},amarillo:{title:'Amarillo: precaución',tag:'Cambio de indicación',description:'Advierte que el semáforo está por cambiar. Detente si puedes hacerlo de manera segura, sin frenadas o maniobras peligrosas.',action:'No aceleres para intentar ganarle al cambio de luz.'},verde:{title:'Verde: avanza con atención',tag:'Paso permitido si es seguro',description:'Puedes avanzar cuando esté permitido y la intersección esté despejada. Mantén atención en peatones, ciclistas y otros vehículos.',action:'La luz verde no autoriza a entrar si vas a bloquear la intersección.'}};
// Conecta los controles del semáforo con su explicación.
function initTrafficLights(){const buttons=[...document.querySelectorAll('[data-light]')];if(!buttons.length)return;const title=document.querySelector('#lightTitle'),tag=document.querySelector('#lightTag'),desc=document.querySelector('#lightDescription'),action=document.querySelector('#lightAction');function choose(key){const item=lights[key];buttons.forEach(b=>{const active=b.dataset.light===key;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))});title.textContent=item.title;tag.textContent=item.tag;desc.textContent=item.description;action.textContent=item.action}buttons.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.light)));choose('rojo')}

window.__cecytoModules["traffic-lights"] = {initTrafficLights: initTrafficLights};
}


/* ---- módulo fines ---- */
{
const reviewedDate = '27/10/2026';
const regulationUrl = 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig079.pdf';
const fines = [
  { level: 'Leves', title: 'Estacionamiento indebido', description: 'Estacionarse donde está prohibido puede afectar la circulación, la accesibilidad y la visibilidad.', consequence: 'La sanción concreta depende del supuesto previsto en la disposición aplicable.' },
  { level: 'Graves', title: 'No respetar señales o semáforos', description: 'Ignorar una señal restrictiva, una indicación semafórica o una instrucción válida puede poner en riesgo a peatones y otros vehículos.', consequence: 'Puede generar una infracción administrativa conforme al reglamento aplicable.' },
  { level: 'Muy graves / súper graves', title: 'Conducir con capacidades alteradas', description: 'Conducir bajo los efectos de alcohol, drogas o sustancias que afecten las capacidades incrementa el riesgo vial.', consequence: 'Las consecuencias dependen de las circunstancias y de las disposiciones legales vigentes.' }
];

// Renderiza el catálogo informativo de multas.
function initFines() {
  const grid = document.querySelector('#fineGrid');
  if (!grid) return;
  grid.replaceChildren();
  fines.forEach(fine => {
    const card = document.createElement('article'); card.className = 'fine-card';
    const level = document.createElement('span'); level.className = 'fine-level'; level.textContent = fine.level;
    const title = document.createElement('h3'); title.textContent = fine.title;
    const description = document.createElement('p'); description.textContent = fine.description;
    const consequence = document.createElement('p'); consequence.textContent = fine.consequence;
    const amount = document.createElement('div'); amount.className = 'fine-amount';
    amount.textContent = `Importe pendiente de verificación oficial · Revisión informativa: ${reviewedDate}`;
    const legal = document.createElement('p'); legal.className = 'fine-legal';
    legal.textContent = 'Fundamento de consulta: Reglamento de Tránsito del Estado de México. Verifica la disposición y el artículo aplicable al caso concreto.';
    const link = document.createElement('a'); link.href = regulationUrl; link.target = '_blank';
    link.rel = 'noopener noreferrer'; link.textContent = 'Consultar reglamento oficial (PDF)';
    legal.append(document.createTextNode(' '), link);
    card.append(level, title, description, consequence, amount, legal); grid.append(card);
  });
}

window.__cecytoModules["fines"] = {initFines: initFines};
}


/* ---- módulo vehicle-safety ---- */
{
const safety=[['Direccionales e intermitentes','Comprueba que enciendan y sean visibles.','bi-arrow-left-right'],['Luces de freno y reversa','Pide apoyo para verificar su funcionamiento.','bi-lightbulb'],['Espejos retrovisores','Ajusta los espejos y revisa puntos ciegos.','bi-aspect-ratio'],['Frenos','Presta atención a ruidos, vibraciones o cambios al frenar.','bi-disc'],['Llantas','Revisa presión, desgaste y daños visibles.','bi-circle'],['Casco y protección','En motocicleta, usa casco bien ajustado y equipo apropiado.','bi-shield-check'],['Cinturón de seguridad','Verifica que cierre y se ajuste correctamente.','bi-person-check'],['Limpiaparabrisas','Revisa las gomas y el líquido limpiador.','bi-cloud-rain'],['Luces delanteras','Comprueba luces bajas, altas y su limpieza.','bi-brightness-high'],['Claxon','Verifica su funcionamiento y úsalo solo cuando sea necesario.','bi-volume-up']];
const checklist=['Llantas en buen estado y presión adecuada','Frenos sin señales evidentes de falla','Luces delanteras, traseras y direccionales funcionando','Espejos ajustados y limpios','Limpiaparabrisas y visibilidad adecuados','Cinturones de seguridad funcionando','Combustible suficiente para el trayecto','Casco abrochado y protección (motocicleta)','Documentación requerida y vigente','Ruta planeada y teléfono guardado'];
const KEY='cecytovial_checklist_v1';
// Crea la lista de revisión y conserva las casillas seleccionadas.
function initVehicleSafety(){const cards=document.querySelector('#safetyCards'),list=document.querySelector('#vehicleChecklist');if(!cards||!list)return;safety.forEach(s=>{const c=document.createElement('article');c.className='safety-card';const i=document.createElement('i');i.className=`bi ${s[2]}`;const h=document.createElement('h3');h.textContent=s[0];const p=document.createElement('p');p.textContent=s[1];c.append(i,h,p);cards.append(c)});let saved=[];try{saved=JSON.parse(localStorage.getItem(KEY)||'[]')}catch{}checklist.forEach((label,i)=>{const row=document.createElement('label');row.className='check-item';const input=document.createElement('input');input.type='checkbox';input.checked=saved.includes(i);input.value=String(i);const span=document.createElement('span');span.textContent=label;input.addEventListener('change',update);row.append(input,span);list.append(row)});function update(){const checked=[...list.querySelectorAll('input:checked')].map(x=>Number(x.value));try{localStorage.setItem(KEY,JSON.stringify(checked))}catch{}const pct=Math.round(checked.length/checklist.length*100);document.querySelector('#checkProgress').textContent=`${checked.length} de ${checklist.length}`;document.querySelector('#checkProgressFill').style.width=`${pct}%`;document.querySelector('#checkProgressBar').setAttribute('aria-valuenow',String(pct))}document.querySelector('#resetChecklist').addEventListener('click',()=>{list.querySelectorAll('input').forEach(x=>x.checked=false);update()});update()}

window.__cecytoModules["vehicle-safety"] = {initVehicleSafety: initVehicleSafety};
}


/* ---- módulo emergency ---- */
{
const contacts = [
  { name: '911 · Emergencias', desc: 'Número nacional para emergencias médicas, de seguridad y protección civil.', number: '911', icon: 'bi-telephone-inbound-fill', verified: true },
  { name: 'Protección Civil', desc: 'Para riesgos, incidentes y situaciones que requieren protección civil y bomberos de Villa Victoria.', number: '7223335198', icon: 'bi-life-preserver', verified: true },
  { name: 'Hospital Municipal "Guadalupe Victoria"', desc: 'Para solicitar apoyo prehospitalario ante una emergencia.', number: '7262515202', icon: 'bi-plus-circle', verified: true },
  { name: 'Tránsito y Policía Municipal', desc: 'Para asuntos locales de tránsito y seguridad. El contacto directo municipal debe confirmarse oficialmente.', number: '7262515520', icon: 'bi-shield-lock', verified: true }
];

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* intenta alternativa */ }
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed'; area.style.opacity = '0';
  document.body.append(area); area.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { copied = false; }
  area.remove();
  return copied;
}

// Muestra contactos de emergencia y permite copiar sus números.
function initEmergency() {
  const grid = document.querySelector('#emergencyGrid');
  if (!grid) return;
  grid.replaceChildren();
  contacts.forEach(contact => {
    const card = document.createElement('article');
    card.className = 'emergency-card';
    const icon = document.createElement('i'); icon.className = `bi ${contact.icon}`;
    const title = document.createElement('h3'); title.textContent = contact.name;
    const description = document.createElement('p'); description.textContent = contact.desc;
    const number = document.createElement('div'); number.className = 'emergency-number';
    number.textContent = contact.number || 'Contacto directo pendiente de confirmación oficial';
    const actions = document.createElement('div'); actions.className = 'emergency-actions';
    if (contact.number) {
      const call = document.createElement('a'); call.className = 'btn btn-primary-custom';
      call.href = `tel:${contact.number}`; call.textContent = 'Llamar';
      const copy = document.createElement('button'); copy.className = 'btn btn-outline-custom';
      copy.type = 'button'; copy.textContent = 'Copiar número';
      const status = document.createElement('span'); status.className = 'copy-status';
      status.setAttribute('aria-live', 'polite');
      copy.addEventListener('click', async () => {
        const success = await copyText(contact.number);
        status.textContent = success ? 'Número copiado.' : 'No se pudo copiar automáticamente. Puedes seleccionar el número 911.';
      });
      actions.append(call, copy, status);
    } else {
      const status = document.createElement('span'); status.className = 'badge text-bg-light';
      status.textContent = 'Verificar con fuente oficial'; actions.append(status);
    }
    card.append(icon, title, description, number, actions); grid.append(card);
  });
}

window.__cecytoModules["emergency"] = {initEmergency: initEmergency};
}


/* ---- módulo chatbot ---- */
{
const { faqData } = window.__cecytoModules['faq-data'];
const normalize = value => String(value ?? '')
  .toLocaleLowerCase('es-MX')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const STOP_WORDS = new Set(['como','para','donde','cuando','cual','cuales','quiero','puedo','debo','hago','hace','hacer','tengo','tiene','sobre','esta','este','esto','una','uno','unos','unas','que','del','las','los','por','con','sin','mi','mis','me','se','es','son','hay','si','no','al','en','y','o','un','a','el']);
const SYNONYMS = { 
   llueve: 'lluvia',
   lloviendo: 'lluvia', 
   lluvias: 'lluvia', 
   motocicleta: 'moto', 
   motocicletas: 'moto', 
   motociclista: 'moto', 
   motociclistas: 'moto', 
   automovil: 'auto', 
   automoviles: 'auto', 
   carro: 'auto', 
   coche: 'auto', 
   vehiculo: 'auto', 
   vehiculos: 'auto', 
   telefono: 'celular', 
   telefonos: 'celular', 
   semaforos: 'semaforo', 
   senales: 'senal', 
   senalamientos: 'senal', 
   peatonal: 'peaton', 
   peatones: 'peaton', 
   frenos: 'freno', 
   frenar: 'freno', 
   multas: 'multa', 
   emergencias: 'emergencia', 
   accidentes: 'accidente', 
   choques: 'accidente', 
   choque: 'accidente' };
const tokens = text => normalize(text).split(' ').filter(word => word.length > 2 && !STOP_WORDS.has(word)).map(word => SYNONYMS[word] || word);
const suggestions = [
  faqData[0], 
  faqData[1], 
  faqData[2], 
  faqData[4],
  faqData[5], 
  faqData[6], 
  faqData[7], 
  faqData[8], 
  faqData[9], 
  faqData[10], 
  faqData[11], 
  faqData[12], 
  faqData[13], 
  faqData[14], 
  faqData[14], 
  faqData[15], 
  faqData[16], 
  faqData[17], 
  faqData[18], 
  faqData[19], 
  faqData[20], 
  faqData[21], 
  faqData[22], 
  faqData[23], 
  faqData[24], 
  faqData[25], 
  faqData[26], 
  faqData[27], 
  faqData[28], 
  faqData[29], 
  faqData[30], 
  faqData[31], 
  faqData[32], 
  faqData[33], 
  faqData[34], 
  faqData[35], 
  faqData[36], 
  faqData[37], 
  faqData[38], 
  faqData[39], 
  faqData[40], 
  faqData[41], 
  faqData[42], 
  faqData[43], 
  faqData[44], 
  faqData[45], 
  faqData[46], 
  faqData[47], 
  faqData[48], 
  faqData[49]].filter(Boolean);

// Busca la respuesta más cercana mediante coincidencias de palabras y puntuación.
function findFaqAnswer(question) {
    const query = normalize(question);
    const queryTokens = [...new Set(tokens(question))];
    if (!queryTokens.length) return null;
    let best = null;
    let bestScore = 0;

    for (const item of faqData) {
      const normalizedQuestion = normalize(item.question);
      if (query === normalizedQuestion) return item;
      const questionTokens = [...new Set(tokens(item.question))];
      const answerTokens = [...new Set(tokens(item.answer))];
      const searchable = new Set([...questionTokens, ...tokens(item.category)]);
      let overlap = 0;
      queryTokens.forEach(word => { if (searchable.has(word)) overlap += 1; });
      const answerOverlap = queryTokens.filter(word => answerTokens.includes(word)).length;
      const coverage = overlap / Math.max(1, Math.min(queryTokens.length, 4));
      let score = overlap * 2 + answerOverlap * 0.25 + coverage;
      if (queryTokens.length === 2 && overlap === 1 && queryTokens.some(word => word.length >= 5 && searchable.has(word))) score += 1.75;
      // La coincidencia con la pregunta pesa más que palabras incidentales de la respuesta.
      if (normalizedQuestion.includes(query) || query.includes(normalizedQuestion.replace(/^que /, ''))) score += 5;
      if (score > bestScore) { best = item; bestScore = score; }
    }
    // Umbral deliberadamente conservador: ante una duda ajena al banco, derivar a Gemini.
    return bestScore >= 4.25 ? best : null;
  }

// Administra sugerencias, mensajes, envío de preguntas y limpieza del chat.
function initChatbot() {
  const form = document.querySelector('#chatForm');
  const input = document.querySelector('#chatInput');
  const messages = document.querySelector('#chatMessages');
  const suggestionsEl = document.querySelector('#suggestedQuestions');
  const clear = document.querySelector('#clearChat');
  if (!form || !input || !messages || !suggestionsEl || !clear) return;

  // No duplica botones si el módulo se vuelve a inicializar accidentalmente.
  suggestionsEl.replaceChildren();
  const suggestionWrap = document.createElement('div');
  suggestionWrap.id = 'suggestedButtons';
  suggestionWrap.className = 'suggested-buttons';
  suggestions.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.question;
    button.addEventListener('click', () => ask(item.question));
    suggestionWrap.append(button);
  });
  suggestionsEl.append(suggestionWrap);

  function addMessage(text, who = 'bot', withAI = false) {
    const row = document.createElement('div');
    row.className = `message ${who === 'user' ? 'user-message' : 'bot-message'}`;
    if (who === 'bot') {
      const avatar = document.createElement('span');
      avatar.className = 'message-avatar';
      const icon = document.createElement('i');
      icon.className = 'bi bi-robot';
      avatar.append(icon);
      row.append(avatar);
    }
    const body = document.createElement('div');
    body.className = 'message-content';
    body.textContent = text;
    if (withAI) {
      const link = document.createElement('a');
      link.href = 'https://gemini.google.com/app';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'ai-link';
      link.textContent = 'Abrir chat con Gemini';
      body.append(document.createElement('br'), link);
    }
    row.append(body);
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
  }



  function ask(rawQuestion) {
    const question = String(rawQuestion ?? '').trim();
    if (!question) return;
    addMessage(question, 'user');
    input.value = '';
    const answer = findFaqAnswer(question);
    if (answer) {
      addMessage(`${answer.answer}\n\nTema: ${answer.category}`);
    } else {
      addMessage('No encontré una respuesta específica a tu duda en mi banco de preguntas frecuentes. Para obtener más información o realizar una consulta personalizada, puedes ingresar directamente al chat con la Inteligencia Artificial haciendo clic en el siguiente enlace:', 'bot', true);
    }
    input.focus();
  }

  form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); });
  clear.addEventListener('click', () => {
    messages.replaceChildren();
    addMessage('Conversación limpiada en este dispositivo. ¿Qué te gustaría consultar sobre seguridad vial?');
    input.focus();
  });
}

window.__cecytoModules["chatbot"] = {findFaqAnswer: findFaqAnswer, initChatbot: initChatbot};
}


/* ---- módulo citizen-feedback (Supabase vía Flask) ---- */
{
const { cleanText, setStatus } = window.__cecytoModules['validation'];
// Envía un registro a Flask, que lo guarda en Supabase ligado al usuario autenticado.
async function sendFeedback(payload){const r=await fetch('/api/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(r.status===401){location.href='/login';throw new Error('sesión')}if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.error||'Error del servidor')}}
function initCitizenFeedback(){const citizenForm=document.querySelector('#citizenForm'),siteForm=document.querySelector('#siteFeedbackForm');if(!citizenForm)return;const citizenStatus=document.querySelector('#citizenStatus'),siteStatus=document.querySelector('#siteFeedbackStatus'),list=document.querySelector('#feedbackList');const desc=document.querySelector('#citizenDescription');desc.addEventListener('input',()=>document.querySelector('#citizenCharCount').textContent=String(desc.value.length));
// Valida la propuesta y la guarda en Supabase.
 citizenForm.addEventListener('submit',async e=>{e.preventDefault();if(document.querySelector('#citizenWebsite').value){setStatus(citizenStatus,'No se pudo procesar el formulario.');return}if(!citizenForm.reportValidity())return;const payload={tipo:'propuesta',nombre:cleanText(document.querySelector('#citizenName').value,60),categoria:document.querySelector('#citizenCategory').value,zona:cleanText(document.querySelector('#citizenZone').value,100),titulo:cleanText(document.querySelector('#citizenTitle').value,90),comentario:cleanText(desc.value,600)};try{await sendFeedback(payload)}catch(err){setStatus(citizenStatus,err.message||'No fue posible guardar.');return}citizenForm.reset();document.querySelector('#citizenCharCount').textContent='0';setStatus(citizenStatus,'Propuesta guardada correctamente.',true);render()});
// Conserva la calificación seleccionada mientras se completa el formulario.
 let rating=0;const ratingControl=document.querySelector('#ratingControl');ratingControl.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{rating=Number(btn.dataset.rating);document.querySelector('#siteRating').value=String(rating);ratingControl.querySelectorAll('button').forEach(b=>{const active=Number(b.dataset.rating)<=rating;b.classList.toggle('active',active);b.setAttribute('aria-checked',String(Number(b.dataset.rating)===rating))});document.querySelector('#ratingLabel').textContent=`${rating} de 5 estrellas`}));
// Comprueba que exista una calificación y guarda la opinión en Supabase.
 siteForm.addEventListener('submit',async e=>{e.preventDefault();if(!siteForm.reportValidity())return;if(!rating){setStatus(siteStatus,'Selecciona una calificación antes de guardar.');return}const payload={tipo:'opinion',nombre:cleanText(document.querySelector('#siteName').value,60),categoria:document.querySelector('#siteCategory').value,calificacion:rating,comentario:cleanText(document.querySelector('#siteComment').value,500)};try{await sendFeedback(payload)}catch(err){setStatus(siteStatus,err.message||'No fue posible guardar.');return}siteForm.reset();rating=0;ratingControl.querySelectorAll('button').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-checked','false')});document.querySelector('#ratingLabel').textContent='Sin calificar';setStatus(siteStatus,'Opinión guardada correctamente.',true);render()});
 document.querySelector('#clearFeedback').addEventListener('click',async()=>{if(!confirm('¿Borrar todas tus propuestas y opiniones guardadas?'))return;try{const r=await fetch('/api/mis-registros',{method:'DELETE'});if(!r.ok)throw new Error();setStatus(citizenStatus,'Se borraron tus registros.',true)}catch{setStatus(citizenStatus,'No se pudieron borrar los registros.')}render()});
// Muestra los registros recientes del usuario (Supabase) con acciones Editar / Eliminar.
 const mk=(t,c,fn)=>{const b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;b.addEventListener('click',fn);return b};
 const label=e=>e.tipo==='opinion'?'Opinión del sitio':'Propuesta ciudadana';
 function buildCard(e){const card=document.createElement('article');card.className='feedback-entry';const h=document.createElement('strong');h.textContent=e.titulo||label(e);const p=document.createElement('p');p.textContent=e.comentario;const meta=document.createElement('small');meta.textContent=`${label(e)} · ${e.categoria}${e.calificacion?` · ${e.calificacion}/5 estrellas`:''} · ${new Date(e.fecha).toLocaleString('es-MX')}`;const actions=document.createElement('div');actions.className='d-flex gap-2 mt-2';actions.append(mk('Editar','btn btn-sm btn-outline-success',()=>card.replaceWith(buildEditor(e))),mk('Eliminar','btn btn-sm btn-outline-danger',async()=>{if(!confirm('¿Eliminar este registro?'))return;try{const r=await fetch('/api/mis-registros/'+e.id,{method:'DELETE'});if(!r.ok)throw new Error();setStatus(citizenStatus,'Registro eliminado.',true)}catch{setStatus(citizenStatus,'No se pudo eliminar el registro.')}render()}));card.append(h,p,meta,actions);return card}
 function buildEditor(e){const card=document.createElement('article');card.className='feedback-entry';const msg=document.createElement('small');msg.className='text-danger d-block';let titulo,cal;if(e.tipo==='propuesta'){titulo=document.createElement('input');titulo.className='form-control form-control-sm mb-2';titulo.maxLength=90;titulo.value=e.titulo||'';titulo.setAttribute('aria-label','Título');card.append(titulo)}else{cal=document.createElement('select');cal.className='form-select form-select-sm mb-2';cal.setAttribute('aria-label','Calificación');[1,2,3,4,5].forEach(n=>cal.append(new Option(`${n} de 5 estrellas`,n)));cal.value=String(e.calificacion||5);card.append(cal)}const txt=document.createElement('textarea');txt.className='form-control form-control-sm mb-2';txt.rows=3;txt.maxLength=e.tipo==='propuesta'?600:500;txt.value=e.comentario;txt.setAttribute('aria-label','Comentario');const actions=document.createElement('div');actions.className='d-flex gap-2';actions.append(mk('Guardar','btn btn-sm btn-primary-custom',async()=>{const body={comentario:cleanText(txt.value,txt.maxLength)};if(titulo)body.titulo=cleanText(titulo.value,90);if(cal)body.calificacion=Number(cal.value);try{const r=await fetch('/api/mis-registros/'+e.id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.error||'Error')}setStatus(citizenStatus,'Registro actualizado.',true);render()}catch(err){msg.textContent=err.message||'No se pudo guardar.'}}),mk('Cancelar','btn btn-sm btn-outline-secondary',()=>render()));card.append(txt,actions,msg);return card}
 async function render(){list.replaceChildren();let entries=[];try{const r=await fetch('/api/mis-registros');if(r.ok)entries=await r.json()}catch{}if(!entries.length){const p=document.createElement('p');p.className='empty-list';p.textContent='Aún no tienes registros guardados.';list.append(p);return}entries.forEach(e=>list.append(buildCard(e)))}render()
}

window.__cecytoModules["citizen-feedback"] = {initCitizenFeedback: initCitizenFeedback};
}


/* ---- módulo main ---- */
{
const { initNavigation } = window.__cecytoModules['navigation'];
const { initTrafficSigns, signs } = window.__cecytoModules['traffic-signs'];
const { initTrafficRules } = window.__cecytoModules['traffic-rules'];
const { initTrafficLights } = window.__cecytoModules['traffic-lights'];
const { initFines } = window.__cecytoModules['fines'];
const { initVehicleSafety } = window.__cecytoModules['vehicle-safety'];
const { initEmergency } = window.__cecytoModules['emergency'];
const { initChatbot } = window.__cecytoModules['chatbot'];
const { initCitizenFeedback } = window.__cecytoModules['citizen-feedback'];
const { faqData } = window.__cecytoModules['faq-data'];
/** Inicializa módulos de forma independiente para que un fallo aislado no bloquee toda la web. */
document.addEventListener('DOMContentLoaded', () => {
  const modules = [
    ['navegación', initNavigation], ['señalamiento vial', initTrafficSigns],
    ['reglamento vial', initTrafficRules], ['semáforos', initTrafficLights],
    ['multas educativas', initFines], ['seguridad vehicular', initVehicleSafety],
    ['emergencias', initEmergency], ['asistente virtual', initChatbot],
    ['participación ciudadana', initCitizenFeedback]
  ];
  const failures = [];
  modules.forEach(([name, init]) => {
    try { init(); }
    catch (error) { console.error(`Error al iniciar el módulo ${name}:`, error); failures.push(name); }
  });
  const signStat = document.querySelector('#statSigns');
  const faqStat = document.querySelector('#statFaq');
  if (signStat) signStat.textContent = String(signs.length);
  if (faqStat) faqStat.textContent = String(faqData.length);
  if (failures.length) {
    const notice = document.createElement('p');
    notice.className = 'startup-warning';
    notice.setAttribute('role', 'status');
    notice.textContent = `Algunas funciones no pudieron iniciarse (${failures.join(', ')}). Recarga la página o consulta la consola del navegador.`;
    document.querySelector('main')?.prepend(notice);
  }
});

window.__cecytoModules["main"] = {};
}
