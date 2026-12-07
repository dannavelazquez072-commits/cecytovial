/* «Tus multas»: el usuario solo VE sus multas y puede marcarlas como pagadas o dejarlas para después.
   Los datos vienen de /api/mis-multas (tabla "fines" en Supabase). Las crea y edita únicamente el administrador. */
(function () {
  const box = document.querySelector('#myFinesBox'), status = document.querySelector('#myFinesStatus');
  if (!box) return;
  const TIPO = { leve: 'Leve', media: 'Media', grave: 'Grave', administrativa: 'Administrativa', sancion_economica: 'Sanción económica' };
  const money = n => Number(n || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
  const day = s => { const [y, m, d] = String(s).slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt !== undefined) n.textContent = txt; return n; };
  let fines = [], later = new Set(), flash = '';   // «later»: multas que el usuario dejó para ver más tarde (solo esta visita)

  async function load() {
    status.textContent = 'Cargando tus multas…';
    try {
      const r = await fetch('/api/mis-multas');
      if (r.status === 401) { location.href = '/login'; return; }
      if (!r.ok) throw new Error();
      fines = await r.json();
    } catch { status.textContent = 'No se pudieron cargar tus multas. Intenta más tarde.'; return; }
    status.textContent = ''; render();
  }

  // Tarjeta de solo lectura con toda la información que capturó el administrador.
  function card(f) {
    const c = el('article', 'mf-card' + (f.estatus === 'pagada' ? ' is-paid' : ''));
    const top = el('div', 'd-flex justify-content-between align-items-start gap-2 flex-wrap');
    top.append(el('span', 'mf-badge mf-' + f.tipo, TIPO[f.tipo] || f.tipo), el('span', 'mf-badge ' + (f.estatus === 'pagada' ? 'mf-paid' : 'mf-pend'), f.estatus === 'pagada' ? 'Pagada' : 'Pendiente'));
    const dl = el('dl');
    [['Fecha', day(f.fecha)], ['Matrícula', f.matricula], ['Infracción', f.infraccion], ['Monto', money(f.monto)], ['Corralón', f.corralon ? 'Sí, incluye sanción de corralón' : 'No'],
     ...(f.estatus === 'pagada' && f.fecha_pago ? [['Pagada el', day(f.fecha_pago)]] : [])].forEach(([k, v]) => { dl.append(el('dt', '', k), el('dd', '', v)); });
    c.append(top, dl);
    if (f.estatus === 'pendiente') {
      const a = el('div', 'mf-actions');
      const pay = el('button', 'btn btn-sm btn-primary-custom', 'Marcar como pagada'); pay.type = 'button';
      pay.addEventListener('click', () => pagar(f, pay));
      const lt = el('button', 'btn btn-sm btn-outline-custom', 'Ver más tarde'); lt.type = 'button';
      lt.addEventListener('click', () => { later.add(f.id); flash = ''; render(); });
      a.append(pay, lt); c.append(a);
    }
    return c;
  }

  async function pagar(f, btn) {
    if (!confirm(`¿Confirmas que ya pagaste la multa de la matrícula ${f.matricula} por ${money(f.monto)}?`)) return;
    btn.disabled = true;
    try {
      const r = await fetch(`/api/mis-multas/${f.id}/pagar`, { method: 'POST' });
      if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.error || 'No se pudo actualizar.'); }
      flash = 'Listo: tu multa quedó marcada como pagada y la administración ya puede verlo.';
      await load();
    } catch (e) { btn.disabled = false; alert(e.message); }
  }

  function render() {
    box.replaceChildren();
    if (flash) box.append(el('div', 'mf-flash', flash));
    if (!fines.length) {   // Sin multas: mensaje de felicitación
      const g = el('div', 'mf-good'), img = el('img'); img.src = 'assets/img/brand/cecito.webp'; img.alt = 'Cecito, la mascota de CECYTEM';
      const t = el('div'); t.append(el('h4', '', '¡Felicidades! Eres un ciudadano responsable'), el('p', '', 'No tienes multas registradas. Sigue respetando las señales y los límites de velocidad: así cuidas tu vida y la de los demás.'));
      g.append(img, t); box.append(g); return;
    }
    const pend = fines.filter(f => f.estatus === 'pendiente'), paid = fines.filter(f => f.estatus === 'pagada');
    const visible = pend.filter(f => !later.has(f.id));
    const title = el('h4', 'mf-block-title');
    if (pend.length) {
      title.append('Tus multas pendientes', el('span', 'mf-total', `${pend.length} · ${money(pend.reduce((s, f) => s + Number(f.monto || 0), 0))}`));
      box.append(title);
      if (visible.length) { const grid = el('div', 'mf-grid'); visible.forEach(f => grid.append(card(f))); box.append(grid); }
      if (later.size) {
        const n = el('p', 'mf-hint', `Dejaste ${later.size} multa(s) para ver más tarde. Seguirán pendientes hasta que las pagues. `);
        const b = el('button', 'btn btn-sm btn-outline-custom', 'Mostrarlas ahora'); b.type = 'button';
        b.addEventListener('click', () => { later.clear(); render(); }); n.append(b); box.append(n);
      }
      box.append(el('p', 'mf-hint', 'Importante: «Marcar como pagada» solo avisa a la administración que ya realizaste el pago por los medios oficiales. Este sitio no cobra ni procesa pagos.'));
    } else {
      const g = el('div', 'mf-good'), img = el('img'); img.src = 'assets/img/brand/cecito.webp'; img.alt = 'Cecito, la mascota de CECYTEM';
      const t = el('div'); t.append(el('h4', '', '¡Muy bien! No tienes multas pendientes'), el('p', '', 'Todas tus multas están pagadas. Gracias por ser un ciudadano responsable.'));
      g.append(img, t); box.append(g);
    }
    if (paid.length) {
      box.append(el('h4', 'mf-block-title', 'Multas pagadas (historial)'));
      const grid = el('div', 'mf-grid'); paid.forEach(f => grid.append(card(f))); box.append(grid);
    }
  }
  load();
})();
