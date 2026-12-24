// detect.mjs: find out WHAT is being made before designing anything. Reads the request text and the project folder, prints a ranked guess with evidence.
// Usage: node detect.mjs [dir] [--ask "<the user's request in their words>"]      (no Playwright needed)
// It never decides alone: output = guessed type(s), stack, UI parts already in the code, brand sources found, and what you must still ask. Type table: references/project-types.md.
import fs from "fs";import path from "path";
const A=process.argv.slice(2),dir=path.resolve(A[0]&&!A[0].startsWith("--")?A[0]:"."),ask=(A.includes("--ask")?A[A.indexOf("--ask")+1]:"")||"";
const SKIP=/^(node_modules|\.git|dist|build|\.next|\.nuxt|out|coverage|vendor|\.venv|venv|__pycache__|\.cache|\.turbo)$/,EXT=/\.(html?|jsx?|tsx?|vue|svelte|astro|mdx?|css|scss|php|erb|twig|liquid|dart|swift|kt)$/;
const files=[];(function walk(d,n){if(n>6||files.length>1500)return;let es;try{es=fs.readdirSync(d,{withFileTypes:true})}catch(e){return}for(const e of es){if(SKIP.test(e.name))continue;const p=path.join(d,e.name);if(e.isDirectory())walk(p,n+1);else if(EXT.test(e.name))files.push(p)}})(dir,0);
let pkg={};try{pkg=JSON.parse(fs.readFileSync(path.join(dir,"package.json"),"utf8"))}catch(e){}
const deps={...pkg.dependencies,...pkg.devDependencies},has=n=>Object.keys(deps).some(k=>k===n||k.startsWith(n)),exists=f=>fs.existsSync(path.join(dir,f));
const stack=[["next","Next.js"],["react","React"],["vue","Vue"],["nuxt","Nuxt"],["svelte","Svelte"],["astro","Astro"],["@angular/core","Angular"],["tailwindcss","Tailwind"],["@radix-ui","Radix"],["@mui/","MUI"],["antd","Ant Design"],["@chakra-ui","Chakra"],["bootstrap","Bootstrap"],["framer-motion","Framer Motion"],["gsap","GSAP"],["three","three.js"]].filter(([k])=>has(k)).map(x=>x[1]);
if(exists("components.json"))stack.push("shadcn/ui");if(exists("pubspec.yaml"))stack.push("Flutter/Dart");if(!Object.keys(deps).length&&files.some(f=>/\.html?$/.test(f)))stack.push("plain HTML/CSS");
let blob="";const per={};for(const f of files){let t="";try{const st=fs.statSync(f);if(st.size>250000)continue;t=fs.readFileSync(f,"utf8")}catch(e){continue}blob+="\n"+t;per[f]=t}
const rel=f=>path.relative(dir,f),count=re=>(blob.match(re)||[]).length;
const parts={charts:count(/recharts|chart\.js|echarts|apexcharts|victory|nivo|d3-|from ["']d3|<canvas|highcharts|<svg[^>]*viewBox/gi),
 tables:count(/<table|DataGrid|useReactTable|tanstack\/react-table|ag-grid|<Table\b|<thead/gi),forms:count(/<form|<input|<select|useForm|react-hook-form|formik/gi),
 dialogs:count(/<dialog|\bModal\b|\bDialog\b|role=["']dialog/gi),navigation:count(/<nav|sidebar|<aside|breadcrumb|navbar/gi),
 auth:count(/login|sign.?in|password|forgot/gi),commerce:count(/add.to.cart|checkout|\bcart\b|\bprice\b|\bsku\b|stripe/gi),
 richText:count(/contenteditable|tiptap|quill|lexical|ckeditor|slate-react|prosemirror/gi),markdownDocs:files.filter(f=>/\.mdx?$/.test(f)).length,
 hero:count(/hero|scrolltrigger|lenis|parallax|marquee/gi),pricing:count(/pricing|per month|\/mo\b|free trial|get started/gi),kpis:count(/kpi|metric|revenue|conversion|\bstats?\b/gi),
 mobileViews:count(/BottomNavigation|TabBar|Scaffold|UINavigationController|SafeArea|bottom-nav/gi)};
const routes=files.map(rel).filter(f=>/(^|\/)(app|pages|routes|screens|views)\//.test(f)).length;
// request words
const q=ask.toLowerCase(),W=(re)=>re.test(q)?3:0;
const score={
 "landing / campaign page":W(/landing|campaign|hero|launch page|splash|intro|microsite/)+(parts.hero>6?2:0)+(parts.pricing>4&&!parts.tables?1:0),
 "portfolio":W(/portfolio|case stud|my work|agency site/),
 "editorial / content / docs":W(/blog|article|magazine|editorial|docs|documentation|knowledge base|wiki|handbook/)+(parts.markdownDocs>5?3:0),
 "e-commerce / shop":W(/shop|store|e-?commerce|checkout|cart|product page|catalog/)+(parts.commerce>10?3:0),
 "SaaS marketing site":W(/saas|startup site|product site|pricing page|marketing site/)+(parts.pricing>8?2:0),
 "dashboard / analytics":W(/dashboard|analytics|report|kpi|metrics|charts?|monitoring|admin panel/)+(parts.charts>4?3:0)+(parts.kpis>10?1:0),
 "admin / CRUD / ERP / internal tool":W(/admin|erp|crm|hrms|internal tool|back.?office|inventory|onboarding|policies|workflow|tickets?/)+(parts.tables>4&&parts.forms>8?3:0),
 "forms / flow (signup, checkout, wizard)":W(/form|signup|sign up|login|wizard|onboarding flow|settings|survey|application/)+(parts.auth>12&&parts.forms>6?1:0),
 "design system / component library":W(/design system|component library|ui kit|tokens|storybook|buttons?|components?/)+(exists(".storybook")||has("storybook")?3:0),
 "mobile app UI":W(/mobile app|ios|android|app screen|flutter|react native/)+(parts.mobileViews>2?3:0)+(exists("pubspec.yaml")?3:0),
 "redirect / hand-off intro":W(/redirect|hand.?off|rebrand intro|moving to|new domain/),
 "edit / restyle existing UI":W(/restyle|redesign|improve|fix the (ui|design)|looks (bad|generic|ai)|polish|update the (ui|look)|make it (better|modern)|existing/)+(files.length>30&&!ask?1:0)};
const ranked=Object.entries(score).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);
const tokens=[];if(exists("design.md")||exists("DESIGN.md"))tokens.push("design.md");if(files.some(f=>/tailwind\.config/.test(f))||exists("tailwind.config.js")||exists("tailwind.config.ts"))tokens.push("tailwind.config");
if(/--(color|brand|primary|accent)[\w-]*\s*:/.test(blob))tokens.push("CSS variables (--color/--brand/--accent)");if(exists("theme.ts")||exists("theme.js")||exists("src/theme.ts"))tokens.push("theme file");
const out={dir,request:ask||"(none given)",stack:stack.length?stack:["unknown"],filesScanned:files.length,screensOrRoutes:routes,uiPartsAlreadyInCode:Object.fromEntries(Object.entries(parts).filter(([,v])=>v>0)),brandSources:tokens.length?tokens:["none found: ask for brand, or read the live site"],
 existingProject:files.length>15,guess:ranked.length?ranked.slice(0,3).map(([k,v])=>`${k} (score ${v})`):["no signal: ask what is being made"]};
const askList=[];if(!ranked.length||(ranked[1]&&ranked[0][1]-ranked[1][1]<2))askList.push("What is being made? (the top two guesses are close or there is no signal)");if(out.existingProject)askList.push("New design, or restyle what exists? (U-edit skips the research phases)");
askList.push("Who uses it, how often, on what device? (decides density, motion dial and which UI parts to build)","Does the client have brand tokens, a live site or a Figma? (never invent them)");
out.confirmWithUser=askList;out.next="Read references/project-types.md for the matching row (mode, audit --type, UI parts to build, sources, risks), then say the plan back in one line before Phase 0.";
console.log(JSON.stringify(out,null,1));
