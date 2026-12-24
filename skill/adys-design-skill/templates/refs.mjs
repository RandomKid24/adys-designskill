// refs.mjs: open reference sites AND inspiration galleries (Dribbble, Behance, Mobbin, Refero, Awwwards...) properly, and write a SOURCE LOG that says what was really seen.
// Why: a snippet or a blocked page is not research, and a Dribbble shot is a concept picture, not a shipped product. This tool never rates anything; it records evidence and refuses to call a blocked page "viewed".
// Usage: PW_BASE=<dir with node_modules>/ node refs.mjs <absolute outDir> [--url <u> ...] [--dribbble "<query>"] [--behance "<query>"] [--n 6] [--min-shipped 4] [--w 1440]
//   Works for any project type (landing, SaaS, shop, app, docs, mobile web, editorial): --url takes any site, shipped products come from the client's own industry.
//   --url can repeat. --dribbble/--behance open the search page, then the top --n shot/project pages.
// Output: <outDir>/refs.json, <outDir>/source-log.md (table for the brief) and screenshots. Status per source: verified | login-wall | blocked | http-error | timeout | error.
// Kinds: shipped (a real product or site people use), gallery (a curated library of shipped UI: Mobbin, Refero, Awwwards), concept (Dribbble, Behance, Pinterest: designer concept shots, no real data, no real states).
// Needs playwright-core + Chrome like capture.mjs.
import {createRequire} from "module";import fs from "fs";import path from "path";
const A=process.argv.slice(2),out=A[0]&&!A[0].startsWith("--")?path.resolve(A[0]):null;
const all=k=>A.reduce((r,x,i)=>x==="--"+k&&A[i+1]?[...r,A[i+1]]:r,[]),one=(k,d)=>all(k)[0]||d;
if(!out){console.log('usage: node refs.mjs <absolute outDir> [--url U ...] [--dribbble "dashboard"] [--behance "dashboard"] [--n 6] [--mode U|P]');process.exit(1)}
const MODE=one("mode","U"),N=+one("n",6),W=+one("w",1440),H=900;
const chrome=one("chrome",["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","/usr/bin/google-chrome","/usr/bin/chromium"].find(p=>fs.existsSync(p)));
let pw;for(const b of [process.cwd()+"/",process.env.PW_BASE||"/"]){try{pw=createRequire(b)("playwright-core");break}catch(e){}}
if(!pw){console.log("playwright-core not found: set PW_BASE or `npm i -D playwright-core`");process.exit(1)}
fs.mkdirSync(out,{recursive:true});
const CONCEPT=/(^|\.)(dribbble|behance|pinterest|muz|designspiration|cargo|fiverr)\./i,GALLERY=/(^|\.)(mobbin|refero|pageflows|screenlane|godly|recent|land-book|lapa|lapa\.ninja|awwwards|component\.gallery|designsystems|savee|siteinspire|httpster|saaslandingpage|saasframe|collectui|uibowl)\b/i;
const kindOf=u=>{try{const h=new URL(u).hostname;return CONCEPT.test(h)?"concept":GALLERY.test(h)?"gallery":"shipped"}catch(e){return"shipped"}};
const WALL=/just a moment|verify you are human|checking your browser|attention required|access denied|are you a robot|captcha|request blocked|unusual traffic/i;
const b=await pw.chromium.launch({executablePath:chrome});
const ctx=await b.newContext({viewport:{width:W,height:H},locale:"en-US"});
const rows=[];let k=0;
async function open(url,label,opts={}){
 const id=String(++k).padStart(2,"0"),row={id,label:label||new URL(url).hostname,url,kind:kindOf(url),status:"error",viewed:[],note:"",title:"",http:null};
 const p=await ctx.newPage();
 try{
  const r=await p.goto(url,{waitUntil:"domcontentloaded",timeout:30000});row.http=r?r.status():null;
  await p.waitForTimeout(opts.wait||3500);row.title=(await p.title()).slice(0,100);row.final=p.url();
  const text=(await p.evaluate(()=>document.body?document.body.innerText.slice(0,3000):"")).replace(/\s+/g," ");
  const wall=WALL.test(row.title+" "+text.slice(0,600));
  const modal=await p.evaluate(()=>{const m=[...document.querySelectorAll("[role=dialog],[class*=modal],[class*=Modal],[class*=paywall],[class*=signup],[class*=login]")].find(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return cs.display!=="none"&&cs.visibility!=="hidden"&&r.width>innerWidth*.35&&r.height>innerHeight*.35});return m?(m.innerText||"").slice(0,160).replace(/\s+/g," "):""});
  if(row.http>=400||wall){row.status=wall?"blocked":"http-error";row.note=wall?"bot wall ("+row.title+"). UNRATEABLE: do not score from snippets.":"HTTP "+row.http+". UNRATEABLE."}
  else if(modal&&/log ?in|sign ?(in|up)|create (an )?account|subscribe/i.test(modal)){row.status="login-wall";row.note="a login/signup modal covers the content: only what is visible behind it counts as viewed"}
  else row.status="verified";
  const shot=async(n)=>{const f=`${id}-${n}.png`;await p.screenshot({path:path.join(out,f)});row.viewed.push(f)};
  if(row.status!=="blocked"&&row.status!=="http-error"){await shot("hero");
   if(!opts.single){const total=await p.evaluate(()=>document.documentElement.scrollHeight);row.pageHeightPx=total;
    for(const [i,f] of [[1,.3],[2,.6],[3,.9]]){if(total<H*1.6)break;await p.mouse.move(W/2,H/2);await p.evaluate(y=>scrollTo(0,y),Math.round((total-H)*f));await p.waitForTimeout(1200);await shot("scroll"+i)}}}
  if(opts.links){row.links=await p.evaluate(([re,n])=>{const seen=new Set(),o=[];for(const a of document.querySelectorAll("a[href]")){const h=a.href.split("?")[0];if(new RegExp(re).test(h)&&!seen.has(h)){seen.add(h);o.push(h)}if(o.length>=n)break}return o},[opts.links,N])}
  if(row.kind==="concept")row.note=(row.note?row.note+" ":"")+"CONCEPT SHOT: visual direction only. No real data, states, load or edge cases. Never evidence for usability, density, IA, chart choices or flows.";
  if(row.kind==="gallery"&&!row.note)row.note="gallery of shipped UI: open the real product behind a screenshot before citing it";
 }catch(e){row.status=/Timeout/i.test(e.message)?"timeout":"error";row.note=e.message.split("\n")[0].slice(0,140)+(/ERR_HTTP_RESPONSE_CODE_FAILURE|403/i.test(e.message)?" (the site refuses automated browsers: UNRATEABLE)":"")}
 await p.close();rows.push(row);console.log(`[${row.status.padEnd(10)}] ${row.kind.padEnd(7)} ${row.label}  ${row.viewed.length} frames  ${row.note.slice(0,90)}`);return row}
for(const u of all("url"))await open(u);
for(const [flag,base,re] of [["dribbble","https://dribbble.com/search/","dribbble\\.com/shots/\\d+"],["behance","https://www.behance.net/search/projects?search=","behance\\.net/gallery/\\d+"]])
 for(const q of all(flag)){const list=await open(base+encodeURIComponent(q),`${flag} search "${q}"`,{single:true,links:re});
  if(list.status==="verified"||list.status==="login-wall")for(const u of (list.links||[]).slice(0,N))await open(u,`${flag} shot`,{single:true,wait:2500})}
// summary + mix rule
const ver=rows.filter(r=>r.status==="verified"||r.status==="login-wall");const by=kd=>ver.filter(r=>r.kind===kd).length;
const sum={shippedVerified:by("shipped"),galleryVerified:by("gallery"),conceptVerified:by("concept"),blockedOrFailed:rows.filter(r=>!["verified","login-wall"].includes(r.status)).map(r=>r.label+" ("+r.status+")")};
const warn=[],MIN=+one("min-shipped",4);if(sum.shippedVerified<MIN)warn.push(`needs >= ${MIN} verified SHIPPED products or sites (the real thing people use); you have ${sum.shippedVerified}. Concept shots and galleries do not count.`);if(sum.conceptVerified>sum.shippedVerified)warn.push("concept shots outnumber shipped products: decisions would rest on pictures")
fs.writeFileSync(path.join(out,"refs.json"),JSON.stringify({mode:MODE,rows,summary:sum,warnings:warn},null,1));
const md=["# Source log","","| # | Source | Kind | Status | Frames viewed | Note |","|---|---|---|---|---|---|",...rows.map(r=>`| ${r.id} | ${r.label} ${r.url?`(${r.url.slice(0,70)})`:""} | ${r.kind} | ${r.status} | ${r.viewed.length} | ${r.note||""} |`),"",`Verified shipped: ${sum.shippedVerified}, gallery: ${sum.galleryVerified}, concept: ${sum.conceptVerified}. Blocked or failed: ${sum.blockedOrFailed.join(", ")||"none"}.`,...warn.map(w=>"WARNING: "+w),"","Rate only rows with status verified. Quote this table in the research gate; a source missing here was not checked."].join("\n");
fs.writeFileSync(path.join(out,"source-log.md"),md);
console.log("\n"+JSON.stringify(sum));warn.forEach(w=>console.log("WARNING: "+w));console.log("source log: "+path.join(out,"source-log.md"));
await b.close();
