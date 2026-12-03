/* Presenta ejemplos informativos de infracciones y enlaza la fuente normativa oficial. */
const reviewedDate = '27/10/2026';
const regulationUrl = 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig079.pdf';
const fines = [
  { level: 'Leves', title: 'Estacionamiento indebido', description: 'Estacionarse donde está prohibido puede afectar la circulación, la accesibilidad y la visibilidad.', consequence: 'La sanción concreta depende del supuesto previsto en la disposición aplicable.' },
  { level: 'Graves', title: 'No respetar señales o semáforos', description: 'Ignorar una señal restrictiva, una indicación semafórica o una instrucción válida puede poner en riesgo a peatones y otros vehículos.', consequence: 'Puede generar una infracción administrativa conforme al reglamento aplicable.' },
  { level: 'Muy graves / súper graves', title: 'Conducir con capacidades alteradas', description: 'Conducir bajo los efectos de alcohol, drogas o sustancias que afecten las capacidades incrementa el riesgo vial.', consequence: 'Las consecuencias dependen de las circunstancias y de las disposiciones legales vigentes.' }
];

// Genera las tarjetas de multas a partir del catálogo definido en este archivo.
export function initFines() {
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
