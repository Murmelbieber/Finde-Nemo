{
// Reihenfolge: Familien wie in data.js, innerhalb jeder Familie zuerst die Arten von der Hotel-Tafel
const GO=[...new Set(self.FISCHE.map(f=>f.g))];
const D=self.FISCHE.map((f,i)=>({f,i})).sort((x,y)=>GO.indexOf(x.f.g)-GO.indexOf(y.f.g)||(!!y.f.tafel-!!x.f.tafel)||x.i-y.i).map(x=>x.f);
const KEY='makadi-fish-seen-v1';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fmt=s=>{const [y,m,d]=String(s).split('-');return d?d+'.'+m+'.'+y:''};
let seen={};
try{seen=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let view='all', grp='Alle';
$('total').textContent=$('total2').textContent=D.length;
const groups=[...new Set(D.map(f=>f.g))];
const gEl=$('groups');
gEl.innerHTML=groups.map((g,i)=>`<button id="g-${i}" aria-pressed="false" data-g="${esc(g)}">${esc(g)}</button>`).join('');
const check='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const credit=p=>`Foto: <a href="${esc(p.u)}" target="_blank" rel="noopener">${esc(p.a)}</a>, ${esc(p.c)}`;
$('grid').innerHTML=D.map((f,fi)=>{
 const pics=f.pics.map(p=>`<figure>${p.l?`<figcaption>${esc(p.l)}</figcaption>`:''}<img src="${esc(p.f)}" alt="${esc(f.de+(p.l?' – '+p.l:''))}" ${fi>3?'loading="lazy"':''} decoding="async"></figure>`).join('');
 const vars=f.pics.length>1?`<div class="vars">${f.pics.map((p,i)=>`<button data-i="${i}" aria-pressed="${i===0}">${esc(p.l)}</button>`).join('')}</div>`:'';
 const pr=f.p;
 return `<article class="card" id="fish-${esc(f.id)}" data-id="${esc(f.id)}">
 <div class="gal">${pics}</div>${vars}
 <div class="cred">${f.pics[0]?credit(f.pics[0]):''}</div>
 <div class="body">
  <div class="fam">${esc(f.g)}${f.tafel?'<span class="tafel" title="Steht auf der Fischtafel am Cleopatra-Strand">Auf der Tafel</span>':''}</div>
  <h3>${esc(f.de)}</h3><div class="sci">${esc(f.sci)}</div>
  <p class="note">${esc(f.note)}</p>
  <details><summary>Steckbrief</summary>
   <dl><dt>Größe</dt><dd>${esc(pr.size)}</dd><dt>Lebensraum</dt><dd>${esc(pr.hab)}</dd><dt>Nahrung</dt><dd>${esc(pr.food)}</dd><dt>Verhalten</dt><dd>${esc(pr.beh)}</dd></dl>
   ${pr.warn?`<div class="warn"><b>Achtung:</b> ${esc(pr.warn)}</div>`:''}
  </details>
  <button class="tick" id="tick-${esc(f.id)}" aria-pressed="false"><span>Gesehen<br><small></small></span><span class="box">${check}</span></button>
 </div></article>`}).join('');

function paint(){
 let n=0;
 for(const f of D){
  const el=$('fish-'+f.id), on=!!seen[f.id];
  if(on)n++;
  el.classList.toggle('on',on);
  const t=el.querySelector('.tick');t.setAttribute('aria-pressed',on);
  t.querySelector('small').textContent=on?('am '+fmt(seen[f.id])):'';
 }
 $('cnt').textContent=n;
 $('barfill').style.width=(n/D.length*100)+'%';
 filter();
}
function filter(){
 const q=$('q').value.trim().toLowerCase();let vis=0;
 for(const f of D){
  const on=!!seen[f.id];
  const ok=(grp==='Alle'||f.g===grp)&&(view==='all'||(view==='seen')===on)&&(!q||(f.de+' '+f.sci+' '+f.g+' '+f.note).toLowerCase().includes(q));
  $('fish-'+f.id).hidden=!ok;if(ok)vis++;
 }
 $('empty').style.display=vis?'none':'block';
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(seen))}catch(e){}}
function toggle(id){
 if(seen[id])delete seen[id];else seen[id]=today();
 save();paint();
}
$('grid').addEventListener('click',e=>{
 const t=e.target.closest('.tick');
 if(t){toggle(t.closest('.card').dataset.id);return}
 const v=e.target.closest('.vars button');
 if(v){const g=v.closest('.card').querySelector('.gal');g.scrollTo({left:g.clientWidth*(+v.dataset.i),behavior:'smooth'});}
});
document.querySelectorAll('.gal').forEach(g=>g.addEventListener('scroll',()=>{
 const card=g.closest('.card'),f=D.find(x=>x.id===card.dataset.id),i=Math.round(g.scrollLeft/Math.max(1,g.clientWidth));
 card.querySelectorAll('.vars button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 if(f.pics[i])card.querySelector('.cred').innerHTML=credit(f.pics[i]);
},{passive:true}));
$('q').addEventListener('input',filter);
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.f;document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()}));
// Familie wählen; nochmal tippen wählt sie wieder ab (zurück zu „Alle“)
function setGroup(g){grp=g;$('g-all').setAttribute('aria-pressed',g==='Alle');gEl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g===g));filter()}
gEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setGroup(grp===b.dataset.g?'Alle':b.dataset.g)});
$('g-all').addEventListener('click',()=>{setGroup('Alle');gEl.scrollTo({left:0,behavior:'smooth'})});
// Andere Tabs/Fenster derselben App synchron halten
addEventListener('storage',e=>{if(e.key===KEY){try{seen=JSON.parse(e.newValue)||{}}catch(_){seen={}}paint()}});
paint();

// --- App-Installation & Offline ---
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('install').hidden=false});
$('install').addEventListener('click',async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;$('install').hidden=true});
addEventListener('appinstalled',()=>{$('install').hidden=true});
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(ios&&!standalone)$('ioshint').hidden=false;
const off=$('offline');
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  off.hidden=false;off.textContent='✓ Offline bereit, alle Fotos gespeichert';
 }).catch(()=>{});
}
// Browser bitten, die gespeicherten Daten nicht automatisch zu löschen
navigator.storage?.persist?.().catch(()=>{});
}
