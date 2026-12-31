import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

function simulate(reduced=false,fine=true) {
  const frames = new Map();
  let next=1;
  function target(){
    const handlers={},flags=new Set();
    return {
      style:{},dataset:{},
      setAttribute(k,v){this[k]=v},
      classList:{toggle(k,v){if(v)flags.add(k);else flags.delete(k)}, contains:k=>flags.has(k)},
      contains(other){return other===this},
      focus(){this.focused=true},
      addEventListener(k,f){handlers[k]=f},
      fire(k,event){handlers[k](event)}
    };
  }
  const nodes={},node=k=>nodes[k]??=target();
  const gears=[target(),target()];
  gears[0].dataset.gear='1';gears[1].dataset.gear='-1';
  const document={...target(),documentElement:target(),querySelector:node,getElementById:node,querySelectorAll:()=>gears};
  const window=target();
  vm.runInNewContext(readFileSync('public/site.js','utf8'),{
    document,window,
    matchMedia:q=>({...target(),matches:q.includes('motion')?reduced:fine}),
    requestAnimationFrame:fn=>{frames.set(next,fn);return next++},
    cancelAnimationFrame:id=>frames.delete(id),
    Date:{now:()=>Date.parse('2026-07-15T16:30:00.500Z')}
  });
  function tick(){for(const [id,fn] of [...frames]){frames.delete(id);fn()}}
  return {window,document,node,gears,frames,tick};
}
test('spotlight follows the latest pointer position and fades on exit',()=>{
  const {window,document,node,tick}=simulate();
  window.fire('pointermove',{clientX:21,clientY:40});
  window.fire('pointermove',{clientX:72,clientY:64});tick();
  assert.equal(node('.spotlight').style.transform,'translate3d(72px,64px,0)');
  document.documentElement.fire('pointerleave');
  assert.equal(node('.spotlight').style.opacity,'0');
});
test('no spotlight for reduced motion or coarse pointer',()=>{
  for(const [motion,fine] of [[true,true],[false,false]]){
    const {window,node,tick}=simulate(motion,fine);
    window.fire('pointermove',{clientX:14,clientY:12});tick();
    assert.equal(node('.spotlight').style.transform,undefined);
    if(motion)assert.equal(node('.pause')['aria-label'],'Resume clock');
  }
});
test('Toronto summer time, pendulum, counterrotation and pause',()=>{
  const {node,gears,frames}=simulate();
  assert.equal(node('hour').transform,'rotate('+(45000.5/120)+')');
  assert.equal(node('pendulum').transform,'rotate(10)');
  const angles=gears.map(g=>parseFloat(g.transform.slice(7)));
  assert.ok(Math.abs(angles[0]+angles[1]-180/28)<1e-8);
  node('.pause').fire('click');assert.equal(frames.size,0);
  node('.pause').fire('click');assert.equal(frames.size,1);
});
test('menu closes on Escape and restores focus',()=>{
  const {node,document}=simulate();
  node('.menu').fire('click');
  assert.ok(node('nav').classList.contains('open'));
  document.fire('keydown',{key:'Escape'});
  assert.equal(node('.menu')['aria-expanded'],'false');
  assert.equal(node('.menu').focused,true);
});
