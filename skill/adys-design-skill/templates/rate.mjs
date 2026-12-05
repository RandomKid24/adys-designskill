// rate.mjs: turn audit results + your eight 1-5 scores into the weighted self-rating (Awwwards weights: Design 40, Usability 30, Creativity 20, Content 10).
// Usage: node rate.mjs <audit report.json> --scores "visual=4,concept=4,type=4,motion=4,layout=4,craft=3,brand=5,content=4"  (1-5 each, see references/site-rating-rubric.md)
// The audit caps what you can claim: hard fails cap usability at 2; AI-tells >= 3 cap visual/concept at 3; WARN counts lower usability. You cannot score above evidence.
import fs from "fs";const A=process.argv.slice(2);
if(!A[0]||!A.includes("--scores")){console.log('usage: node rate.mjs report.json --scores "visual=4,concept=4,type=4,motion=4,layout=4,craft=3,brand=5,content=4"');process.exit(1)}
const rep=JSON.parse(fs.readFileSync(A[0])),sc=Object.fromEntries(A[A.indexOf("--scores")+1].split(",").map(x=>x.split("=")).map(([k,v])=>[k.trim(),+v]));
const K=["visual","concept","type","motion","layout","craft","brand","content"];for(const k of K)if(!(sc[k]>=1&&sc[k]<=5)){console.log("score "+k+" missing or outside 1-5");process.exit(1)}
const rs=rep.results||rep.checks||[],hard=rs.filter(r=>r.hard&&r.status==="fail").length,warn=rs.filter(r=>r.status==="warn").length,tells=rs.filter(r=>r.tell&&r.status==="warn").length;
const cap=[];let u=sc.craft;if(hard){u=Math.min(u,2);cap.push(`craft/usability capped at 2: ${hard} hard fail(s)`)}else if(warn>8){u=Math.min(u,3);cap.push(`usability capped at 3: ${warn} warnings`)}
let d=[sc.visual,sc.concept,sc.type],c=sc.concept;if(tells>=3){d=d.map(x=>Math.min(x,3));c=Math.min(c,3);cap.push(`design/creativity capped at 3: ${tells} AI-tells`)}
const avg=a=>a.reduce((s,x)=>s+x,0)/a.length,
 design=avg([...d,sc.layout,sc.brand]),usability=avg([u,sc.layout,sc.motion]),creativity=avg([c,sc.motion,sc.brand]),content=avg([sc.content,sc.type]);
const total=(design*.4+usability*.3+creativity*.2+content*.1)*2,plain=K.reduce((s,k)=>s+Math.min(sc[k],k==="craft"?u:5),0);
console.log(`design ${design.toFixed(1)}  usability ${usability.toFixed(1)}  creativity ${creativity.toFixed(1)}  content ${content.toFixed(1)}  (each /5)`);
console.log(`weighted Awwwards-style score: ${total.toFixed(1)} / 10   |   plain rubric: ${plain}/40`);cap.forEach(x=>console.log("cap: "+x));
console.log(`audit: ${rep.verdict||"?"}, ${hard} hard fail, ${warn} warn, ${tells} AI-tells. Self-scores are your judgment: name what you did NOT verify next to the number.`);
