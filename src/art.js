// Small original line studies for the three featured projects.
const service = (x,y) => `<g transform="translate(${x} ${y})">
  <path d="M-30 0L0 -15L30 0V27L0 42L-30 27Z" fill="#102942"/>
  <path d="M-30 0L0 15L30 0M0 15V42M-30 9L0 24L30 9M-30 18L0 33L30 18"/>
  <path d="M-23 8l5 2.5m-5 6.5l5 2.5m-5 6.5l5 2.5" stroke="#ddfaff" stroke-width="2"/></g>`;
const infrastructure = `
  <path d="M80 97L160 56L240 97L160 138Z" stroke-dasharray="4 4"/>
  <path d="M80 97H240" opacity=".5"/>
  <circle cx="160" cy="97" r="5" fill="#a7eaff"/>
  ${service(80,83)}${service(240,83)}${service(160,29)}
  <g class="packet" fill="#cffaff"><circle cx="116" cy="79" r="3"/><circle cx="204" cy="115" r="3"/></g>`;
const review = `
  <rect x="51" y="23" width="182" height="112" rx="7" fill="#102942"/>
  <path d="M51 43H233M73 43V135M62 33h4m4 0h4m4 0h4"/>
  <path d="M85 58h38m8 0h49m-81 13h31m7 0h18m-55 28h25m6 0h27m-73 14h31" opacity=".72" stroke-width="3"/>
  <path d="M52 85H232" stroke-width="15" opacity=".15"/>
  <path d="M58 85h10m-5-5v10m49-5h40m7 0h17" stroke-width="2.5"/>
  <g class="packet"><path d="M195 69H264Q272 69 272 77V108Q272 116 264 116H214L194 129V116Q187 116 187 108V77Q187 69 195 69Z" fill="#153751"/>
  <path d="M206 93l5 5 10-12m9 2h28m-28 9h17" stroke-width="2.5"/></g>`;
const shield = `
  <rect x="56" y="26" width="197" height="108" rx="7" fill="#102942"/>
  <path d="M56 46H253M68 36h4m4 0h4m4 0h4M104 36H231"/>
  <path class="packet" d="M70 90H87l4-14 6 30 5-45 8 56 6-38 5 20 5-11h9l4-14 7 32 6-43 7 50 7-28 4 5h18" stroke-width="2"/>
  <path d="M225 55Q243 69 267 71C267 114 255 130 225 145C196 130 183 114 183 71Q207 69 225 55Z" fill="#102942" stroke-width="2"/>
  <path d="M225 64Q243 76 259 77Q258 118 225 136Q193 118 191 77Q209 76 225 64Z" opacity=".6"/>
  <path d="M225 82v22m0 5v5" stroke-width="4"/>`;
export function artwork(i){
  return `<div class="drawing"><svg aria-hidden="true" viewBox="0 0 320 160" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">${[infrastructure,review,shield][i]}</svg></div>`;
}
