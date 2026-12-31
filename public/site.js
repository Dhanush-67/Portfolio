'use strict';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
const glow = document.querySelector('.spotlight');
let glowFrame, x, y;
function follow(event) {
  if (!pointer.matches || motion.matches || event.pointerType === 'touch') return;
  x = event.clientX;
  y = event.clientY;
  if (glowFrame) return;
  glowFrame = requestAnimationFrame(() => {
    glow.style.transform = 'translate3d('+x+'px,'+y+'px,0)';
    glow.style.opacity = '1';
    glowFrame = 0;
  });
}
function clearLight(){
  cancelAnimationFrame(glowFrame);
  glowFrame = 0;
  glow.style.opacity = '0';
}
window.addEventListener('pointermove', follow, {passive:true});
document.documentElement.addEventListener('pointerleave', clearLight);
window.addEventListener('blur',clearLight);
pointer.addEventListener('change',clearLight);

const toggle = document.querySelector('.pause');
const toronto = new Intl.DateTimeFormat('en-GB',{
  timeZone:'America/Toronto',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'
});
const hands = ['hour','minute','second','pendulum'].map(id=>document.getElementById(id));
const gears = document.querySelectorAll('[data-gear]');
const rotate = (node,degrees) => node.setAttribute('transform','rotate('+degrees+')');
let paused = motion.matches, frame, epoch, seconds;
function animate(){
  const now = Date.now();
  const whole = Math.floor(now/1000);
  if(epoch !== whole){
    epoch = whole;
    const [h,m,s] = toronto.format(now).split(':').map(Number);
    seconds = h*3600+m*60+s;
  }
  const time = seconds + now%1000/1000;
  rotate(hands[0],time/120);
  rotate(hands[1],time/10);
  rotate(hands[2],time*6);
  rotate(hands[3],10*Math.sin(Math.PI*time));
  const angle = (now/1000%28)*360/28;
  gears.forEach(g=>rotate(g,g.dataset.gear==='1'?angle:180/28-angle));
  if(!paused && !document.hidden) frame=requestAnimationFrame(animate);
}
function setPaused(value){
  paused = value;
  cancelAnimationFrame(frame);
  toggle.setAttribute('aria-label',paused?'Resume clock':'Pause clock');
  toggle.classList.toggle('stopped',paused);
  animate();
}
toggle.hidden=false;
toggle.addEventListener('click',()=>setPaused(!paused));
motion.addEventListener('change',()=>{ clearLight(); setPaused(motion.matches); });
document.addEventListener('visibilitychange',()=>{
  cancelAnimationFrame(frame);
  if(!document.hidden && !paused) animate();
});
setPaused(paused);

const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.hidden=false;
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){setMenu(false);menu.focus()}
});
