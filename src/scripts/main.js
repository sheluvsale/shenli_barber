import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {TOOLS} from '../data/site.js';
import {$,$$} from './utils.js';

/* ---------- tools list ---------- */
function showToolInfo(i){const t=TOOLS[i];$('#toolInfo').innerHTML=`<div class="mono" style="margin-bottom:10px">0${i+1} / 0${TOOLS.length}</div><h3 class="chrome-text">${t.title}</h3><p>${t.text}</p><div class="spec">${t.spec.map(s=>`<div><span>${s[0]}</span><span>${s[1]}</span></div>`).join('')}</div>`;
  gsap.from('#toolInfo > *',{y:20,opacity:0,stagger:.06,duration:.6,ease:'power3.out'})}

/* bridge: lista attrezzi -> scena 3D */
$('#toolList').addEventListener('click',e=>{const b=e.target.closest('.tool-btn');if(!b)return;const i=+b.dataset.tool;$$('.tool-btn').forEach(x=>x.classList.toggle('on',x===b));showToolInfo(i);window.__setTool&&window.__setTool(i)});

/* ---------- lightbox ---------- */
$('#lbTrack').addEventListener('click',e=>{const c=e.target.closest('.lb-card');if(!c)return;const L=$('#lightbox');$('img',L).src=c.dataset.full;$('.lbcap',L).textContent=c.dataset.name;L.classList.add('on')});
$('#lightbox').addEventListener('click',e=>{if(e.target.tagName!=='IMG')e.currentTarget.classList.remove('on')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#lightbox').classList.remove('on')});

/* ---------- nav / menu ---------- */
addEventListener('scroll',()=>$('#nav').classList.toggle('scrolled',scrollY>40),{passive:true});
$('.burger').onclick=()=>document.body.classList.toggle('menu-open');
$$('.mmenu a').forEach(a=>a.onclick=()=>document.body.classList.remove('menu-open'));

/* ---------- cursor ---------- */
(()=>{if(matchMedia('(pointer:coarse)').matches)return;const c=$('.cur'),d=$('.cur-dot'),root=document.documentElement;let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y,seen=false;
 root.classList.add('has-cur');
 document.addEventListener('mouseleave',()=>root.classList.remove('cur-on'));
 document.addEventListener('mouseenter',()=>root.classList.add('cur-on'));
 addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;if(!seen){seen=true;cx=x;cy=y}root.classList.add('cur-on');d.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`});
 (function loop(){cx+=(x-cx)*.16;cy+=(y-cy)*.16;c.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;requestAnimationFrame(loop)})();
 document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-cursor]');c.classList.toggle('big',!!t);$('span',c).textContent=t?t.dataset.cursor:''});
 $$('.magnetic').forEach(m=>{m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});m.addEventListener('mouseleave',()=>m.style.transform='')});
})();

/* ---------- service card tilt ---------- */
$$('.svc').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
  c.style.transform=`rotateY(${(px-.5)*14}deg) rotateX(${(.5-py)*14}deg)`;c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%')});
  c.addEventListener('mouseleave',()=>{c.style.transform=''})});

/* ---------- manifesto words ---------- */
(()=>{const el=$('#manifestoTxt');const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const s=document.createElement('span');s.className='w';s.textContent=w;f.append(s)});ch.replaceWith(f)}else if(ch.classList&&ch.classList.contains('hl')){ch.classList.add('w')}else walk(ch)})};walk(el)})();

/* ---------- preloader + GSAP ---------- */
function startAnims(){
  if(!gsap){$$('.reveal-up').forEach(e=>{e.style.opacity=1;e.style.transform='none'});$$('.manifesto-txt .w').forEach(w=>w.style.opacity=1);$$('.hero-title .ln>span,.hero-title .wet').forEach(s=>s.style.transform='none');return}
  gsap.registerPlugin(ScrollTrigger);
  gsap.to('.hero-title .ln>span',{y:0,duration:1.3,ease:'expo.out',stagger:.12});
  gsap.to('.hero-title .wet',{y:0,rotate:-4,duration:1.3,ease:'expo.out',delay:.3});
  gsap.from('.hero-kicker,.hero-sub,.hero-cta,.hero-meta',{y:30,opacity:0,duration:1,stagger:.1,delay:.4,ease:'power3.out'});
  gsap.from('nav.top',{y:-80,opacity:0,duration:1,delay:.2,ease:'power3.out'});
  $$('.reveal-up').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
  $$('.parallax-img').forEach(im=>gsap.fromTo(im,{yPercent:-8},{yPercent:4,ease:'none',scrollTrigger:{trigger:im.parentElement,scrub:true}}));
  gsap.to('.manifesto-txt .w',{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'#manifestoTxt',start:'top 80%',end:'bottom 45%',scrub:true}});
  $$('[data-count]').forEach(el=>{const o={v:0};gsap.to(o,{v:+el.dataset.count,duration:2.2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%'},onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString('es-DO')})});
  gsap.from('.svc',{y:80,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'#svcGrid',start:'top 82%'}});
  $$('.h2').forEach(h=>gsap.from(h,{y:60,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%'}}));
  gsap.to('.ch-ghost',{xPercent:-25,ease:'none',scrollTrigger:{trigger:'#barbero',scrub:true}});
  gsap.from('.foot-big',{yPercent:40,opacity:0,ease:'none',scrollTrigger:{trigger:'footer',start:'top 90%',end:'bottom bottom',scrub:true}});
  ScrollTrigger.matchMedia({
    '(min-width: 861px)':function(){
      const tr=$('#lbTrack');const dist=()=>tr.scrollWidth-innerWidth+innerWidth*.08;
      gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#lookbook',pin:'.lb-pin',start:'top top',end:()=>'+='+dist(),scrub:1,invalidateOnRefresh:true,onUpdate:s=>$('#lbProg').style.width=(s.progress*100)+'%'}});
    }
  });
}
/* el preloader (Preloader.astro) avisa cuando termina */
if(window.__loaderDone)startAnims();else addEventListener('loader:done',startAnims,{once:true});

/* ---------- orari: evidenzia il giorno di oggi ---------- */
$$('#hoursList [data-day]').forEach(el=>el.classList.toggle('today',+el.dataset.day===new Date().getDay()));
