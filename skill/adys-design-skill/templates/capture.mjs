// capture.mjs: frame-sequence verification for animated pages (stills are not enough; a page can look right frozen and be dead or janky live).
// Usage: node capture.mjs <url|file path> <outDir> [--timeline 300,1200,2400,4800,7000,9800] (intro/redirect pages: shots at those ms, external hand-off blocked, no scroll phase)
//        node capture.mjs <url|file path> <outDir> [--w 1440] [--h 900] [--steps 14] [--chrome "/path/to/chrome"]
// Needs playwright-core (npm i -D playwright-core) and an installed Chrome. Output: load-*.png (t=0.2..4s), idle check, scroll-*.png (real mouse wheel, so Lenis runs), report.json.
import {createRequire} from "module";import fs from "fs";import path from "path";
const A=process.argv.slice(2),url=A[0],out=A[1]?path.resolve(A[1]):A[1]; // out is resolved to an absolute path so shots never land in the project root
if(!url||!out){console.log("usage: node capture.mjs <url|file> <outDir> [--w N --h N --steps N --chrome PATH]");process.exit(1)}
const opt=(k,d)=>{const i=A.indexOf("--"+k);return i>0?A[i+1]:d};
const W=+opt("w",1440),H=+opt("h",900),STEPS=+opt("steps",14);
const chrome=opt("chrome",["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","/usr/bin/google-chrome","/usr/bin/chromium"].find(p=>fs.existsSync(p)));
let pw;for(const base of [process.cwd()+"/",process.env.PW_BASE||"/"]){try{pw=createRequire(base)("playwright-core");break}catch(e){}}
if(!pw){console.log("playwright-core not found: run `npm i -D playwright-core` in your project");process.exit(1)}
fs.mkdirSync(out,{recursive:true});
const target=/^https?:|^file:/.test(url)?url:"file://"+path.resolve(url);
const b=await pw.chromium.launch({executablePath:chrome,args:["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
const p=await b.newPage({viewport:{width:W,height:H}});const errs=[],rep={url:target,w:W,h:H};
p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});
const t0=Date.now();
const TL=opt("timeline","");
if(TL){const o=new URL(target).origin;await p.route("**/*",r=>{const q=r.request();if(q.isNavigationRequest()&&!q.frame().parentFrame()&&new URL(q.url()).origin!==o&&!/^file:/.test(target)){(rep.blockedRedirect=rep.blockedRedirect||[]).push({url:q.url(),atMs:Date.now()-t0});return r.abort()}r.continue()})}
await p.goto(target,{waitUntil:"commit"});
if(TL){rep.timeline=[];for(const t of TL.split(",").map(Number)){const w=t-(Date.now()-t0);if(w>0)await p.waitForTimeout(w);const f=`${out}/t-${String(t).padStart(5,"0")}ms.png`;await p.screenshot({path:f});rep.timeline.push(f)}rep.errors=errs;fs.writeFileSync(out+"/report.json",JSON.stringify(rep,null,1));console.log(JSON.stringify(rep));await b.close();process.exit(0)}
// 1. load choreography: frames while the intro plays
let i=0;for(const t of [200,600,1000,1500,2200,3000,4200]){const w=t-(Date.now()-t0);if(w>0)await p.waitForTimeout(w);await p.screenshot({path:`${out}/load-${String(i++).padStart(2,"0")}-${t}ms.png`})}
// 2. idle liveliness: two frames 700ms apart with no input. identical = the hero is dead.
const a=await p.screenshot(),_=await p.waitForTimeout(700),c=await p.screenshot();rep.idleFramesIdentical=a.equals(c);
// 3. scroll with the real wheel (Lenis listens to wheel), a screenshot after each step has settled
rep.pageHeight=await p.evaluate(()=>document.documentElement.scrollHeight);await p.mouse.move(W/2,H/2);
const per=Math.max(200,Math.round((rep.pageHeight-H)/STEPS));const ys=[];
for(let s=0;s<STEPS;s++){await p.mouse.wheel(0,per);await p.waitForTimeout(1300);ys.push(await p.evaluate(()=>Math.round(scrollY)));await p.screenshot({path:`${out}/scroll-${String(s).padStart(2,"0")}.png`})}
rep.scrollY=ys;rep.scrolledTo=ys.at(-1);
// 4. overflow, console, GL
rep.hOverflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
rep.canvases=await p.evaluate(()=>[...document.querySelectorAll("canvas")].map(c=>({w:c.width,h:c.height,hidden:c.parentNode.classList.contains("no-gl")})));
rep.errors=errs;fs.writeFileSync(out+"/report.json",JSON.stringify(rep,null,1));console.log(JSON.stringify(rep));await b.close();
