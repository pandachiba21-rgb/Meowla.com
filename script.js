const T={
 en:{welcome:"Welcome to meowla.com website! I'm glad you opened my website. I'm an Indonesian animation content creator and indie game developer. If you don't mind, could you donate me?",
  donate:"Donate",play:"If you want to play our games, please click the link below",playBtn:"Play on itch.io",danaOnly:"Can only donate via DANA",close:"Close"},
 id:{welcome:"Selamat datang di website meowla.com! Aku senang kamu membuka websiteku. Aku kreator konten animasi dan developer game indie dari Indonesia. Kalau kamu tidak keberatan, boleh donasi ke aku?",
  donate:"Donasi",play:"Kalau kamu mau main game kami, silakan klik link di bawah ini",playBtn:"Main di itch.io",danaOnly:"Hanya bisa donasi lewat DANA",close:"Tutup"}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};

function setLang(l){
  document.documentElement.lang=l;
  $$('[data-i18n]').forEach(e=>e.textContent=T[l][e.dataset.i18n]);
  $$('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
  store.set('meowla-lang',l);
}
function setTheme(t){
  document.documentElement.dataset.theme=t;
  $$('[data-set]').forEach(b=>b.classList.toggle('on',b.dataset.set===t));
  store.set('meowla-theme',t); buildFx();
}
function buildFx(){
  const fx=$('#fx');fx.innerHTML='';
  for(let i=0;i<22;i++){
    const s=document.createElement('i');s.className='fx';
    const z=8+Math.random()*34;
    s.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;font-size:${z}px;animation-duration:${9+Math.random()*14}s;animation-delay:${-Math.random()*20}s;--dx:${Math.random()*80-40}px`;
    fx.appendChild(s);
  }
}
$$('[data-set]').forEach(b=>b.onclick=()=>setTheme(b.dataset.set));
$$('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));

// liquid-glass light follows the pointer
document.addEventListener('pointermove',e=>{
  $$('.glass').forEach(g=>{const r=g.getBoundingClientRect();
    g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px');});
},{passive:true});

const dlg=$('#donate');
$('#donateBtn').onclick=()=>dlg.showModal();
$('#closeDonate').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

const saved=store.get('meowla-theme');
setLang(store.get('meowla-lang')||'en');
setTheme(['aero','cyber','moe','flat','ios'].includes(saved)?saved:'aero');
const intro=$('#intro');
const hide=()=>intro.classList.add('gone');
setTimeout(hide,1800);intro.onclick=hide;
