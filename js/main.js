'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Menu mobile
const burger=$('.burger'),menu=$('#menu');
const toggle=open=>{burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Tutup menu':'Buka menu');menu.classList.toggle('open',open)};
burger.addEventListener('click',()=>toggle(burger.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',e=>e.target.closest('a')&&toggle(false));
addEventListener('keydown',e=>e.key==='Escape'&&toggle(false));

// Tandai menu aktif saat scroll
const links=$$('#menu a');
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&links.forEach(a=>{
  const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')
})),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));

// Bar skill terisi saat terlihat
const bars=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');bars.unobserve(e.target)}}),{threshold:.3});
$$('.sk').forEach(el=>bars.observe(el));

$('#print').addEventListener('click',()=>print());
$('#yr').textContent=new Date().getFullYear();

// Video latar: parallax, redup saat scroll, dan kecepatan putar mengikuti scroll
const bg=$('.bg'),vid=$('#bg'),hero=$('.hero');
if(reduce||navigator.connection?.saveData){vid.remove()}
else{
  vid.play().catch(()=>{});
  let ly=scrollY,rate=1,busy=false;
  const ease=()=>{rate+=(1-rate)*.05;busy=rate>1.02;vid.playbackRate=busy?rate:1;busy&&requestAnimationFrame(ease)};
  const onScroll=()=>{const y=scrollY,h=innerHeight;
    bg.style.setProperty('--dim',Math.min(.78,.45+y/h*.3).toFixed(2));
    vid.style.transform=`translate3d(0,${-Math.min(y*.04,h*.06)}px,0) scale(1.12)`;
    rate=Math.min(3,Math.max(rate,1+Math.abs(y-ly)/12));ly=y;
    if(!busy){busy=true;requestAnimationFrame(ease)}};
  addEventListener('scroll',onScroll,{passive:true});onScroll();
}
// Cahaya mengikuti kursor di hero
addEventListener('pointermove',e=>{hero.style.setProperty('--mx',e.clientX+'px');hero.style.setProperty('--my',e.clientY+'px')},{passive:true});

// Pratinjau foto sertifikat memakai <dialog> bawaan browser (Esc menutup)
const lb=$('#lb');
if(lb&&lb.showModal){
  const im=new Image(),miss=$('.lb-miss',lb);lb.insertBefore(im,miss);
  $$('[data-foto]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();miss.hidden=true;im.hidden=false;im.alt=a.dataset.foto;
    im.onerror=()=>{im.hidden=true;miss.hidden=false;miss.textContent='Gambar belum ditambahkan: '+a.getAttribute('href')};
    im.src=a.href;lb.showModal();
  }));
  lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.lb-x'))lb.close()});
}