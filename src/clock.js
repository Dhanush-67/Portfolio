// Construction drawing in local millimetre-like units, centred on the arbor.
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const at = (x,y,body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const ring = (r,w=1,fill='none') => `<circle r="${r}" stroke-width="${w}" fill="${fill}"/>`;
const dial = (n,r,length,w=1) => repeat(n,i=>
  `<path transform="rotate(${360*i/n})" d="M0 -${r}v${length}" stroke-width="${w}"/>`);
const navy='#091829';
const screw=ring(4,1,navy)+'<path d="M-2 2L2 -2"/>';
const pin=ring(10,1,navy)+ring(7,.6)+screw;

function wheel(x,y,sign) {
  // Equal pitch diameters. Offset alternating wheels half a tooth.
  const teeth=28;
  const points=repeat(teeth,i=>[[-.32,27.6],[-.13,32],[.13,32],[.32,27.6]].map(([offset,r])=>{
    const a=2*Math.PI*(i+offset)/teeth;
    return (r*Math.cos(a)).toFixed(2)+','+(r*Math.sin(a)).toFixed(2);
  }).join(' ')+' ');
  return at(x,y,`<g data-gear="${sign}" transform="rotate(${sign<0?180/teeth:0})">
    <polygon points="${points}" stroke-width=".92" fill="#102e46"/>
    ${ring(24,1,navy)}${dial(6,24,17,3)}${dial(6,24,17,1)}${pin}</g>`);
}

export function clock() {
  return `<svg class="clock" role="img" aria-label="Pendulum clock showing Toronto time" viewBox="-225 -184 450 555" fill="none" stroke="#86cefa" stroke-width="1">
  <defs>
    <radialGradient id="enamel"><stop stop-color="#193c55"/><stop offset="1" stop-color="#0b1d32"/></radialGradient>
    <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V4" opacity=".5"/></pattern>
  </defs>
  <g opacity=".45" stroke-width=".8">
    <path stroke-dasharray="8 4 2 4" d="M0 -181V360M-204 0H204M-177 -177L177 177M-177 177L177 -177"/>
    ${ring(169,.6)}${dial(4,177,15)}
    <path d="M-110 280Q0 320 110 280M-120 308Q0 353 120 308" stroke-dasharray="4 5"/>
  </g>
  <g id="pendulum">
    <path d="M-6 110V346H6V110Z" fill="${navy}"/><path d="M-2 159V278M2 159V278" stroke-width=".65"/>
    ${at(0,299,ring(45,1.6,navy)+ring(41,.7)+dial(60,41,4,.8)+ring(34,1,'url(#hatch)')+ring(28,.8,'url(#enamel)')+pin)}
    ${at(0,349,'<rect x="-10" y="-4" width="20" height="8" rx="2" fill="url(#hatch)"/><path d="M-3 4v5h6V4"/>')}
  </g>
  <path d="M-45 147L-25 174H25L45 147Z" fill="${navy}"/>${at(-19,164,screw)}${at(19,164,screw)}
  ${ring(159,1.5,'url(#enamel)')}${ring(154,.6)}${ring(150,.8)}
  ${dial(120,146,4,.6)}${dial(60,146,8,1.3)}${dial(12,146,13,3)}
  <g fill="#c4eaff" stroke="none" font-family="Arial,sans-serif" font-size="17" text-anchor="middle">
  ${repeat(12,i=>at((118*Math.sin(i*Math.PI/6)).toFixed(2),(-118*Math.cos(i*Math.PI/6)).toFixed(2),`<text y="6">${i||12}</text>`))}
  </g>
  ${ring(101,.65)}${ring(97,1,'url(#hatch)')}${ring(88,1,navy)}
  ${repeat(4,i=>`<g transform="rotate(${45+90*i})">${at(0,-92,screw)}</g>`)}
  ${wheel(-30,-30,1)}${wheel(30,-30,-1)}${wheel(-30,30,-1)}${wheel(30,30,1)}
  <path d="M-44 -71Q0 -98 44 -71L34 -56Q0 -76 -34 -56Z" fill="${navy}"/>
  <text y="-71" fill="#c4eaff" stroke="none" font-family="Georgia,serif" font-size="13" text-anchor="middle">DR</text>
  ${at(-33,-68,screw)}${at(33,-68,screw)}
  <g fill="#e5f7ff" stroke="#08131f" stroke-width="1.6">
    <path id="hour" transform="rotate(305)" d="M0 -89L6 -34L3 17H-3L-6 -34Z"/>
    <path id="minute" transform="rotate(60)" d="M0 -131L4 -32L3 20H-3L-4 -32Z"/>
  </g>
  <g id="second" stroke="#51d8ff"><path d="M0 -141V27" stroke-width="1.5"/>${at(0,31,ring(4,1.5,navy))}</g>
  ${ring(9,1.6,navy)}${ring(4,1,'#b2e6ff')}
  </svg>`;
}
