(function(){
const WA='525666331632';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const $=id=>document.getElementById(id);
const API='https://ijzedxdiibzqxdhuwfde.supabase.co/rest/v1/rpc/',KEY='sb_publishable_QwBusElfsBx1-laAa0iUqg_2mMCw1x9';
let P=[];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'$'+n.toLocaleString('es-MX');
const zonaTxt=x=>[...new Set([x.colonia,x.municipio,x.estado==='Ciudad de México'?'CDMX':x.estado].filter(Boolean))].join(', ');
const zona=x=>esc(zonaTxt(x));
const nf=x=>(x.fotos||[]).length;
const foto=(x,i)=>esc((x.fotos[i-1]||{}).src||'');
const portada=x=>{const f=(x.fotos||[])[0]||{};return esc(f.thumb||f.src||'assets/logo.png')};
const num=n=>String(n).replace('.5',' ½');
const precioTxt=x=>x.precio==null?'<span class="price q">Precio a consultar</span>':`<div class="price">${fmt(x.precio)} <small>${x.op==='Renta'?'/ mes':'MXN'}</small></div>`;

const I={pin:'<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
bed:'<svg viewBox="0 0 24 24"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 14h18M6 10V6h12v4"/></svg>',
bath:'<svg viewBox="0 0 24 24"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0"/></svg>',
m2:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h6V3"/></svg>',
car:'<svg viewBox="0 0 24 24"><path d="M5 17h14M5 17v2M19 17v2M3 13l2-6h14l2 6v4H3z"/><circle cx="7.5" cy="14.5" r="1"/><circle cx="16.5" cy="14.5" r="1"/></svg>',
cam:'<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
arr:'<svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>'};

/* ---------- filtros ---------- */
const F={op:'',tipo:'',estado:'',mun:'',precio:'',orden:''};
const uniq=a=>[...new Set(a.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
const RANGOS={
  Venta:[['','Cualquier precio'],['0-4000000','Hasta $4 millones'],['4000000-7000000','$4 a $7 millones'],['7000000-','Más de $7 millones']],
  Renta:[['','Cualquier precio'],['0-20000','Hasta $20,000'],['20000-50000','$20,000 a $50,000'],['50000-','Más de $50,000']],
  '':[['','Cualquier precio']]
};
function opts(sel,list,first,val){sel.innerHTML=`<option value="">${first}</option>`+list.map(v=>`<option${v===val?' selected':''}>${esc(v)}</option>`).join('');}
function fillSelects(){
  opts($('f-tipo'),uniq(P.map(x=>x.tipo)),'Todos',F.tipo);
  opts($('f-estado'),uniq(P.map(x=>x.estado)),'Todos',F.estado);
  const muns=uniq(P.filter(x=>!F.estado||x.estado===F.estado).map(x=>x.municipio));
  if(F.mun&&!muns.includes(F.mun))F.mun='';
  opts($('f-mun'),muns,'Todos',F.mun);
  $('f-mun').disabled=!muns.length;
  const r=RANGOS[F.op];if(!r.some(x=>x[0]===F.precio))F.precio='';
  $('f-precio').innerHTML=r.map(([v,t])=>`<option value="${v}"${v===F.precio?' selected':''}>${t}</option>`).join('');
  $('f-precio').disabled=!F.op;
  $('f-precio').parentElement.title=F.op?'':'Elige Venta o Renta para filtrar por precio';
  document.querySelectorAll('#f-op button').forEach(b=>b.classList.toggle('on',b.dataset.v===F.op));
  // buscador del inicio
  opts($('s-zona'),uniq(P.map(x=>x.estado)),'Todas las zonas',F.estado);
  opts($('s-tipo'),uniq(P.map(x=>x.tipo)),'Todos los tipos',F.tipo);
  $('s-op').value=F.op;
}
function filtrar(){
  let r=P.filter(x=>(!F.op||x.op===F.op)&&(!F.tipo||x.tipo===F.tipo)&&(!F.estado||x.estado===F.estado)&&(!F.mun||x.municipio===F.mun));
  if(F.precio){const[a,b]=F.precio.split('-').map(Number);r=r.filter(x=>x.precio!=null&&x.precio>=a&&(!b||x.precio<=b));}
  if(F.orden)r=r.slice().sort((a,b)=>{const pa=a.precio??Infinity,pb=b.precio??Infinity;return F.orden==='asc'?pa-pb:(b.precio??-1)-(a.precio??-1)});
  return r;
}
function card(x){
  const ft=[x.rec?`<span>${I.bed}${x.rec} rec.</span>`:'',x.banos?`<span>${I.bath}${num(x.banos)} ${x.banos===1?'baño':'baños'}</span>`:'',x.m2?`<span>${I.m2}${x.m2} m²</span>`:'',x.est?`<span>${I.car}${x.est}</span>`:''].join('');
  return `<article class="card" data-id="${esc(x.id)}" tabindex="0" aria-label="Ver ${esc(x.titulo)}">
  <div class="ci"><img src="${portada(x)}" alt="${esc(x.titulo)}" loading="lazy"><span class="t ${x.op==='Renta'?'r':''}">En ${x.op.toLowerCase()}</span><span class="tp">${esc(x.tipo)}</span><span class="np">${I.cam}${nf(x)}</span></div>
  <div class="cb">
    <h3>${esc(x.titulo)}</h3>
    <div class="zona">${I.pin}${zona(x)}</div>
    <div class="ft">${ft}</div>
    <div class="cf">${precioTxt(x)}<span class="arrow" aria-hidden="true">${I.arr}</span></div>
  </div></article>`;
}
function render(){
  fillSelects();
  const r=filtrar();
  $('grid').innerHTML=r.map(card).join('');
  $('empty').hidden=r.length>0;
  $('f-count').textContent=`${r.length} ${r.length===1?'propiedad':'propiedades'}`;
  $('f-clear').hidden=!Object.values(F).some(Boolean);
  const busca=[F.op&&(F.op==='Venta'?'comprar':'rentar'),F.tipo&&F.tipo.toLowerCase(),F.mun||F.estado].filter(Boolean).join(', ');
  $('empty-wa').href=wa(`Hola, estoy buscando ${busca||'una propiedad'}. ¿Tienen opciones?`);
}
document.querySelectorAll('#f-op button').forEach(b=>b.onclick=()=>{F.op=b.dataset.v;render()});
$('f-tipo').onchange=e=>{F.tipo=e.target.value;render()};
$('f-estado').onchange=e=>{F.estado=e.target.value;F.mun='';render()};
$('f-mun').onchange=e=>{F.mun=e.target.value;render()};
$('f-precio').onchange=e=>{F.precio=e.target.value;render()};
$('f-orden').onchange=e=>{F.orden=e.target.value;render()};
$('f-clear').onclick=()=>{Object.keys(F).forEach(k=>F[k]='');$('f-orden').value='';render()};
$('search').addEventListener('submit',e=>{
  e.preventDefault();F.op=$('s-op').value;F.tipo=$('s-tipo').value;F.estado=$('s-zona').value;F.mun='';render();
  $('propiedades').scrollIntoView({behavior:'smooth'});
});

/* ---------- detalle ---------- */
let cur=null,idx=1;
function showFoto(i){
  const n=nf(cur);if(!n){$('g-img').src='assets/logo.png';$('g-count').textContent='';return}
  idx=(i-1+n)%n+1;
  $('g-img').src=(cur.fotos[idx-1]||{}).src||'';$('g-img').alt=`${cur.titulo} · foto ${idx}`;
  $('g-count').textContent=`${idx} / ${n}`;
  document.querySelectorAll('#g-thumbs button').forEach((b,k)=>{b.classList.toggle('on',k+1===idx);if(k+1===idx)b.scrollIntoView({block:'nearest',inline:'center'})});
}
function abrir(id,push=true){
  const x=P.find(p=>p.id===id);if(!x)return;cur=x;
  $('g-thumbs').innerHTML=Array.from({length:nf(x)},(_,k)=>`<button data-i="${k+1}" aria-label="Foto ${k+1}"><img src="${foto(x,k+1)}" loading="lazy" alt=""></button>`).join('');
  $('g-thumbs').querySelectorAll('button').forEach(b=>b.onclick=()=>showFoto(+b.dataset.i));
  const sp=[x.rec&&[x.rec,'Recámaras'],x.banos&&[num(x.banos),'Baños'],x.est&&[x.est,'Estacionamientos'],x.m2&&[x.m2+' m²','Construcción'],x.terreno&&[x.terreno+' m²','Terreno'],x.piso&&[esc(x.piso),'Piso'],x.mantenimiento&&[fmt(x.mantenimiento),'Mantenimiento']].filter(Boolean);
  const url=location.href.split('#')[0]+'#p/'+x.id;
  const msg=`Hola, me interesa la propiedad "${x.titulo}" (${zonaTxt(x)}). ¿Me puede dar más información?\n${url}`;
  $('m-body').innerHTML=`
    <div class="tags"><span class="op ${x.op==='Renta'?'r':''}">En ${x.op.toLowerCase()}</span><span>${esc(x.tipo)}</span></div>
    <h3 id="m-title">${esc(x.titulo)}</h3>
    <div class="zona">${I.pin}${zona(x)}${x.referencia?' · '+esc(x.referencia):''}</div>
    <div class="mp">${x.precio==null?'Precio a consultar':fmt(x.precio)+` <small>${x.op==='Renta'?'MXN / mes':'MXN'}</small>`}</div>
    <div class="specs">${sp.map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
    ${x.descripcion?`<p>${esc(x.descripcion).replace(/\n/g,'<br>')}</p>`:''}
    ${x.amenidades&&x.amenidades.length?`<div class="amen">${x.amenidades.map(a=>`<span>${esc(a)}</span>`).join('')}</div>`:''}
    <div class="mact">
      <a class="pill p-wa" href="${wa(msg)}" target="_blank" rel="noopener">Me interesa</a>
      <a class="pill p-line" href="${wa(`Hola, me gustaría agendar una visita a la propiedad "${x.titulo}" (${zonaTxt(x)}).\n${url}`)}" target="_blank" rel="noopener">Agendar visita</a>
      <button class="pill p-line" type="button" id="m-share">Compartir</button>
    </div>`;
  $('m-share').onclick=async()=>{
    try{if(navigator.share){await navigator.share({title:x.titulo,url});return}}catch(e){return}
    try{await navigator.clipboard.writeText(url);$('m-share').textContent='¡Enlace copiado!'}catch(e){prompt('Copia el enlace:',url)}
  };
  $('modal').hidden=false;document.body.classList.add('lock');showFoto(1);
  if(push&&location.hash!=='#p/'+x.id)history.pushState({p:x.id},'','#p/'+x.id);
  $('modal').querySelector('.mclose').focus({preventScroll:true});
}
function cerrar(back=true){
  if($('modal').hidden)return;
  $('modal').hidden=true;document.body.classList.remove('lock');cur=null;
  if(back&&location.hash.startsWith('#p/'))history.pushState({},'',location.pathname+location.search+'#propiedades');
}
$('grid').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)abrir(c.dataset.id)});
$('grid').addEventListener('keydown',e=>{if(e.key==='Enter'){const c=e.target.closest('.card');if(c)abrir(c.dataset.id)}});
$('modal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))cerrar()});
$('g-prev').onclick=()=>showFoto(idx-1);$('g-next').onclick=()=>showFoto(idx+1);
addEventListener('keydown',e=>{if(!cur)return;if(e.key==='Escape')cerrar();if(e.key==='ArrowLeft')showFoto(idx-1);if(e.key==='ArrowRight')showFoto(idx+1)});
let tx=null;const gm=document.querySelector('.gmain');
gm.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
gm.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)showFoto(idx+(d<0?1:-1));tx=null});
function fromHash(){const m=location.hash.match(/^#p\/(.+)$/);if(m)abrir(decodeURIComponent(m[1]),false);else cerrar(false)}
addEventListener('popstate',fromHash);

$('grid').innerHTML='<p class="loading">Cargando propiedades…</p>';$('f-count').textContent='';$('f-clear').hidden=true;
fetch(API+'public_catalog',{headers:{apikey:KEY}}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
  P=Array.isArray(d.props)?d.props:[];
  if(d.zonas&&$('zonas'))$('zonas').textContent=d.zonas;
  render();fromHash();
}).catch(()=>{
  $('grid').innerHTML='';$('empty').hidden=false;
  $('empty').querySelector('b').textContent='No pudimos cargar las propiedades.';
  $('empty').querySelector('p').textContent='Intenta de nuevo en unos minutos o escríbenos y te compartimos el catálogo.';
  $('empty-wa').href=wa('Hola, me gustaría ver las propiedades que tienen disponibles.');
});

/* ---------- general ---------- */
const h=$('hdr'),mn=$('mnav');
const upd=()=>h.classList.toggle('sh',scrollY>10||mn.classList.contains('open'));addEventListener('scroll',upd,{passive:true});upd();
$('burger').onclick=()=>{mn.classList.toggle('open');upd()};
mn.querySelectorAll('a').forEach(a=>a.onclick=()=>{mn.classList.remove('open');upd()});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
$('yr').textContent=new Date().getFullYear();
})();
