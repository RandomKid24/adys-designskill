#!/usr/bin/env node
// Palette from one seed hue, built in OKLCH, contrast-checked. No deps.
// node palette.mjs --hue 25 [--mood calm|loud|technical] [--dark-hue 260]
// Prints CSS variables + WCAG ratios. Pick the mood, then hand-tune; never ship raw output blindly.
const a=Object.fromEntries(process.argv.slice(2).reduce((r,v,i,x)=>v.startsWith("--")?[...r,[v.slice(2),x[i+1]]]:r,[]));
const H=+(a.hue??25),mood=a.mood||"calm",DH=+(a["dark-hue"]??H);
const M={calm:{n:.008,ac:.17},loud:{n:.012,ac:.24},technical:{n:.006,ac:.15}}[mood]||{n:.008,ac:.17};
const lin=c=>c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055;
function hex(L,C,h){h*=Math.PI/180;const A=C*Math.cos(h),B=C*Math.sin(h);
 const l=(L+.3963377774*A+.2158037573*B)**3,m=(L-.1055613458*A-.0638541728*B)**3,s=(L-.0894841775*A-1.291485548*B)**3;
 const rgb=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(c=>Math.min(1,Math.max(0,lin(c))));
 return"#"+rgb.map(c=>Math.round(c*255).toString(16).padStart(2,"0")).join("")}
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(x,y)=>{const p=lum(x),q=lum(y);return(Math.max(p,q)+.05)/(Math.min(p,q)+.05)};
const T={
 paper:hex(.972,M.n,H),paper2:hex(.94,M.n*1.4,H),line:hex(.86,M.n*1.6,H),
 mute:hex(.47,M.n*2,H),ink:hex(.17,M.n*2.5,H),
 accent:hex(.52,M.ac,H),accentSoft:hex(.9,M.ac*.3,H),
 dk:hex(.16,M.n*3,DH),dk2:hex(.21,M.n*3,DH),dkMute:hex(.72,M.n*2,DH),dkAccent:hex(.78,M.ac*.85,H)};
console.log(":root{"+Object.entries(T).map(([k,v])=>`--${k.replace(/[A-Z]/g,c=>"-"+c.toLowerCase())}:${v}`).join(";")+"}");
const P=[["ink on paper",T.ink,T.paper,7],["mute on paper",T.mute,T.paper,4.5],["accent on paper",T.accent,T.paper,4.5],["paper on accent",T.paper,T.accent,4.5],["ink on accent-soft",T.ink,T.accentSoft,7],["paper on dk",T.paper,T.dk,7],["dk-mute on dk",T.dkMute,T.dk,4.5],["dk-accent on dk",T.dkAccent,T.dk,4.5]];
let bad=0;for(const[n,f,b,min]of P){const r=cr(f,b),ok=r>=min;if(!ok)bad++;console.log(`${ok?"ok  ":"LOW "} ${r.toFixed(2).padStart(5)}:1  ${n} (need ${min})`)}
console.log(bad?`${bad} pair(s) low: nudge L of the accent or mute, rerun`:"all pairs pass");
