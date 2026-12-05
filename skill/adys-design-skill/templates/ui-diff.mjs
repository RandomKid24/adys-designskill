// ui-diff.mjs: compare two ui-inspect.mjs inventories (before vs after an edit). Proves the change landed AND nothing else moved.
// Usage: node ui-diff.mjs before.json after.json [--allow "button,input"] [--tol 0.5]
// --allow = component kinds you meant to change (others changing is flagged as COLLATERAL). Exit code 1 if collateral changes or a broken a11y flag are found.
import fs from "fs";
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf("--"+k);return i>=0?A[i+1]:d};
if(A.length<2){console.log("usage: node ui-diff.mjs before.json after.json [--allow kinds]");process.exit(1)}
const B=JSON.parse(fs.readFileSync(A[0])),F=JSON.parse(fs.readFileSync(A[1])),allow=(opt("allow","")||"").split(",").filter(Boolean),tol=+opt("tol",.5);
const num=s=>parseFloat(s),same=(a,b)=>a===b||(!isNaN(num(a))&&!isNaN(num(b))&&/^[-\d.]+(px)?$/.test(String(a))&&Math.abs(num(a)-num(b))<=tol);
const map=new Map(F.items.map(i=>[i.key,i])),rows=[];let changed=0,collateral=0,missing=0;
for(const o of B.items){const n=map.get(o.key);if(!n){missing++;rows.push({kind:o.kind,label:o.label,note:"MISSING after (renamed or removed?)"});continue}
 const d=[];for(const k of Object.keys(o.look))if(!same(o.look[k],n.look[k])&&!/^transition/.test(k))d.push(`${k}: ${o.look[k]} -> ${n.look[k]}`);
 if(o.box.h!==n.box.h&&Math.abs(o.box.h-n.box.h)>tol)d.push(`box.h: ${o.box.h} -> ${n.box.h}`);
 const a11y=[];for(const k of ["name","tabbable"])if(o.a11y[k]&&!n.a11y[k])a11y.push("LOST "+k);
 if(d.length||a11y.length){changed++;const intended=!allow.length||allow.includes(o.kind);if(!intended)collateral++;rows.push({kind:o.kind,label:o.label,intended,d,a11y})}}
for(const r of rows){if(r.note){console.log(`? ${r.kind} "${r.label}": ${r.note}`);continue}console.log(`${r.intended?"~":"!"} ${r.kind} "${r.label}"${r.intended?"":"  COLLATERAL (not in --allow)"}`);r.d.slice(0,8).forEach(x=>console.log("    "+x));if(r.d.length>8)console.log(`    …${r.d.length-8} more`);r.a11y.forEach(x=>console.log("    a11y "+x))}
const tk=(x,k)=>x.tokens[k].slice(0,3).map(t=>t[0]).join(" ");for(const k of ["colors","radii","fontSizes","heights"])console.log(`tokens ${k.padEnd(9)} before: ${tk(B,k)}  |  after: ${tk(F,k)}`);
const hb=new Set(B.items.filter(i=>/^(button|input|select|tab)$/.test(i.kind)).map(i=>i.box.h)).size,hf=new Set(F.items.filter(i=>/^(button|input|select|tab)$/.test(i.kind)).map(i=>i.box.h)).size;
console.log(`control height variants: ${hb} -> ${hf}`);
const bad=rows.filter(r=>r.a11y&&r.a11y.length).length;console.log(`\n${changed} element look(s) changed, ${collateral} collateral, ${missing} missing, ${bad} a11y regression(s)`);process.exit(collateral||bad?1:0);
