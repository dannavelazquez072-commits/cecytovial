/* Gestiona el chat educativo: interpreta preguntas y muestra respuestas de las FAQ. */
import { faqData } from './faq-data.js';

// Convierte la pregunta a un formato uniforme para comparar palabras sin acentos ni signos.
const normalize = value => String(value ?? '')
  .toLocaleLowerCase('es-MX')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const STOP_WORDS = new Set(['como','para','donde','cuando','cual','cuales','quiero','puedo','debo','hago','hace','hacer','tengo','tiene','sobre','esta','este','esto','una','uno','unos','unas','que','del','las','los','por','con','sin','mi','mis','me','se','es','son','hay','si','no','al','en','y','o','un','a','el']);
const SYNONYMS = { llueve: 'lluvia', lloviendo: 'lluvia', lluvias: 'lluvia', motocicleta: 'moto', motocicletas: 'moto', motociclista: 'moto', motociclistas: 'moto', automovil: 'auto', automoviles: 'auto', carro: 'auto', coche: 'auto', vehiculo: 'auto', vehiculos: 'auto', telefono: 'celular', telefonos: 'celular', semaforos: 'semaforo', senales: 'senal', senalamientos: 'senal', peatonal: 'peaton', peatones: 'peaton', frenos: 'freno', frenar: 'freno', multas: 'multa', emergencias: 'emergencia', accidentes: 'accidente', choques: 'accidente', choque: 'accidente' };
// Divide la consulta en términos útiles y aplica equivalencias de palabras.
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

// Puntúa las preguntas frecuentes según coincidencias entre la consulta y sus respuestas.
export function findFaqAnswer(question) {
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

// Prepara sugerencias, historial visual y eventos del formulario del asistente.
export function initChatbot() {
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

// Inserta un mensaje en el chat como texto, evitando interpretar la entrada como HTML.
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



// Valida la pregunta, busca la respuesta más relacionada y la muestra en la conversación.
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
