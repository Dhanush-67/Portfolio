import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {render} from '../src/render.js';
const html = render();

test('production page matches source and ships only public copy', () => {
  assert.equal(readFileSync('public/index.html','utf8'), html);
  assert.doesNotMatch(html,/IMPLEMENTATION DIRECTION|PREPARING THE CONTAINERIZED|INTERNAL ONLY|DESIGN PREVIEW|PUBLICATION NOTE|ESPACEMENT|ESCAPEMENT|2\.0 s \/ CYCLE/i);
  for(const term of ['CloudWatch','Fargate','ECR','RDS','Amazon MQ','88 automated tests','16 weeks','600+','15+','23 APIs','31 to 90 days','GenAI Genesis','900 lines','September 2024','April 2028']) assert.ok(html.includes(term),term);
});

test('section order, supporting work and linked assets',()=>{
  const names=['Clearway Construction Inc.', 'Savi Finance', 'Distributed Transaction System', 'LintMind', 'Sherlock', 'Smart Air', 'Linux System Monitoring Tool'];
  let last=-1;
  for (const name of names) {
    const pos=html.indexOf(name);
    assert.ok(pos>last,name); last=pos;
  }
  assert.equal((html.match(/class="flagship"/g)||[]).length,3);
  for (const repo of ['Transaction-System','LintMind','sherLock','SMART-AIR','Improved-System-Monitoring-Tool'])
    assert.ok(html.includes('https://github.com/Dhanush-67/'+repo+'"'));
  for (const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('#')) assert.ok(html.includes('id="'+url.slice(1)+'"'),url);
    else if(!url.includes(':')) assert.ok(existsSync('public/'+url),url);
  }
  assert.ok(html.includes('linkedin.com/in/dhanush-rai'));
  assert.ok(html.includes('dhanush_rai_resume_dec_2026.pdf'));
});
