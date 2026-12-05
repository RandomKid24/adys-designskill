/* ---- MOTION layer: Lenis smooth scroll + GSAP/ScrollTrigger recipes + WebGL shader canvas ----
   Load order in the page (CDN, pinned versions):
     gsap@3.12.5 gsap.min.js, gsap@3.12.5 ScrollTrigger.min.js, lenis@1.1.14 lenis.min.js, then this file.
   Everything is opt-in by attribute, and EVERYTHING degrades: if GSAP is missing or motion is reduced, elements are shown in their final state.
   Recipes (each was recorded from real sites with probe-motion.js, see references/motion-recipes.md):
     data-split="chars|words|lines"  [data-on="load"]   masked rise reveal of text (hero = on load, else on scroll)
     data-in [data-delay] [data-stagger on parent]       fade + rise
     data-mask="up|left|right|down"                      clip-path opens while the media inside settles from scale 1.25
     data-speed="0.85"                                   scroll parallax of the first child (ratio of page speed)
     data-count="1284309" data-dec="0" data-pre="$"      count-up on enter
     data-marquee data-speed="60"                        seamless marquee; scroll velocity speeds it up and skews it
     Motion.scene(el,{length:'300%'},function(tl,ctx){}) pinned, scrubbed timeline (tl is 0..1)
     Motion.hscroll(section,track)                       pinned horizontal scroll
     Motion.loader({...})                                counter + curtain, resolves Motion.ready
     Motion.shader(canvas,frag,{colors,scale})           full-screen fragment shader (see shaders.js)
*/
(function(){
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,gs=window.gsap,ST=window.ScrollTrigger,
$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},
M=window.Motion={RM:RM,lenis:null,ok:!!(gs&&ST)};
if(M.ok)gs.registerPlugin(ST);
/* gate: loader (or fonts) resolve this; hero text waits for it */
var _res;M.ready=new Promise(function(r){_res=r});
M.release=function(){_res()};
var show=function(el){el.classList.add("m-ready")};
/* trigger position as a function: fires at frac of the viewport height, but never beyond the last scrollable pixel (elements at the very bottom of a short page would otherwise stay hidden) */
M.at=function(el,frac){return function(){var y=el.getBoundingClientRect().top+scrollY-innerHeight*frac;return Math.max(0,Math.min(y,document.documentElement.scrollHeight-innerHeight-2))}};

/* ---------- smooth scroll (Lenis, lerp .1 like the sites that use it) ---------- */
M.smooth=function(o){
 if(RM||!window.Lenis||!M.ok)return null;
 var l=new Lenis(Object.assign({lerp:.1,wheelMultiplier:1,smoothWheel:true},o||{}));M.lenis=l;
 l.on("scroll",ST.update);gs.ticker.add(function(t){l.raf(t*1000)});gs.ticker.lagSmoothing(0);
 $('a[href^="#"]').forEach(function(a){var h=a.getAttribute("href");if(h.length<2)return;
  a.addEventListener("click",function(e){var t=document.querySelector(h);if(t){e.preventDefault();var pin=ST.getAll().filter(function(x){return x.pin&&(x.trigger===t||x.pin===t)})[0];l.scrollTo(pin?pin.start:t,{duration:1.5,easing:function(x){return 1-Math.pow(1-x,4)}})}})});
 return l};

/* ---------- split text: words (and chars) each live in a mask; only the inner span moves ---------- */
function splitNode(root,chars){
 var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],n;
 while(n=tw.nextNode())if(n.nodeValue.trim()||/\s/.test(n.nodeValue))nodes.push(n);
 nodes.forEach(function(t){var frag=document.createDocumentFragment(),parts=t.nodeValue.split(/(\s+)/);
  parts.forEach(function(p){if(!p)return;
   if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(" "));return}
   var w=document.createElement("span");w.className="sp-w";w.setAttribute("aria-hidden","true");
   if(chars){[].slice.call(p).forEach(function(c){var m=document.createElement("span");m.className="sp-m";var i=document.createElement("span");i.className="sp-i";i.textContent=c;m.appendChild(i);w.appendChild(m)})}
   else{var m=document.createElement("span");m.className="sp-m";var i=document.createElement("span");i.className="sp-i";i.textContent=p;m.appendChild(i);w.appendChild(m)}
   frag.appendChild(w)});
  t.parentNode.replaceChild(frag,t)})}
function splitEl(el){
 if(el._m)return el._m;var mode=el.dataset.split||"words",orig=el.innerHTML,label=el.textContent.replace(/\s+/g," ").trim();
 if(!el.hasAttribute("aria-label"))el.setAttribute("aria-label",label);
 splitNode(el,mode==="chars");
 var inners=$(".sp-i",el),words=$(".sp-w",el);
 /* line index for stagger: words with the same offsetTop are one line */
 var tops=[],li=[];words.forEach(function(w){var t=Math.round(w.offsetTop);if(tops.indexOf(t)<0)tops.push(t);li.push(tops.indexOf(t))});
 el._m={orig:orig,inners:inners,words:words,li:li,w:el.offsetWidth};return el._m}
function playSplit(el){
 var s=splitEl(el),mode=el.dataset.split||"words",d=+el.dataset.delay||0;
 if(!M.ok||RM){show(el);return}
 gs.set(s.inners,{yPercent:118});show(el);
 var per=mode==="chars"?.022:mode==="lines"?0:.045;
 var done={clearProps:"transform,willChange"};/* release the compositor layers when the reveal ends */
 if(mode==="lines"){s.words.forEach(function(w,i){gs.to($(".sp-i",w),{yPercent:0,duration:1.25,ease:"expo.out",delay:d+s.li[i]*.11,onComplete:function(){gs.set($(".sp-i",w),done)}})})}
 else gs.to(s.inners,{yPercent:0,duration:1.15,ease:"expo.out",stagger:per,delay:d,onComplete:function(){gs.set(s.inners,done)}})}
M.split=function(el){
 var run=function(){playSplit(el)};
 if(!M.ok||RM){show(el);return}
 if(el.dataset.on==="load")M.ready.then(run);
 else ST.create({trigger:el,start:M.at(el,.9),once:true,onEnter:run});
 /* re-split on width change so line grouping stays true */
 var w0=el.offsetWidth,rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(Math.abs(el.offsetWidth-w0)<2||!el._m)return;w0=el.offsetWidth;var o=el._m.orig;el.innerHTML=o;el._m=null;splitEl(el);gs.set(el._m.inners,{yPercent:0});ST.refresh()},250)})};

/* ---------- fade + rise ---------- */
M.rise=function(el){
 if(!M.ok||RM){show(el);return}
 var kids=el.hasAttribute("data-stagger")?[].slice.call(el.children):[el],d=+el.dataset.delay||0;
 gs.set(kids,{y:44,opacity:0});show(el);
 ST.create({trigger:el,start:M.at(el,.88),once:true,onEnter:function(){gs.to(kids,{y:0,opacity:1,duration:1.2,ease:"expo.out",stagger:.09,delay:d,clearProps:"transform,willChange"})}})};

/* ---------- mask reveal: wrapper opens, media inside settles (scale 1.25 -> 1) ---------- */
M.mask=function(el){
 var dir=el.dataset.mask||"up",from={up:"inset(100% 0 0 0)",down:"inset(0 0 100% 0)",left:"inset(0 100% 0 0)",right:"inset(0 0 0 100%)"}[dir]||"inset(100% 0 0 0)";
 if(!M.ok||RM){show(el);return}
 var inner=el.firstElementChild;gs.set(el,{clipPath:from});if(inner)gs.set(inner,{scale:1.25});show(el);
 ST.create({trigger:el,start:M.at(el,.85),once:true,onEnter:function(){
  gs.to(el,{clipPath:"inset(0% 0% 0% 0%)",duration:1.5,ease:"power4.inOut",onComplete:function(){gs.set(el,{clearProps:"clipPath"})}});
  if(inner)gs.to(inner,{scale:1,duration:1.9,ease:"expo.out",clearProps:"transform,willChange"})}})};

/* ---------- parallax: first child moves at data-speed of the page speed (1 = locked to page) ---------- */
M.speed=function(el){
 if(!M.ok||RM)return;var k=+el.dataset.speed||.85,tgt=el.firstElementChild||el,h=el.offsetHeight;
 var travel=(1-k)*.9;el.style.overflow="hidden";gs.set(tgt,{scale:1+travel*2+.04});
 gs.fromTo(tgt,{y:function(){return-travel*el.offsetHeight}},{y:function(){return travel*el.offsetHeight},ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:true,invalidateOnRefresh:true}})};

/* ---------- count up ---------- */
M.count=function(el){
 var to=+el.dataset.count,dec=+el.dataset.dec||0,pre=el.dataset.pre||"",suf=el.dataset.suf||"",
 fmt=function(v){return pre+v.toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf};
 el.textContent=fmt(to);
 if(!M.ok||RM)return;var o={v:0};el.textContent=fmt(0);
 ST.create({trigger:el,start:M.at(el,.9),once:true,onEnter:function(){gs.to(o,{v:to,duration:2.2,ease:"expo.out",onUpdate:function(){el.textContent=fmt(Math.max(0,o.v))}})}})};

/* ---------- marquee: seamless, scroll velocity speeds it up and skews it ---------- */
M.marquee=function(el){
 if(el._mq)return;var base=+el.dataset.speed||60,src=el.innerHTML,row=document.createElement("div");el.innerHTML="";row.className="mq-row";el.appendChild(row);el._mq=1;
 var mk=function(hid){var d=document.createElement("div");d.className="mq";d.innerHTML=src;if(hid)d.setAttribute("aria-hidden","true");return d};
 var a=mk(false);row.appendChild(a);var need=Math.ceil(innerWidth*2/Math.max(1,a.offsetWidth))+1;for(var i=0;i<need;i++)row.appendChild(mk(true));
 if(!M.ok||RM)return;
 var x=0,vel=0,sk=gs.quickTo(row,"skewX",{duration:.6,ease:"power3"}),last=scrollY;
 gs.ticker.add(function(t,dt){var w=a.offsetWidth;if(!w)return;var y=scrollY,sv=(y-last)/Math.max(1,dt)*16;last=y;vel+=(sv-vel)*.12;
  x-=(base*dt/1000)*(1+Math.min(6,Math.abs(vel)*.35));if(x<=-w)x+=w;
  gs.set(row,{x:x});sk(Math.max(-8,Math.min(8,-vel*.35)))})};

/* ---------- pinned scrubbed scene: build(tl,ctx) adds tweens on a 0..1 timeline ---------- */
M.scene=function(el,o,build){
 o=o||{};if(!M.ok||RM){if(build)build(null,{static:true});return null}
 var len=function(){var L=o.length||"300%";return/%$/.test(L)?parseFloat(L)*innerHeight/100:parseFloat(L)};
 var tl=gs.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:el,start:o.start||"top top",end:function(){return"+="+len()},pin:o.pin!==false,scrub:o.scrub==null?.6:o.scrub,anticipatePin:1,invalidateOnRefresh:true,onUpdate:function(s){if(o.onProgress)o.onProgress(s.progress)}}});
 if(build)build(tl,{static:false,st:tl.scrollTrigger});if(tl.duration()===0)tl.to({},{duration:1});return tl};

/* ---------- pinned horizontal scroll ---------- */
M.hscroll=function(section,track,o){
 if(!M.ok||RM)return null;o=o||{};
 var dist=function(){return Math.max(0,track.scrollWidth-innerWidth+(o.pad||0))};
 return gs.to(track,{x:function(){return-dist()},ease:"none",scrollTrigger:{trigger:section,start:"top top",end:function(){return"+="+dist()},pin:true,scrub:.6,anticipatePin:1,invalidateOnRefresh:true,onUpdate:function(s){if(o.onProgress)o.onProgress(s.progress)}}})};

/* ---------- loader: OPT-IN. Most pages should not have one (content first). Use only when the concept needs a reveal.
   No fake wait: it resolves as soon as fonts + load are ready, never shows longer than o.max (1.2s), has a Skip button and Esc. ---------- */
M.loader=function(o){
 o=o||{};var el=o.el||document.querySelector("[data-loader]"),num=el&&el.querySelector("[data-loader-n]"),max=o.max||1.2,
 ready=Promise.all([document.fonts.ready,new Promise(function(r){document.readyState==="complete"?r():addEventListener("load",r)})]);
 if(!el||RM||!M.ok){el&&el.remove();ready.then(M.release);return}
 var root=document.documentElement,done=false,o2={v:0};root.classList.add("m-loading");M.lenis&&M.lenis.stop();
 var skip=el.querySelector("[data-loader-skip]");if(!skip){skip=document.createElement("button");skip.type="button";skip.setAttribute("data-loader-skip","");skip.textContent="Skip";skip.style.cssText="position:absolute;right:20px;top:16px;font:inherit;background:none;border:1px solid currentColor;color:inherit;padding:8px 14px;cursor:pointer";el.appendChild(skip)}
 var finish=function(){if(done)return;done=true;removeEventListener("keydown",esc);
  gs.timeline({onComplete:function(){el.remove();root.classList.remove("m-loading");M.lenis&&M.lenis.start()}})
   .to(el.querySelectorAll("[data-loader-fade],[data-loader-skip]"),{opacity:0,duration:.25,ease:"power2.in"},0)
   .add(function(){M.release()},.15)
   .to(el,{clipPath:"inset(0 0 100% 0)",duration:.7,ease:"power4.inOut"},.1)};
 var esc=function(e){if(e.key==="Escape")finish()};addEventListener("keydown",esc);skip.addEventListener("click",finish);
 gs.to(o2,{v:100,duration:max*.8,ease:"power2.out",onUpdate:function(){num&&(num.textContent=String(Math.round(o2.v)).padStart(3,"0"))}});
 ready.then(finish);setTimeout(finish,max*1000)};

/* ---------- shader canvas: one full-screen triangle, WebGL1 (+derivatives), pauses off-screen, still frame when motion is reduced ---------- */
M.shader=function(canvas,frag,o){
 o=o||{};var gl=canvas.getContext("webgl",{antialias:false,alpha:o.alpha||false,powerPreference:"low-power",premultipliedAlpha:false});
 var fail=function(){canvas.parentNode.classList.add("no-gl");return null};if(!gl)return fail();
 var ext=gl.getExtension("OES_standard_derivatives");
 var vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",
 fs=(ext?"#extension GL_OES_standard_derivatives : enable\n#define HAS_DERIV 1\n":"")+"precision highp float;\nuniform vec2 uRes;uniform float uTime,uScroll,uProg;\n"+Object.keys(o.colors||{}).map(function(k){return"uniform vec3 "+k+";"}).join("")+Object.keys(o.uniforms||{}).map(function(k){var v=o.uniforms[k];return"uniform "+(typeof v==="number"?"float":"vec"+v.length)+" "+k+";"}).join("")+"\n"+frag;
 var mkS=function(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){console.warn("shader",gl.getShaderInfoLog(h));return null}return h};
 var v=mkS(gl.VERTEX_SHADER,vs),f=mkS(gl.FRAGMENT_SHADER,fs);if(!v||!f)return fail();
 var pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return fail();
 gl.useProgram(pr);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var loc=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 var U=function(n){return gl.getUniformLocation(pr,n)},uR=U("uRes"),uT=U("uTime"),uS=U("uScroll"),uP=U("uProg"),
 hex=function(h){h=h.replace("#","");return[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)/255})};
 Object.keys(o.colors||{}).forEach(function(k){var c=hex(o.colors[k]);gl.uniform3f(U(k),c[0],c[1],c[2])});
 var setU=function(k,v){var l=U(k);if(!l)return;typeof v==="number"?gl.uniform1f(l,v):v.length===2?gl.uniform2f(l,v[0],v[1]):gl.uniform3f(l,v[0],v[1],v[2])};
 Object.keys(o.uniforms||{}).forEach(function(k){setU(k,o.uniforms[k])});
 var st={prog:0,vis:true,t0:performance.now(),still:o.still==null?6:o.still},sc=o.scale||1,dpr=Math.min(devicePixelRatio||1,o.dpr||1.5);
 /* cached box (no layout read per frame) + pixel budget: never shade more than ~1.1M pixels, whatever the screen or DPR */
 var box=canvas.getBoundingClientRect(),PX=o.pixels||1.1e6;if(window.ResizeObserver)new ResizeObserver(function(){box=canvas.getBoundingClientRect();canvas.width=0}).observe(canvas);
 var size=function(){var r=box,k=Math.min(1,Math.sqrt(PX/Math.max(1,r.width*r.height*dpr*dpr*sc*sc))),w=Math.max(2,Math.round(r.width*dpr*sc*k)),h=Math.max(2,Math.round(r.height*dpr*sc*k));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}};
 var draw=function(t){size();gl.uniform2f(uR,canvas.width,canvas.height);gl.uniform1f(uT,t);gl.uniform1f(uS,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));gl.uniform1f(uP,st.prog);gl.drawArrays(gl.TRIANGLES,0,3)};
 /* performance governor: caps to o.fps (default 40), and if the average frame cost stays high, lowers the render scale step by step (floor .35) so the page stays smooth on weak GPUs. Add ?fixed to the URL (or adapt:false) to freeze the scale for screenshots. The canvas is CSS-scaled, so only sharpness drops. */
 var lastScroll=0;addEventListener("scroll",function(){lastScroll=performance.now()},{passive:true});var fixed=o.adapt===false||/[?&]fixed\b/.test(location.search),raf,last=0,acc=0,n=0,minGap=1000/(o.fps||40),loop=function(now){raf=requestAnimationFrame(loop);
  if(!st.vis||document.hidden){last=0;return}
  var gap=now-lastScroll>1500?Math.max(minGap,33):minGap;if(now-last<gap-1)return;var dt=last?now-last:minGap;last=now;
  var t0=performance.now();draw((now-st.t0)/1000*(o.speed||1));
  acc+=performance.now()-t0+0;n++;if(n>=20&&!fixed){var cost=acc/n;acc=0;n=0;if(cost>9&&sc>.35){sc=Math.max(.35,sc*.8);canvas.width=0}else if(dt>minGap*1.6&&sc>.35){sc=Math.max(.35,sc*.85);canvas.width=0}}};
 new IntersectionObserver(function(e){st.vis=e[0].isIntersecting},{rootMargin:"100px"}).observe(canvas);
 addEventListener("resize",function(){draw(RM?st.still:(performance.now()-st.t0)/1000)});
 canvas.addEventListener("webglcontextlost",function(e){e.preventDefault();cancelAnimationFrame(raf);canvas.parentNode.classList.add("no-gl")});
 if(RM)draw(st.still);else raf=requestAnimationFrame(function(n){st.t0=n;loop(n)});
 return{set:function(k,x){if(k==="prog")st.prog=x;else setU(k,x)},draw:draw,stop:function(){cancelAnimationFrame(raf)}}};

/* ---------- boot: call Motion.init() once after the DOM exists ---------- */
M.init=function(o){
 o=o||{};
 if(!M.ok){$("[data-loader]").forEach(function(l){l.remove()});["[data-split]","[data-in]","[data-mask]"].forEach(function(s){$(s).forEach(show)});$("[data-count]").forEach(M.count);document.fonts.ready.then(M.release);return}
 if(o.smooth!==false)M.smooth(o.lenis);
 document.fonts.ready.then(function(){
  $("[data-split]").forEach(M.split);$("[data-in]").forEach(M.rise);$("[data-mask]").forEach(M.mask);
  $("[data-speed]:not([data-marquee])").forEach(M.speed);$("[data-count]").forEach(M.count);$("[data-marquee]").forEach(M.marquee);
  if(!o.loader&&!document.querySelector("[data-loader]"))M.release();else M.loader(o.loader);
  ST.refresh()})};
})();
