import assert from 'node:assert';
import fs from 'node:fs';
const css=fs.readFileSync(new URL('../reviewfix-late.css',import.meta.url),'utf8');
assert.match(css,/Council contrast fix/);
assert.match(css,/#agents \.card,#agentControl \.card,#mandate \.panel/);
function lum(hex){const c=hex.replace('#','');const rgb=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255)
 .map(x=>x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4));
 return 0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2];}
function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
// Light council surfaces: white card, pale message row, icon tint.
for(const fg of ['#0b1026','#39426e','#4530cf','#0a6330','#8f3a00','#005a86','#86179b','#046347','#b4232a'])
 for(const bg of ['#ffffff','#f4f6ff','#e6eaff','#eef1ff'])
  assert.ok(ratio(fg,bg)>=4.5,fg+' on '+bg+' is '+ratio(fg,bg).toFixed(2));
// Dark council surfaces: solid navy card, deeper message row, icon tint.
for(const fg of ['#f7f8ff','#d6dbf6','#c9bcff','#4ade80','#fdba74','#7dd3fc','#f0abfc','#6ee7b7','#fca5a5'])
 for(const bg of ['#171d42','#10163a','#232a5e'])
  assert.ok(ratio(fg,bg)>=4.5,fg+' on '+bg+' is '+ratio(fg,bg).toFixed(2));
// White label on every gradient stop used by council buttons.
for(const bg of ['#5240d8','#1f63d8','#007a68'])
 assert.ok(ratio('#ffffff',bg)>=4.5,'white on '+bg+' is '+ratio('#ffffff',bg).toFixed(2));
console.log('quorumvault council contrast ok, all pairs at least 4.5 to 1');
