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
// --- Sprache ---
const LKEY='fischbingo-lang', LANGS=['de','en','ar','ru'];
const PL={en:{Erwachsen:'Adult',Jungtier:'Juvenile',Weibchen:'Female','Männchen':'Male',Normal:'Normal','Gelbe Form':'Yellow form'},
 ar:{Erwachsen:'بالغ',Jungtier:'صغير',Weibchen:'أنثى','Männchen':'ذكر',Normal:'عادي','Gelbe Form':'الشكل الأصفر'},
 ru:{Erwachsen:'Взрослый',Jungtier:'Молодь',Weibchen:'Самка','Männchen':'Самец',Normal:'Обычная','Gelbe Form':'Жёлтая форма'}};
let lang=localStorage.getItem(LKEY); if(!LANGS.includes(lang))lang='de';
const U=k=>(self.UI[lang]&&self.UI[lang][k])||self.UI.de[k];
const LB=l=>(PL[lang]&&PL[lang][l])||l;
const GN=g=>(self.UI[lang].groups||{})[g]||g;
// Übersetzte Felder einer Art: [Name, Kurztext, Größe, Lebensraum, Nahrung, Verhalten, Warnung]
const TR=f=>{const t=lang!=='de'&&self.FT&&self.FT[lang]&&self.FT[lang][f.id];const p=f.p;
 return t?{n:t[0],note:t[1],size:t[2],hab:t[3],food:t[4],beh:t[5],warn:t[6]}:{n:f.de,note:f.note,size:p.size,hab:p.hab,food:p.food,beh:p.beh,warn:p.warn}};
const groups=[...new Set(D.map(f=>f.g))];
const gEl=$('groups');
const check='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const credit=p=>`${esc(U('photo'))}: <a href="${esc(p.u)}" target="_blank" rel="noopener">${esc(p.a)}</a>, ${esc(p.c)}`;
function render(){
 const html=document.documentElement;html.lang=lang;html.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=U(el.dataset.t));
 document.querySelectorAll('[data-th]').forEach(el=>el.innerHTML=U(el.dataset.th));
 $('intro').textContent=U('intro').replace('{n}',D.length);
 $('of').textContent=U('of').replace('{n}',D.length);
 $('q').placeholder=U('search');$('q').setAttribute('aria-label',U('search_l'));
 document.querySelectorAll('#langbar button[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
 document.querySelectorAll('[data-ta]').forEach(el=>{el.title=U(el.dataset.ta);el.setAttribute('aria-label',U(el.dataset.ta))});
 if(!$('offline').hidden)$('offline').textContent=U('offline');
 gEl.innerHTML=groups.map((g,i)=>`<button id="g-${i}" aria-pressed="${g===grp}" data-g="${esc(g)}">${esc(GN(g))}</button>`).join('');
 $('grid').innerHTML=D.map((f,fi)=>{
 const t=TR(f);
 const pics=f.pics.map(p=>`<figure>${p.l?`<figcaption>${esc(LB(p.l))}</figcaption>`:''}<img src="${esc(p.f)}" alt="${esc(t.n)}" ${fi>3?'loading="lazy"':''} decoding="async"></figure>`).join('');
 const vars=f.pics.length>1?`<div class="vars">${f.pics.map((p,i)=>`<button data-i="${i}" aria-pressed="${i===0}">${esc(LB(p.l))}</button>`).join('')}</div>`:'';
 return `<article class="card" id="fish-${esc(f.id)}" data-id="${esc(f.id)}">
 <div class="gal">${pics}</div>${vars}
 <div class="cred">${f.pics[0]?credit(f.pics[0]):''}</div>
 <div class="body">
  <div class="fam">${esc(GN(f.g))}${f.tafel?`<span class="tafel" title="${esc(U('tafelT'))}">${esc(U('tafel'))}</span>`:''}</div>
  <h3>${esc(t.n)}</h3><div class="sci">${esc(f.sci)}</div>
  <p class="note">${esc(t.note)}</p>
  <details><summary>${esc(U('profile'))}</summary>
   <dl><dt>${esc(U('size'))}</dt><dd>${esc(t.size)}</dd><dt>${esc(U('hab'))}</dt><dd>${esc(t.hab)}</dd><dt>${esc(U('food'))}</dt><dd>${esc(t.food)}</dd><dt>${esc(U('beh'))}</dt><dd>${esc(t.beh)}</dd></dl>
   ${t.warn?`<div class="warn"><b>${esc(U('warn'))}</b> ${esc(t.warn)}</div>`:''}
  </details>
  <button class="tick" id="tick-${esc(f.id)}" aria-pressed="false"><span>${esc(U('seen'))}<br><small></small></span><span class="box">${check}</span></button>
 </div></article>`}).join('');
 bindGal();paint();
}
function bindGal(){
 document.querySelectorAll('.gal').forEach(g=>g.addEventListener('scroll',()=>{
  const card=g.closest('.card'),f=D.find(x=>x.id===card.dataset.id),i=Math.round(g.scrollLeft/Math.max(1,g.clientWidth));
  card.querySelectorAll('.vars button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  if(f.pics[i])card.querySelector('.cred').innerHTML=credit(f.pics[i]);
 },{passive:true}));
}
$('langbar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.lang||b.dataset.lang===lang)return;lang=b.dataset.lang;try{localStorage.setItem(LKEY,lang)}catch(_){}render()});

function paint(){
 let n=0;
 for(const f of D){
  const el=$('fish-'+f.id), on=!!seen[f.id];
  if(on)n++;
  el.classList.toggle('on',on);
  const t=el.querySelector('.tick');t.setAttribute('aria-pressed',on);
  t.querySelector('small').textContent=on?U('on').replace('{d}',fmt(seen[f.id])):'';
 }
 $('cnt').textContent=n;
 $('barfill').style.width=(n/D.length*100)+'%';
 filter();
}
function filter(){
 const q=$('q').value.trim().toLowerCase();let vis=0;
 for(const f of D){
  const on=!!seen[f.id];
  const ok=(grp==='Alle'||f.g===grp)&&(view==='all'||(view==='seen')===on)&&(!q||(f.de+' '+TR(f).n+' '+f.sci+' '+f.g+' '+GN(f.g)+' '+TR(f).note).toLowerCase().includes(q));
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
$('q').addEventListener('input',filter);
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.f;document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()}));
// Familie wählen; nochmal tippen wählt sie wieder ab (zurück zu „Alle“)
function setGroup(g){grp=g;$('g-all').setAttribute('aria-pressed',g==='Alle');gEl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g===g));filter()}
gEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setGroup(grp===b.dataset.g?'Alle':b.dataset.g)});
$('g-all').addEventListener('click',()=>{setGroup('Alle');gEl.scrollTo({left:0,behavior:'smooth'})});
// Andere Tabs/Fenster derselben App synchron halten
addEventListener('storage',e=>{if(e.key===KEY){try{seen=JSON.parse(e.newValue)||{}}catch(_){seen={}}paint()}});
const lbh=()=>document.documentElement.style.setProperty('--lbh',$('langbar').offsetHeight+'px');
addEventListener('resize',lbh);lbh();
render();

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
  off.hidden=false;off.textContent=U('offline');
 }).catch(()=>{});
}
// Browser bitten, die gespeicherten Daten nicht automatisch zu löschen
navigator.storage?.persist?.().catch(()=>{});
// Teilen: QR-Code mit Download-Link
const APPURL='https://murmelbieber.github.io/Fischbingo/', dlg=$('qrdlg');
$('share').addEventListener('click',()=>{dlg.showModal?dlg.showModal():dlg.setAttribute('open','')});
$('qrclose').addEventListener('click',()=>dlg.close?dlg.close():dlg.removeAttribute('open'));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('sharelink').addEventListener('click',async()=>{
 const b=$('sharelink');
 if(navigator.share){try{await navigator.share({title:'Fischingo',text:U('dl'),url:APPURL})}catch(_){}return}
 try{await navigator.clipboard.writeText(APPURL);b.textContent=U('copied');setTimeout(()=>b.textContent=U('sharelink'),2000)}catch(_){prompt('',APPURL)}
});
}
