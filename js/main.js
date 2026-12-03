/* Punto de entrada: importa e inicializa los módulos que dan funcionalidad a la página. */
import { initNavigation } from './navigation.js';
import { initTrafficSigns, signs } from './traffic-signs.js';
import { initTrafficRules } from './traffic-rules.js';
import { initTrafficLights } from './traffic-lights.js';
import { initFines } from './fines.js';
import { initVehicleSafety } from './vehicle-safety.js';
import { initEmergency } from './emergency.js';
import { initChatbot } from './chatbot.js';
import { initCitizenFeedback } from './citizen-feedback.js';
import { faqData } from './faq-data.js';

/** Inicializa módulos de forma independiente para que un fallo aislado no bloquee toda la web. */
// Espera a que el HTML esté listo antes de buscar elementos e iniciar cada módulo.
document.addEventListener('DOMContentLoaded', () => {
// Cada módulo se registra como nombre + función de inicialización para poder arrancarlos de forma uniforme.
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
