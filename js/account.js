/* Mi cuenta (usuario): ver, actualizar y eliminar la propia cuenta. Usa /api/mi-cuenta (Flask + Supabase). */
(function(){
  const $=id=>document.getElementById(id),modal=$('accountModal');if(!modal)return;
  const show=(id,msg,ok)=>{const e=$(id);e.textContent=msg;e.className='small fw-bold mt-2 '+(ok?'text-success':'text-danger')};
  async function api(method,body){const r=await fetch('/api/mi-cuenta',{method,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const j=await r.json().catch(()=>({}));if(r.status===401){location.href='/login';throw new Error('Sesión expirada')}if(!r.ok)throw new Error(j.error||'Ocurrió un error.');return j}
  // Leer: carga los datos actuales cada vez que se abre el modal.
  modal.addEventListener('show.bs.modal',async()=>{['accMsg','accDelMsg'].forEach(i=>$(i).textContent='');['accPassActual','accPassNueva','accDelPass'].forEach(i=>$(i).value='');
    try{const u=await api('GET');$('accNombre').value=u.nombre;$('accCorreo').value=u.correo;$('accFecha').textContent=new Date(u.fecha_registro).toLocaleDateString('es-MX');$('accDelBox').hidden=u.rol==='admin'}catch(e){show('accMsg',e.message)}});
  // Actualizar nombre y/o contraseña.
  $('accSave').addEventListener('click',async()=>{try{await api('PUT',{nombre:$('accNombre').value,password_actual:$('accPassActual').value,password_nueva:$('accPassNueva').value});show('accMsg','Cuenta actualizada.',true);['accPassActual','accPassNueva'].forEach(i=>$(i).value='')}catch(e){show('accMsg',e.message)}});
  // Eliminar la cuenta (pide contraseña y confirmación).
  $('accDelete').addEventListener('click',async()=>{if(!confirm('¿Eliminar tu cuenta y todos tus registros? Esta acción no se puede deshacer.'))return;try{await api('DELETE',{password:$('accDelPass').value});location.href='/login'}catch(e){show('accDelMsg',e.message)}});
})();
