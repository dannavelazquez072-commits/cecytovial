/* Muestra contactos de emergencia y las acciones disponibles para comunicarse. */
const contacts = [
  { name: '911 · Emergencias', desc: 'Número nacional para emergencias médicas, de seguridad y protección civil.', number: '911', icon: 'bi-telephone-inbound-fill', verified: true },
  { name: 'Protección Civil', desc: 'Para riesgos, incidentes y situaciones que requieren protección civil y bomberos de Villa Victoria.', number: '7223335198', icon: 'bi-life-preserver', verified: true },
  { name: 'Hospital Municipal "Guadalupe Victoria"', desc: 'Para solicitar apoyo prehospitalario ante una emergencia.', number: '7262515202', icon: 'bi-plus-circle', verified: true },
  { name: 'Tránsito y Policía Municipal', desc: 'Para asuntos locales de tránsito y seguridad. El contacto directo municipal debe confirmarse oficialmente.', number: '7262515520', icon: 'bi-shield-lock', verified: true }
];

// Copia un dato al portapapeles; si el navegador no lo permite, informa el fallo.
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

// Crea una tarjeta por contacto y agrega acciones como llamar o copiar el número.
export function initEmergency() {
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
