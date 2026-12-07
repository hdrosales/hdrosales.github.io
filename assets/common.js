/* diegorosales.ar — shared behaviour */
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Profiles: add Google Scholar / ORCID urls here and they appear everywhere ---- */
const PROFILES = [
  {name:'Email', url:'./#contact', same:true,
   icon:'<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="2"/>'},
  {name:'arXiv', url:'https://arxiv.org/search/?query=Rosales%2C+H+D&searchtype=author&order=-announced_date_first',
   icon:'<path d="M4 20 12 4l8 16M7.5 13h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},
  {name:'Google Scholar', url:'https://scholar.google.com/citations?user=PQCpApUAAAAJ',
   icon:'<path d="M12 3 2 9l10 6 10-6-10-6Zm-6 8.5V16c0 2 2.7 4 6 4s6-2 6-4v-4.5" fill="none" stroke="currentColor" stroke-width="2"/>'},
  {name:'ORCID', url:'https://orcid.org/0000-0002-4635-0255',
   icon:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 8v8M12 8h2a4 4 0 0 1 0 8h-2V8" fill="none" stroke="currentColor" stroke-width="2"/>'},
  {name:'ResearchGate', url:'https://www.researchgate.net/profile/H-Diego-Rosales',
   icon:'<text x="12" y="19" text-anchor="middle" font-family="Georgia,serif" font-size="19" font-weight="700" letter-spacing="-1.5" fill="currentColor">RG</text>'},
  {name:'GitHub', url:'https://github.com/hdrosales',
   icon:'<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" fill="currentColor"/>'},
  {name:'IFLySiB', url:'https://web.iflysib.unlp.edu.ar/author/drosales',
   icon:'<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" fill="none" stroke="currentColor" stroke-width="2"/>'},
  {name:'CV (PDF)', url:'https://diegorosalesphys.wordpress.com/wp-content/uploads/2023/11/professional_cv-1-1.pdf',
   icon:'<path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8" fill="none" stroke="currentColor" stroke-width="2"/>'},
];
document.querySelectorAll('[data-profiles]').forEach(el=>{
  el.innerHTML = PROFILES.filter(p=>p.url).map(p=>
    `<a href="${p.url}"${p.same?'':' target="_blank" rel="noopener"'}><svg viewBox="0 0 24 24" aria-hidden="true">${p.icon}</svg>${p.name}</a>`).join('');
});

/* ---- nav ---- */
const nav=document.querySelector('nav.top');
if(nav && !nav.classList.contains('solid')){
  const f=()=>nav.classList.toggle('scrolled',scrollY>30); addEventListener('scroll',f,{passive:true}); f();
}
const links=document.getElementById('links'), burger=document.getElementById('burger');
if(burger&&links){
  burger.onclick=()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
}

/* ---- reveal on scroll ---- */
window.revealAll=root=>{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08});
  (root||document).querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
};
revealAll();

/* ---- card glow ---- */
document.addEventListener('pointermove',e=>{
  const c=e.target.closest&&e.target.closest('.card'); if(!c)return;
  const b=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-b.left)+'px');c.style.setProperty('--my',(e.clientY-b.top)+'px');
});

/* ---- toast + copy ---- */
const toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');document.body.appendChild(toast);
window.notify=msg=>{toast.textContent=msg;toast.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('show'),1800);};
window.copyText=async(txt,msg)=>{
  try{await navigator.clipboard.writeText(txt);notify(msg||'Copied ✓');}
  catch(_){const t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();
    try{document.execCommand('copy');notify(msg||'Copied ✓');}catch(e){notify('Could not copy');} t.remove();}
};
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyText(b.dataset.copy,'Copied ✓')));
/* email: kept base64-encoded in the HTML so address harvesters do not find it; decoded only on click */
const dec=e=>{try{return atob(e);}catch(_){return '';}};
document.querySelectorAll('[data-mail],a[data-e]').forEach(el=>el.addEventListener('click',ev=>{ev.preventDefault();const a=dec(el.dataset.mail||el.dataset.e);if(a)location.href='mailto:'+a;}));
document.querySelectorAll('[data-copymail]').forEach(b=>b.addEventListener('click',()=>{const a=dec(b.dataset.copymail);copyText(a,'Address copied: '+a);}));
document.querySelectorAll('.js-year').forEach(e=>e.textContent=new Date().getFullYear());

/* ---- spin colour: up → in-plane → down. Dark theme: blue → white → pink; light theme: blue → grey → rose ---- */
window.isLight=()=>document.documentElement.dataset.theme==='light';
window.spinColor=(mz,a)=>{
  const t=(1-mz)/2,L=isLight();let r,g,b;
  const up=L?[31,111,209]:[124,196,255],mid=L?[150,158,176]:[232,235,243],dn=L?[212,69,106]:[255,143,163];
  const A=t<.5?up:mid,B=t<.5?mid:dn,k=t<.5?t*2:(t-.5)*2;
  r=A[0]+(B[0]-A[0])*k;g=A[1]+(B[1]-A[1])*k;b=A[2]+(B[2]-A[2])*k;
  return `rgba(${r|0},${g|0},${b|0},${a})`;
};

/* ---- theme toggle (light / dark), remembered in localStorage ---- */
{
  const root=document.documentElement;
  const setTheme=(t,save)=>{root.dataset.theme=t;if(save){try{localStorage.setItem('theme',t);}catch(e){}}
    const b=document.querySelector('.theme');if(b){b.setAttribute('aria-label',t==='light'?'Switch to dark theme':'Switch to light theme');b.title=b.getAttribute('aria-label');}
    dispatchEvent(new Event('themechange'));};
  const nav=document.querySelector('nav.top');
  if(nav){
    const btn=document.createElement('button');btn.className='theme';btn.type='button';
    btn.innerHTML='<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'+
      '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    btn.onclick=()=>setTheme(root.dataset.theme==='light'?'dark':'light',true);
    const right=document.createElement('div');right.className='navr';
    const ul=nav.querySelector('.links'),bg=nav.querySelector('.burger');
    nav.appendChild(right);if(ul)right.appendChild(ul);right.appendChild(btn);if(bg)right.appendChild(bg);
    setTheme(root.dataset.theme||'dark',false);
  }
  // follow the system setting live, unless the visitor chose a theme
  try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',e=>{if(!localStorage.getItem('theme'))setTheme(e.matches?'light':'dark',false);});}catch(e){}
}

/* ---- decorative drifting skyrmions (hero) ---- */
window.spinField=(canvas,opts)=>{
  const ctx=canvas.getContext('2d');let W,H,step;const sk=[];const mouse={x:0,y:0,on:false};
  function resize(){const d=Math.min(devicePixelRatio||1,2);W=canvas.clientWidth;H=canvas.clientHeight;
    canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);step=W<600?opts.step*.8:opts.step;
    if(!sk.length)for(let i=0;i<opts.n;i++)sk.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,R:opts.R*(.75+Math.random()*.5)});}
  function frame(t){
    ctx.clearRect(0,0,W,H);
    for(const s of sk){s.x+=s.vx;s.y+=s.vy;if(s.x<-s.R)s.x=W+s.R;if(s.x>W+s.R)s.x=-s.R;if(s.y<-s.R)s.y=H+s.R;if(s.y>H+s.R)s.y=-s.R;}
    const all=mouse.on?sk.concat([{x:mouse.x,y:mouse.y,R:opts.R*1.35,m:1}]):sk;const ph=t*.0004,L=step*.38;
    for(let y=step/2;y<H;y+=step)for(let x=step/2;x<W;x+=step){
      let th=0,phi=0,best=9;
      for(const s of all){const dx=x-s.x,dy=y-s.y,r=Math.hypot(dx,dy);
        if(r<s.R&&r/s.R<best){best=r/s.R;th=Math.PI*(1-r/s.R);phi=Math.atan2(dy,dx)+Math.PI/2+(s.m?ph*4:0);}}
      if(best>1){th=.18*Math.sin(x*.012+y*.009+ph*3);phi=x*.01+ph;}
      const mx=Math.sin(th)*Math.cos(phi),my=Math.sin(th)*Math.sin(phi),mz=Math.cos(th),inpl=Math.hypot(mx,my);
      let a=best>1?opts.bgAlpha:.55+.45*Math.sin(th);if(isLight())a=Math.min(1,a*1.5);ctx.strokeStyle=ctx.fillStyle=spinColor(mz,a);
      if(inpl<.08){ctx.beginPath();ctx.arc(x,y,1.3,0,7);ctx.fill();continue;}
      const ex=mx*L,ey=my*L;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-ex,y-ey);ctx.lineTo(x+ex,y+ey);ctx.stroke();
      const an=Math.atan2(ey,ex),h=3.2*inpl+1;ctx.beginPath();ctx.moveTo(x+ex,y+ey);
      ctx.lineTo(x+ex-h*Math.cos(an-.5),y+ey-h*Math.sin(an-.5));ctx.lineTo(x+ex-h*Math.cos(an+.5),y+ey-h*Math.sin(an+.5));ctx.fill();
    }
    if(!reduce)requestAnimationFrame(frame);
  }
  addEventListener('resize',resize);addEventListener('themechange',()=>{if(reduce)frame(0);});
  const host=canvas.parentElement;
  host.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();mouse.x=e.clientX-b.left;mouse.y=e.clientY-b.top;mouse.on=true;});
  host.addEventListener('pointerleave',()=>mouse.on=false);
  resize();requestAnimationFrame(frame);
};

/* ---- click-to-run overlay for simulations (nothing runs until the visitor asks) ---- */
window.playGate=(host,label,start)=>{
  const b=document.createElement('button');b.type='button';b.className='playgate';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'+label;
  host.appendChild(b);let done=false;
  const go=()=>{if(done)return;done=true;b.remove();start();};
  b.addEventListener('click',go);return go;   // call the returned function to start programmatically (e.g. from a preset)
};

/* ---- publications helpers ---- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc=esc;
/* light TeX clean-up for titles from arXiv: $_2$ → ₂ etc. */
const SUB={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
window.tex=s=>String(s||'').replace(/\\(mathbf|mathrm|mathit|textbf|textit|text|bf|rm|it)\s*\{([^}]*)\}/g,'$2').replace(/\{\\(bf|it|rm)\s+([^}]*)\}/g,'$2').replace(/\$_\{?(\d+)\}?\$/g,(_,d)=>[...d].map(c=>SUB[c]).join(''))
  .replace(/\$\\mathbb\{Z\}_2\$|\$Z_2\$/g,'ℤ₂').replace(/\$J_1-J_2\$/g,'J₁–J₂').replace(/\$([^$]*)\$/g,'$1').replace(/\\/g,'').replace(/[{}]/g,'');
const isMe=a=>/^(H\.?\s*(D\.?|Diego)|H[eé]ctor Diego|Diego)\s+Rosales$/i.test(a);
window.authorsHTML=list=>{
  const a=list.map(x=>isMe(x)?`<b>${esc(x)}</b>`:esc(x));
  if(a.length<=8)return a.join(', ');
  const me=a.findIndex(x=>x.startsWith('<b>')),head=a.slice(0,5).join(', ');
  const mid=me>=5&&me<a.length-1?`, … , ${a[me]}`:'';
  return `${head}${mid}, … , ${a[a.length-1]} <span style="opacity:.7">(${a.length} authors)</span>`;
};
window.bibtex=p=>{
  const first=(p.authors[0]||'x').split(' ').pop().normalize('NFD').replace(/[^\w]/g,'');
  const key=first+p.year+(p.title.split(/\s+/).find(w=>w.length>3)||'').replace(/[^\w]/g,'').toLowerCase();
  const L=[`@article{${key},`,`  title   = {${tex(p.title)}},`,`  author  = {${p.authors.join(' and ')}},`];
  if(p.journal)L.push(`  journal = {${p.journal.replace(/\s*\(\d{4}\)\s*$/,'')}},`);
  L.push(`  year    = {${p.year}},`);
  if(p.doi)L.push(`  doi     = {${p.doi}},`);
  if(p.arxiv)L.push(`  eprint  = {${p.arxiv}},`,`  archivePrefix = {arXiv},`);
  L[L.length-1]=L[L.length-1].replace(/,$/,'');L.push('}');return L.join('\n');
};
window.pubHTML=(p,hl)=>{
  const mark=s=>{let h=esc(s);if(hl){for(const w of hl){if(w.length<2)continue;h=h.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>');}}return h;};
  const jr=p.journal?`<div class="jr">${esc(p.journal)}</div>`:`<div class="jr pre">Preprint · arXiv:${esc(p.arxiv)}</div>`;
  const links=[];
  if(p.abstract)links.push(`<button class="chip" data-act="abs" aria-expanded="false">Abstract</button>`);
  if(p.arxiv)links.push(`<a class="chip" href="https://arxiv.org/pdf/${esc(p.arxiv)}" target="_blank" rel="noopener">PDF · arXiv</a>`);
  if(p.pdf)links.push(`<a class="chip" href="${esc(p.pdf)}" target="_blank" rel="noopener">PDF · published</a>`);
  if(p.doi)links.push(`<a class="chip" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">DOI</a>`);
  if(p.arxiv)links.push(`<a class="chip" href="https://arxiv.org/abs/${esc(p.arxiv)}" target="_blank" rel="noopener">arXiv page</a>`);
  links.push(`<button class="chip" data-act="bib">Copy BibTeX</button>`);
  return `<li class="pub rv" data-id="${esc(p.id)}"><span class="yr">${p.year}</span><div>
    <h4>${mark(tex(p.title))}</h4><div class="au">${authorsHTML(p.authors)}</div>${jr}
    ${p.tags&&p.tags.length?`<div class="ttags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
    <div class="lk">${links.join('')}</div>${p.abstract?`<p class="abs">${mark(tex(p.abstract))}</p>`:''}</div></li>`;
};
window.bindPubList=(ul,getPaper)=>{
  ul.addEventListener('click',e=>{
    const b=e.target.closest('button[data-act]');if(!b)return;const li=b.closest('.pub');const p=getPaper(li.dataset.id);
    if(b.dataset.act==='abs'){const o=li.classList.toggle('open');b.setAttribute('aria-expanded',o);b.classList.toggle('on',o);}
    if(b.dataset.act==='bib')copyText(bibtex(p),'BibTeX copied ✓');
  });
};
}
