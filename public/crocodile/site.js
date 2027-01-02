{
const $=s=>document.querySelector(s),pt=$('#pt'),en=$('#en'),mb=$('#mb'),zm=$('#zm');let lang='pt',loaded=false;
// Métricas: o plano grátis da Vercel só conta páginas, então inglês e PDF entram como páginas virtuais.
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
const visita=path=>window.va('pageview',{path,route:path});
visita('/crocodile');
const save=l=>{try{localStorage.setItem('lang',l)}catch(e){}};
async function setLang(l,go){
  if(l==='en'&&!loaded){try{const r=await fetch('/crocodile/en.html');if(!r.ok)throw 0;en.innerHTML=await r.text();loaded=true;watch(en);visita('/crocodile/en')}catch(e){en.innerHTML='<p style="padding:40px">Could not load the English version. Please reload the page.</p>'}}
  lang=l;pt.hidden=l!=='pt';en.hidden=l!=='en';document.documentElement.lang=l==='pt'?'pt-BR':'en';mb.textContent=l==='pt'?'Capítulos':'Chapters';
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));save(l);menu(false);
  if(go){const t=document.getElementById(go);if(t)t.scrollIntoView()}
}
function menu(o){document.body.classList.toggle('mo',o);mb.setAttribute('aria-expanded',o)}
function here(){let c='';for(const p of (lang==='pt'?pt:en).querySelectorAll('.chap,.mu'))if(p.getBoundingClientRect().top<160)c=p.id;return c}
function watch(root){
  const io=new IntersectionObserver(()=>{const c=here();root.querySelectorAll('.menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+c))},{rootMargin:'-120px 0px -70% 0px'});
  root.querySelectorAll('.chap,.mu').forEach(e=>io.observe(e));
}
document.querySelector('.lang').addEventListener('click',e=>{const l=e.target.dataset.l;if(!l||l===lang)return;const c=here().replace(/^en-/,'');setLang(l,c?(l==='en'?'en-':'')+c:'');if(!c)scrollTo(0,0)});
mb.addEventListener('click',()=>menu(!document.body.classList.contains('mo')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{
  if(e.target.closest('a[download]'))visita('/crocodile/pdf/'+lang);
  if(e.target.closest('.menu a'))menu(false);
  if(e.target.closest('.logo')){e.preventDefault();scrollTo(0,0);menu(false)}
  const z=e.target.closest('img[data-z]');if(z){const i=zm.querySelector('img');i.src='/crocodile/zoom/'+z.dataset.z+'.jpg';i.alt=z.alt;zm.showModal()}
});
zm.addEventListener('click',()=>zm.close());
document.addEventListener('click',async e=>{
  const b=e.target.closest('.pixb');if(!b)return;const a=b.closest('.apoio'),m=a.querySelector('.pixm'),t=a.dataset.pix;let ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch(_){const f=document.createElement('textarea');f.value=t;f.style.cssText='position:fixed;opacity:0';document.body.append(f);f.select();try{ok=document.execCommand('copy')}catch(_){}f.remove()}
  if(!ok){const r=document.createRange();r.selectNodeContents(a.querySelector('.pk b'));const s=getSelection();s.removeAllRanges();s.addRange(r)}
  m.textContent=ok?'Copiado. No app do banco, abra o Pix Copia e Cola, cole e digite o valor.':'Não deu para copiar sozinho. Copie a chave aleatória acima.';
});
watch(pt);
const cta=()=>document.body.classList.toggle('past',scrollY>innerHeight*.9);addEventListener('scroll',cta,{passive:true});cta();
const route=()=>{const h=location.hash.slice(1);if(!h||h==='top')return;const l=h.startsWith('en')&&(h==='en'||h.startsWith('en-'))?'en':'pt';if(l!==lang||l==='en')setLang(l,h)};
addEventListener('hashchange',()=>{const h=location.hash.slice(1),l=(h==='en'||h.startsWith('en-'))?'en':'pt';if(h&&l!==lang&&h!=='top')setLang(l,h)});
if(location.hash)route();else{let s='';try{s=localStorage.getItem('lang')}catch(e){}if(s==='en')setLang('en')}
}
