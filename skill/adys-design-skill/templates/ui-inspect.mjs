// ui-inspect.mjs: inventory the UI components of an existing page/app BEFORE you edit them, and again AFTER (then run ui-diff.mjs).
// Usage: node ui-inspect.mjs <url|file> --out /abs/dir [--name before] [--scope "css selector"] [--states] [--w 1440] [--cookie "k=v"] [--chrome PATH]
// Finds buttons, inputs, selects, textareas, tabs, dialogs, tables, cards, badges, links; records computed look + box + screenshot per element (deduped by look),
// token candidates (colours, radii, font sizes, control heights, shadows with counts) and, with --states, the hover/focus/active/disabled deltas.
// Output: <out>/<name>.json, <out>/<name>/NN-kind-label.png, and a printed summary. Needs playwright-core (PW_BASE=/dir/with/node_modules/).
import {createRequire} from "module";import fs from "fs";import path from "path";
const A=process.argv.slice(2),input=A[0],opt=(k,d)=>{const i=A.indexOf("--"+k);return i>0?A[i+1]:d};
if(!input||!opt("out")){console.log('usage: node ui-inspect.mjs <url|file> --out /abs/dir [--name before] [--scope ".sel"] [--states] [--w 1440]');process.exit(1)}
const OUT=path.resolve(opt("out")),NAME=opt("name","inspect"),SCOPE=opt("scope",""),STATES=A.includes("--states"),W=+opt("w",1440);
const chrome=opt("chrome",["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","/usr/bin/google-chrome","/usr/bin/chromium"].find(p=>fs.existsSync(p)));
let pw;for(const base of [process.cwd()+"/",process.env.PW_BASE||"/"]){try{pw=createRequire(base)("playwright-core");break}catch(e){}}
if(!pw){console.log("playwright-core not found: set PW_BASE=/dir/containing/node_modules/");process.exit(1)}
fs.mkdirSync(OUT+"/"+NAME,{recursive:true});
const target=/^https?:|^file:/.test(input)?input:"file://"+path.resolve(input);
const b=await pw.chromium.launch({executablePath:chrome});const ctx=await b.newContext({viewport:{width:W,height:900}});
if(opt("cookie")){const [k,...v]=opt("cookie").split("=");await ctx.addCookies([{name:k,value:v.join("="),url:target}])}
const p=await ctx.newPage();await p.goto(target,{waitUntil:"load",timeout:60000}).catch(()=>{});await p.waitForTimeout(1500);
const KINDS={button:'button,[role=button],input[type=button],input[type=submit],a[class*=btn],a[class*=button]',input:'input:not([type=hidden]):not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]),textarea',select:'select,[role=combobox],[role=listbox]',check:'input[type=checkbox],input[type=radio],[role=switch],[role=checkbox],[role=radio]',tab:'[role=tab]',dialog:'dialog,[role=dialog],[role=alertdialog],[class*=modal],[class*=drawer]',table:'table,[role=table],[role=grid]',card:'article,[class*=card],[class*=panel],[class*=tile]',badge:'[class*=badge],[class*=chip],[class*=tag],[class*=pill],[class*=status]',nav:'nav a,[role=menuitem],[role=navigation] a',link:'main a:not([class*=btn]):not([class*=button])'};
const PROPS=["color","backgroundColor","backgroundImage","borderTopColor","borderTopWidth","borderTopStyle","borderRadius","boxShadow","fontFamily","fontSize","fontWeight","letterSpacing","lineHeight","textTransform","paddingTop","paddingRight","paddingBottom","paddingLeft","height","width","minHeight","gap","opacity","cursor","transitionProperty","transitionDuration","transitionTimingFunction","outlineStyle","outlineColor","outlineWidth","outlineOffset","textDecorationLine","transform"];
const data=await p.evaluate(({KINDS,PROPS,SCOPE})=>{
 const root=SCOPE?[...document.querySelectorAll(SCOPE)]:[document.body],inScope=e=>root.some(r=>r===e||r.contains(e)),vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>3&&r.height>3&&c.visibility!=="hidden"&&c.display!=="none"};
 const path=e=>{const a=[];for(let n=e;n&&n!==document.body&&a.length<4;n=n.parentElement)a.unshift(n.tagName.toLowerCase()+(n.id?"#"+n.id:n.classList.length?"."+[...n.classList].slice(0,2).join("."):""));return a.join(">")};
 const label=e=>(e.getAttribute("aria-label")||e.value&&e.type!=="password"&&String(e.value).slice(0,20)||e.placeholder||e.textContent||e.name||e.id||"").replace(/\s+/g," ").trim().slice(0,28);
 const out=[],tok={colors:{},radii:{},fontSizes:{},heights:{},shadows:{},fonts:{},spacing:{}},seen=new Set(),bump=(o,k)=>{if(k&&k!=="none"&&k!=="0px"&&k!=="normal")o[k]=(o[k]||0)+1};
 let id=0;
 for(const [kind,sel] of Object.entries(KINDS)){let n=0;for(const e of document.querySelectorAll(sel)){if(!inScope(e)||!vis(e)||n>=14)continue;const c=getComputedStyle(e),look={};PROPS.forEach(p=>look[p]=c[p]);
   const sig=kind+JSON.stringify(look);if(seen.has(sig))continue;seen.add(sig);n++;e.setAttribute("data-ui-i",String(++id));const r=e.getBoundingClientRect();
   out.push({id,kind,key:kind+"|"+label(e)+"|"+n,label:label(e),path:path(e),tag:e.tagName.toLowerCase(),role:e.getAttribute("role"),box:{w:Math.round(r.width),h:Math.round(r.height)},look,
     a11y:{name:!!(e.getAttribute("aria-label")||e.labels&&e.labels.length||e.textContent.trim()||e.getAttribute("title")),tabbable:e.tabIndex>=0,disabled:!!e.disabled||e.getAttribute("aria-disabled")==="true"}});
   bump(tok.colors,look.color);bump(tok.colors,look.backgroundColor);bump(tok.colors,look.borderTopColor);bump(tok.radii,look.borderRadius);bump(tok.fontSizes,look.fontSize);bump(tok.shadows,look.boxShadow);bump(tok.fonts,look.fontFamily.split(",")[0].trim());
   if(/^(button|input|select|tab|badge)$/.test(kind))bump(tok.heights,Math.round(r.height)+"px");["paddingTop","paddingLeft","gap"].forEach(k=>bump(tok.spacing,look[k]))}}
 const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,10);
 // CSS custom properties on :root = the existing token layer (edit these first)
 const vars={};for(const s of document.styleSheets){try{for(const r of s.cssRules)if(r.selectorText===":root"||r.selectorText==="html")for(const n of r.style)if(n.startsWith("--"))vars[n]=r.style.getPropertyValue(n).trim()}catch(e){}}
 const stack={tailwind:!!document.querySelector('[class*="bg-"],[class*="px-"],[class*="text-sm"]'),react:!!document.querySelector("[data-reactroot],#root,#__next"),next:!!document.getElementById("__next")||!!window.__NEXT_DATA__,vue:!!document.querySelector("[data-v-app],#app[data-v-app]")};
 return{items:out,tokens:Object.fromEntries(Object.entries(tok).map(([k,v])=>[k,top(v)])),cssVars:vars,stack}},{KINDS,PROPS,SCOPE});
// element screenshots (+ optional state deltas)
const L=s=>s.replace(/[^a-z0-9]+/g,"-").slice(0,20);let n=0;const T0=Date.now(),sc={};
for(const it of data.items){const h=p.locator(`[data-ui-i="${it.id}"]`).first();try{await h.scrollIntoViewIfNeeded({timeout:800});const f=`${NAME}/${String(++n).padStart(2,"0")}-${it.kind}-${L(it.label)}.png`;await h.screenshot({path:OUT+"/"+f,timeout:1500});it.shot=f}catch(e){}
 sc[it.kind]=(sc[it.kind]||0)+1;if(STATES&&sc[it.kind]<=4&&Date.now()-T0<60000&&/^(button|input|select|tab|link|nav|badge|check)$/.test(it.kind)&&!it.a11y.disabled){const base=await h.evaluate((e,P)=>{const c=getComputedStyle(e),o={};P.forEach(k=>o[k]=c[k]);return o},PROPS).catch(()=>null);if(!base)continue;it.states={};
  const delta=async nm=>{const now=await h.evaluate((e,P)=>{const c=getComputedStyle(e),o={};P.forEach(k=>o[k]=c[k]);return o},PROPS);const d={};for(const k of PROPS)if(now[k]!==base[k]&&!/^transition/.test(k))d[k]=base[k]+" -> "+now[k];it.states[nm]=Object.keys(d).length?d:"NO CHANGE";if(Object.keys(d).length){const f=`${NAME}/${String(n).padStart(2,"0")}-${it.kind}-${L(it.label)}-${nm}.png`;await h.screenshot({path:OUT+"/"+f,timeout:3000}).catch(()=>{});it.states[nm+"Shot"]=f}};
  try{await h.hover({timeout:800});await p.waitForTimeout(250);await delta("hover");await p.mouse.move(0,0);await p.keyboard.press("Tab");await h.focus({timeout:800});await p.waitForTimeout(150);await delta("focus");await h.evaluate(e=>e.blur())}catch(e){}}}
data.meta={url:target,w:W,name:NAME,scope:SCOPE||null,at:new Date().toISOString()};
fs.writeFileSync(`${OUT}/${NAME}.json`,JSON.stringify(data,null,1));
const by={};data.items.forEach(i=>by[i.kind]=(by[i.kind]||0)+1);
console.log(`UI INVENTORY ${target}${SCOPE?"  scope "+SCOPE:""}\nstack: ${Object.entries(data.stack).filter(x=>x[1]).map(x=>x[0]).join(", ")||"plain HTML/CSS"}   :root custom properties: ${Object.keys(data.cssVars).length}\nlooks found: ${Object.entries(by).map(([k,v])=>k+" "+v).join(" · ")}`);
for(const [k,v] of Object.entries(data.tokens))console.log(`  ${k.padEnd(10)} ${v.slice(0,6).map(x=>x[0]+"×"+x[1]).join("  ")}`);
const nostate=data.items.filter(i=>i.states&&(i.states.hover==="NO CHANGE"||i.states.focus==="NO CHANGE"));if(STATES)console.log(`  states: ${nostate.length} control(s) with no hover or no focus change: ${nostate.slice(0,6).map(i=>i.kind+":"+i.label).join(", ")}`);
const hs=[...new Set(data.items.filter(i=>/^(button|input|select|tab)$/.test(i.kind)).map(i=>i.box.h))];console.log(`  control heights in use: ${hs.sort((a,b)=>a-b).join(", ")}px ${hs.length>3?"(more than 3 heights: inconsistent)":""}`);
console.log(`saved ${OUT}/${NAME}.json  (${data.items.length} elements, shots in ${OUT}/${NAME}/)`);await b.close();
