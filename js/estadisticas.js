/* Módulo de estadísticas: consulta /api/estadisticas (tabla road_stats en Supabase) y dibuja tabla y barras.
   Script clásico independiente: se carga después de app.js. Nada de datos estáticos. */
(function(){
  const box=document.querySelector('#statsContent'),status=document.querySelector('#statsStatus'),yearSel=document.querySelector('#statsYear');
  if(!box)return;
  let rows=[];
  const TIPO={falta_vial:'Faltas viales',incidente:'Incidentes'};
  const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
  // Pinta resumen por año (barras Bootstrap) y detalle por categoría (tabla), según el año elegido.
  function render(){
    box.replaceChildren();
    const year=yearSel.value;
    const byYear={};rows.forEach(r=>{(byYear[r.anio]??={falta_vial:0,incidente:0})[r.tipo]+=r.cantidad});
    const years=Object.keys(byYear).sort();
    const max=Math.max(1,...years.map(y=>byYear[y].falta_vial+byYear[y].incidente));
    const resumen=el('div','mb-4');resumen.append(el('h3','h5 mb-3','Volumen histórico por año'));
    years.forEach(y=>{const t=byYear[y],total=t.falta_vial+t.incidente;const line=el('div','mb-2');line.append(el('div','small fw-bold',`${y} · ${total} registros (${t.falta_vial} faltas, ${t.incidente} incidentes)`));const bar=el('div','progress');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',`Total ${y}`);const a=el('div','progress-bar bg-success');a.style.width=`${t.falta_vial/max*100}%`;const b=el('div','progress-bar bg-info');b.style.width=`${t.incidente/max*100}%`;bar.append(a,b);line.append(bar);resumen.append(line)});
    const leyenda=el('p','small text-muted mt-2','Verde: faltas viales · Azul: incidentes');resumen.append(leyenda);
    const detalle=rows.filter(r=>year==='todos'||String(r.anio)===year);
    const wrap=el('div','table-responsive');const table=el('table','table table-sm table-striped align-middle');
    const thead=el('thead');const hr=el('tr');['Año','Tipo','Categoría','Cantidad','Fuente'].forEach(h=>hr.append(el('th','',h)));thead.append(hr);
    const tbody=el('tbody');detalle.forEach(r=>{const tr=el('tr');[r.anio,TIPO[r.tipo]||r.tipo,r.categoria,r.cantidad,r.fuente||'—'].forEach(v=>tr.append(el('td','',String(v))));tbody.append(tr)});
    table.append(thead,tbody);wrap.append(table);
    box.append(resumen,el('h3','h5 mb-2','Detalle'),wrap);
  }
  // Carga los datos desde el servidor; muestra estados de carga, vacío y error.
  async function load(){
    status.textContent='Cargando estadísticas…';
    try{
      const r=await fetch('/api/estadisticas');if(!r.ok)throw new Error();rows=await r.json();
    }catch{status.textContent='No se pudieron cargar las estadísticas. Intenta más tarde.';return}
    if(!rows.length){status.textContent='Aún no hay estadísticas registradas en la base de datos.';yearSel.disabled=true;return}
    status.textContent='';
    [...new Set(rows.map(r=>r.anio))].sort().reverse().forEach(y=>yearSel.append(new Option(y,y)));
    yearSel.addEventListener('change',render);render();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();
})();
