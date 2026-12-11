import {CONFIG,SERVICES,DAYS} from '../data/site.js';
import {$,$$,store,toast} from './utils.js';

/* =========================================================
   BOOKING
   ========================================================= */
export const B={svc:[],barber:null,date:null,time:null,name:'',phone:'',note:'',step:0,code:null};
const MYKEY='shenli_bookings';
const toMin=t=>{const[a,b]=t.split(':').map(Number);return a*60+b}, toHM=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
export const totalDur=()=>B.svc.reduce((a,id)=>a+SERVICES.find(s=>s.id===id).dur,0);
const barberObj=()=>B.barber==='any'?{id:'any',name:'Primer disponible',tag:'Cualquiera'}:CONFIG.barbers.find(b=>b.id===B.barber);
const fmtDate=d=>d?new Date(d+'T12:00').toLocaleDateString('es-DO',{weekday:'long',day:'numeric',month:'long'}):'—';


$('#optSvc').addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o)return;const v=o.dataset.v;B.svc=B.svc.includes(v)?B.svc.filter(x=>x!==v):[...B.svc,v];B.time=null;render()});
$('#optBarber').addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o)return;B.barber=o.dataset.v;render()});

function buildDates(){
  const out=[];const now=new Date();
  for(let i=0;i<CONFIG.daysAhead;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);
    const iso=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    out.push({iso,d,open:!!CONFIG.hours[d.getDay()]});}
  $('#dates').innerHTML=out.map(o=>`<button class="date ${B.date===o.iso?'sel':''}" data-v="${o.iso}" ${o.open?'':'disabled'}><small>${o.d.toLocaleDateString('es-DO',{weekday:'short'})}</small><b>${o.d.getDate()}</b><small>${o.d.toLocaleDateString('es-DO',{month:'short'})}</small></button>`).join('');
}
$('#dates').addEventListener('click',e=>{const o=e.target.closest('.date');if(!o||o.disabled)return;B.date=o.dataset.v;B.time=null;render()});
function buildSlots(){
  const w=$('#slotWrap');if(!B.date){w.innerHTML='<p class="slot-label">← Elige un día</p>';return}
  const d=new Date(B.date+'T12:00'),h=CONFIG.hours[d.getDay()];if(!h){w.innerHTML='';return}
  const dur=Math.max(totalDur(),15),open=toMin(h[0]),close=toMin(h[1]);
  const now=new Date(),isToday=B.date===new Date(now.getTime()-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const nowMin=now.getHours()*60+now.getMinutes()+30;
  const mine=store.get(MYKEY,[]).filter(x=>x.date===B.date&&(x.barber===B.barber));
  const groups={Mañana:[],Tarde:[],Noche:[]};
  for(let m=open;m+dur<=close;m+=CONFIG.slotStep){
    let off=isToday&&m<nowMin;
    if(CONFIG.lunch){const l0=toMin(CONFIG.lunch[0]),l1=toMin(CONFIG.lunch[1]);if(m<l1&&m+dur>l0)off=true}
    if(mine.some(x=>m<toMin(x.time)+x.dur&&m+dur>toMin(x.time)))off=true;
    const g=m<720?'Mañana':m<1020?'Tarde':'Noche';groups[g].push({t:toHM(m),off});
  }
  w.innerHTML=Object.entries(groups).filter(([,a])=>a.length).map(([g,a])=>`<p class="slot-label">${g}</p><div class="slots">${a.map(s=>`<button class="slot ${B.time===s.t?'sel':''}" data-v="${s.t}" ${s.off?'disabled':''}>${s.t}</button>`).join('')}</div>`).join('')||'<p class="slot-label">No hay horarios disponibles para esa duración.</p>';
}
$('#slotWrap').addEventListener('click',e=>{const o=e.target.closest('.slot');if(!o||o.disabled)return;B.time=o.dataset.v;render()});
['fName','fPhone','fNote'].forEach(id=>$('#'+id).addEventListener('input',e=>{B[{fName:'name',fPhone:'phone',fNote:'note'}[id]]=e.target.value;renderSummary();updateNav()}));
$('#fOk').addEventListener('change',updateNav);

function validStep(s){
  if(s===0)return B.svc.length>0;
  if(s===1)return !!B.barber;
  if(s===2)return !!(B.date&&B.time);
  if(s===3)return B.name.trim().length>=2&&/^[+\d][\d\s().-]{6,}$/.test(B.phone.trim())&&$('#fOk').checked;
  return true;
}
function message(kind){
  const b=barberObj(),svc=B.svc.map(id=>SERVICES.find(s=>s.id===id).name).join(' + ');
  const end=toHM(toMin(B.time)+totalDur());
  if(kind==='cancel')return `*CANCELACIÓN* — ${CONFIG.shopName}\nCódigo: ${B.code}\n${B.name} no podrá ir el ${fmtDate(B.date)} a las ${B.time}. ¡Gracias!`;
  return `*NUEVA CITA — ${CONFIG.shopName.toUpperCase()}*\n\nCódigo: *${B.code}*\nServicio: ${svc}\nBarbero: ${b.name}\nDía: ${fmtDate(B.date)}\nHora: ${B.time} – ${end} (${totalDur()} min)\nCliente: ${B.name}\nTel: ${B.phone}${B.note?`\nNotas: ${B.note}`:''}\n\nResponde *OK* para confirmar o propón otra hora. ¡Gracias!`;
}
const waLink=(num,txt)=>`https://wa.me/${num}?text=${encodeURIComponent(txt)}`;
function renderConfirm(){
  const b=barberObj();const target=(b.whatsapp||'');const msg=message();
  const svc=B.svc.map(id=>SERVICES.find(s=>s.id===id).name).join(' + ');
  $('#confirmPane').innerHTML=`
   <div class="ticket">
     <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div><div class="mono" style="color:#555">Solicitud de cita</div><div class="code">${B.code}</div><div class="status"><i></i>Esperando confirmación</div></div><img src="/img/logo.jpg" alt="" style="width:64px;height:64px;border-radius:50%"></div>
     <div class="dash"></div>
     <div class="tr"><span>Servicio</span><span>${svc}</span></div>
     <div class="tr"><span>Barbero</span><span>${b.name}</span></div>
     <div class="tr"><span>Cuándo</span><span>${fmtDate(B.date)} · ${B.time}</span></div>
     <div class="tr"><span>Cliente</span><span>${B.name} · ${B.phone}</span></div>
   </div>
   <h3 style="margin-top:28px">Último paso: envía la solicitud</h3>
   <p class="sub">Se abre WhatsApp con el mensaje ya escrito: solo dale a enviar. ${b.id!=='any'&&b.whatsapp?`Llega directo a <b style="color:#fff">${b.name}</b>.`:'Llega al WhatsApp del studio, que te confirma la cita.'}</p>
   <div class="send-grid">
     ${target?`<a class="send wa" href="${waLink(target,msg)}" target="_blank" rel="noopener" data-sent="1">${waSvg()}<div><b>WhatsApp a ${b.tag}</b><small>+${target}</small></div></a>`:''}
     <a class="send wa" href="${waLink(CONFIG.shopWhatsApp,msg)}" target="_blank" rel="noopener" data-sent="1">${waSvg()}<div><b>WhatsApp del studio</b><small>${CONFIG.shopPhoneDisplay}</small></div></a>
     <a class="send" href="tel:${CONFIG.shopPhoneTel}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg><div><b>Llamar al studio</b><small>${CONFIG.shopPhoneDisplay}</small></div></a>
     <button class="send" id="copyMsg"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><div><b>Copiar mensaje</b><small>Para DM de Instagram o SMS</small></div></button>
   </div>
   <div class="flow"><div><b>1 · Envías</b>La solicitud sale por WhatsApp con todos los detalles.</div><div><b>2 · Te confirman</b>Te responden “OK” o te proponen otra hora.</div><div><b>3 · Te sientas</b>Llega 5 minutos antes. Lo demás lo hacemos nosotros.</div></div>
   <div class="mybook" id="myBook"></div>`;
  $('#copyMsg').onclick=async()=>{try{await navigator.clipboard.writeText(msg);toast('Mensaje copiado ✓')}catch(e){toast('No se puede copiar en este dispositivo')}};
  $$('[data-sent]',$('#confirmPane')).forEach(a=>a.addEventListener('click',saveBooking));
  renderMy();
}
function waSvg(){return `<svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.1z"/></svg>`}
function saveBooking(){
  const list=store.get(MYKEY,[]);if(list.some(x=>x.code===B.code))return;
  list.push({code:B.code,date:B.date,time:B.time,dur:totalDur(),barber:B.barber,svc:B.svc,name:B.name});store.set(MYKEY,list);renderMy();toast('Solicitud enviada — espera la confirmación ✓');
}
function renderMy(){
  const el=$('#myBook');if(!el)return;const list=store.get(MYKEY,[]).filter(x=>x.date>=new Date().toISOString().slice(0,10));
  if(!list.length){el.innerHTML='';return}
  const cancelMsg=x=>{const keep={...B};Object.assign(B,{code:x.code,date:x.date,time:x.time,name:x.name});const t=message('cancel');Object.assign(B,keep);return t};
  el.innerHTML=`<p class="slot-label">Mis citas en este dispositivo</p>`+list.map(x=>`<div class="item"><span><b>${x.code}</b> · ${fmtDate(x.date)} · ${x.time}</span><a class="mono" style="border:1px solid var(--line);border-radius:99px;padding:6px 10px" href="${waLink(CONFIG.shopWhatsApp,cancelMsg(x))}" target="_blank" rel="noopener" data-cancel="${x.code}">Cancelar</a></div>`).join('');
  $$('[data-cancel]',el).forEach(btn=>btn.addEventListener('click',()=>{const code=btn.dataset.cancel;
    store.set(MYKEY,store.get(MYKEY,[]).filter(y=>y.code!==code));setTimeout(renderMy,300);toast('Cancelación enviada por WhatsApp')}));
}
function renderSummary(){
  const b=B.barber?barberObj():null;const svc=B.svc.map(id=>SERVICES.find(s=>s.id===id).name).join(' + ')||'—';
  $('#summary').innerHTML=`<h4>Resumen <img src="/img/logo.jpg" alt="" style="width:36px;height:36px;border-radius:50%"></h4>
   <div class="r"><span>Servicio</span><span>${svc}</span></div>
   <div class="r"><span>Duración</span><span>${totalDur()?totalDur()+' min':'—'}</span></div>
   <div class="r"><span>Barbero</span><span>${b?b.name:'—'}</span></div>
   <div class="r"><span>Día</span><span style="text-transform:capitalize">${fmtDate(B.date)}</span></div>
   <div class="r"><span>Hora</span><span>${B.time?B.time+' – '+toHM(toMin(B.time)+totalDur()):'—'}</span></div>
   <div class="r"><span>Cliente</span><span>${B.name||'—'}</span></div>
   <p class="note">El precio te lo confirma el barbero según el servicio. Si no puedes venir, avisa con tiempo.</p>`;
}
function updateNav(){
  $('#prevB').disabled=B.step===0;
  const n=$('#nextB');n.style.display=B.step===4?'none':'';n.disabled=!validStep(B.step);
  n.textContent=B.step===3?'Confirmar solicitud ✓':'Siguiente →';
  $$('#steps button').forEach((b,i)=>{b.classList.toggle('on',i===B.step);b.classList.toggle('ok',i<B.step||(i!==B.step&&validStep(i)&&i<4))});
}
function go(s){
  if(s>B.step){for(let i=0;i<s;i++)if(!validStep(i)){s=i;break}}
  if(s===4&&!B.code)B.code='SB-'+Math.random().toString(36).slice(2,6).toUpperCase();
  B.step=s;$$('.pane').forEach(p=>p.classList.toggle('on',+p.dataset.p===s));
  if(s===4)renderConfirm();render();
  const top=$('#reserva .book').getBoundingClientRect().top;if(top<0||top>innerHeight*.6)window.scrollTo({top:scrollY+top-90,behavior:'smooth'});
}
function render(){
  $$('#optSvc .opt').forEach(o=>o.classList.toggle('sel',B.svc.includes(o.dataset.v)));
  $$('#optBarber .opt').forEach(o=>o.classList.toggle('sel',B.barber===o.dataset.v));
  buildDates();buildSlots();renderSummary();updateNav();
  const open=Object.entries(CONFIG.hours).filter(([,v])=>v).map(([d])=>DAYS[d].slice(0,3));
  $('#hoursNote').textContent=`Próximos ${CONFIG.daysAhead} días · abierto ${open.join(', ')}`;
}
$('#nextB').onclick=()=>go(B.step+1);$('#prevB').onclick=()=>go(B.step-1);
$('#steps').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.s)});
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-svc]');if(s){B.svc=[s.dataset.svc];B.code=null;go(1);document.getElementById('reserva').scrollIntoView({behavior:'smooth'})}
  const w=e.target.closest('[data-bookwith]');if(w){B.barber=w.dataset.bookwith;B.code=null;go(B.svc.length?2:0);document.getElementById('reserva').scrollIntoView({behavior:'smooth'})}
});
render();
