// probe-motion.mjs: RECORD how an element really moves on a live reference site (CSS reading cannot see JS-driven motion: GSAP, Framer, Lenis).
// Usage:
//   node probe-motion.mjs <url> "<css selector>" --mode load   [--ms 4500] [--max 40]   # entrance timing from navigation start
//   node probe-motion.mjs <url> "<css selector>" --mode scroll [--px 2400] [--max 12]   # scroll-linked movement, parallax ratio
// Prints, per element: delay, duration, delta, ease name (best fit), and for scroll: speed ratio vs the page (1 = locked, .8 = slower).
// For `load`: elements are sampled every frame from the first paint; stagger = mean gap between element start times.
// Needs playwright-core + Chrome like capture.mjs. Cookie walls: pass --click "<selector>" to dismiss one first.
import {createRequire} from "module";import fs from "fs";
const A=process.argv.slice(2),url=A[0],sel=A[1];
if(!url||!sel){console.log('usage: node probe-motion.mjs <url> "<selector>" --mode load|scroll [--ms N --px N --max N --click SEL]');process.exit(1)}
const opt=(k,d)=>{const i=A.indexOf("--"+k);return i>0?A[i+1]:d},mode=opt("mode","load"),MS=+opt("ms",4500),PX=+opt("px",2400),MAX=+opt("max",30);
const chrome=opt("chrome",["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","/usr/bin/google-chrome","/usr/bin/chromium"].find(p=>fs.existsSync(p)));
let pw;for(const base of [process.cwd()+"/",process.env.PW_BASE||"/"]){try{pw=createRequire(base)("playwright-core");break}catch(e){}}
if(!pw){console.log("playwright-core not found: npm i -D playwright-core");process.exit(1)}
const b=await pw.chromium.launch({executablePath:chrome});
const p=await b.newPage({viewport:{width:1440,height:900}});
// sampler injected before any page script runs
await p.addInitScript(({sel,max})=>{
 window.__rec={t0:performance.now(),rows:[],go:true};
 const parse=m=>{if(!m||m==="none")return{tx:0,ty:0,sc:1};const v=m.match(/matrix(3d)?\(([^)]+)\)/);if(!v)return{tx:0,ty:0,sc:1};const n=v[2].split(",").map(Number);return v[1]?{tx:n[12],ty:n[13],sc:n[0]}:{tx:n[4],ty:n[5],sc:n[0]}};
 const tick=()=>{if(!window.__rec.go)return;const t=performance.now()-window.__rec.t0;
  const els=[...document.querySelectorAll(sel)].slice(0,max);
  els.forEach((e,i)=>{const cs=getComputedStyle(e),r=e.getBoundingClientRect(),m=parse(cs.transform);
   (window.__rec.rows[i]=window.__rec.rows[i]||[]).push([Math.round(t),+m.tx.toFixed(2),+m.ty.toFixed(2),+m.sc.toFixed(4),+cs.opacity,cs.clipPath==="none"?"":cs.clipPath,Math.round(r.top+scrollY),Math.round(scrollY)])});
  requestAnimationFrame(tick)};
 requestAnimationFrame(tick)},{sel,max:MAX});
await p.goto(url,{waitUntil:"commit"});
const click=opt("click",null);
if(mode==="load"){await p.waitForTimeout(MS)}
else{await p.waitForTimeout(3500);if(click){try{await p.click(click,{timeout:2000})}catch(e){}}await p.waitForTimeout(800);await p.mouse.move(720,450);
 const steps=Math.round(PX/120);for(let i=0;i<steps;i++){await p.mouse.wheel(0,120);await p.waitForTimeout(60)}await p.waitForTimeout(1500)}
const rows=await p.evaluate(()=>{window.__rec.go=false;return window.__rec.rows});await b.close();
// ---- analysis ----
const E={linear:x=>x,"power2.out":x=>1-(1-x)**2,"power3.out":x=>1-(1-x)**3,"power4.out":x=>1-(1-x)**4,"expo.out":x=>x>=1?1:1-2**(-10*x),"power2.inOut":x=>x<.5?2*x*x:1-(-2*x+2)**2/2,"power4.inOut":x=>x<.5?8*x**4:1-(-2*x+2)**4/2,"expo.inOut":x=>x<=0?0:x>=1?1:x<.5?2**(20*x-10)/2:(2-2**(-20*x+10))/2};
const fit=(ts,vs)=>{const v0=vs[0],v1=vs.at(-1),d=v1-v0;if(Math.abs(d)<1e-6)return null;const t0=ts[0],T=ts.at(-1)-t0;let best=["?",1e9];
 for(const[k,f]of Object.entries(E)){let s=0;ts.forEach((t,i)=>{const e=f((t-t0)/T),a=(vs[i]-v0)/d;s+=(e-a)**2});s=Math.sqrt(s/ts.length);if(s<best[1])best=[k,s]}return best};
const out=[];
rows.forEach((r,i)=>{if(!r||r.length<5)return;
 if(mode==="load"){
  // property that changes most, relative to its range
  const props=[["x",1,2],["y",2,2],["scale",3,.05],["opacity",4,.05]];let pick=null;
  for(const[n,ix,eps]of props){const vs=r.map(q=>q[ix]),mn=Math.min(...vs),mx=Math.max(...vs);if(mx-mn>eps&&(!pick||(mx-mn)/(eps||1)>pick.rng))pick={n,ix,rng:(mx-mn)/eps}}
  const clip=[...new Set(r.map(q=>q[5]))].length>2;
  if(!pick&&!clip)return;
  const ix=pick?pick.ix:0;const vs=r.map(q=>q[ix]);const v0=vs[0],vN=vs.at(-1),tol=Math.abs(vN-v0)*.02+1e-4;
  const s=r.findIndex(q=>Math.abs(q[ix]-v0)>tol),e=r.findIndex((q,k)=>k>s&&Math.abs(q[ix]-vN)<=tol);
  if(s<0)return;const seg=r.slice(s-1<0?0:s-1,(e<0?r.length-1:e)+1);const ts=seg.map(q=>q[0]),vv=seg.map(q=>q[ix]);const f=fit(ts,vv);
  out.push({i,prop:pick?pick.n:"clip-path",from:+v0.toFixed(2),to:+vN.toFixed(2),startMs:ts[0],durMs:ts.at(-1)-ts[0],ease:f?f[0]:"?",rmse:f?+f[1].toFixed(3):null,clip:clip?r.find(q=>q[5])?.[5]:undefined})}
 else{
  const ys=r.map(q=>q[7]),tops=r.map(q=>q[6]-q[7]);// element top in viewport vs scrollY
  const n=ys.length,my=ys.reduce((a,b)=>a+b)/n,mt=tops.reduce((a,b)=>a+b)/n;let nu=0,de=0;for(let k=0;k<n;k++){nu+=(ys[k]-my)*(tops[k]-mt);de+=(ys[k]-my)**2}
  const slope=de?nu/de:0;out.push({i,scrollRange:[ys[0],ys.at(-1)],speedVsPage:+(-slope).toFixed(3),note:"1 = moves with the page; <1 lags (parallax); >1 outruns it; element top uses getBoundingClientRect incl. transforms"})}
});
if(mode==="load"){const st=out.map(o=>o.startMs).sort((a,b)=>a-b);const gaps=st.slice(1).map((v,k)=>v-st[k]).filter(g=>g>0);out.summary={elements:out.length,staggerMs:gaps.length?Math.round(gaps.reduce((a,b)=>a+b)/gaps.length):0,firstStartMs:st[0],medianDurMs:out.map(o=>o.durMs).sort((a,b)=>a-b)[Math.floor(out.length/2)]}}
console.log(JSON.stringify({url,sel,mode,summary:out.summary,note:"durMs = time to reach 98% of the travel; ease is a best fit over that window (approximate)",items:out.slice(0,12)},null,1));
