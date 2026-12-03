/* ---- KIT js ---- */
(function(){
/* build pill internals (bg layer + ghost arrow) and roll text letters */
document.querySelectorAll(".pill").forEach(function(p){if(!p.querySelector(".bg")){var b=document.createElement("span");b.className="bg";p.insertBefore(b,p.firstChild)}
 var a=p.querySelector(".a svg");if(a&&!p.querySelector(".a svg.g")){var g=a.cloneNode(true);g.setAttribute("class","g");a.parentNode.appendChild(g)}
 var t=p.querySelector(".t");if(t&&!t.querySelector(".roll")){t.dataset.roll=1}});
document.querySelectorAll("[data-roll]").forEach(function(e){var txt=e.textContent,mk=function(c){return '<span class="w '+c+'" aria-hidden="true">'+txt.split("").map(function(ch,i){return '<span class="l" style="--i:'+i+'">'+(ch===" "?"&nbsp;":ch)+'</span>'}).join("")+'</span>'};
 e.innerHTML='<span class="roll"><span class="sr" style="position:absolute;clip:rect(0 0 0 0)">'+txt+'</span>'+mk("w1")+mk("w2")+'</span>'});var fine=matchMedia("(pointer:fine)").matches,RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(fine&&!RM){
 document.querySelectorAll("[data-mag]").forEach(function(e){var k=+e.dataset.mag||.3;
  e.addEventListener("pointermove",function(ev){var r=e.getBoundingClientRect();e.style.transition="transform .15s";e.style.transform="translate("+((ev.clientX-r.left-r.width/2)*k).toFixed(1)+"px,"+((ev.clientY-r.top-r.height/2)*k).toFixed(1)+"px)"});
  e.addEventListener("pointerleave",function(){e.style.transition="transform .8s cubic-bezier(.23,1,.32,1)";e.style.transform=""})});
 document.querySelectorAll("[data-tilt]").forEach(function(e){var B=function(){return e.dataset.base||""};
  e.addEventListener("pointermove",function(ev){var b=B(),r=e.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;e.style.transform=b+" perspective(700px) rotateY("+(x*14).toFixed(1)+"deg) rotateX("+(-y*14).toFixed(1)+"deg) scale(1.03)"});
  e.addEventListener("pointerleave",function(){e.style.transform=B()})});
 var c=document.querySelector(".curl");if(c){var x=0,y=0,tx=0,ty=0;addEventListener("pointermove",function(ev){tx=ev.clientX;ty=ev.clientY;var h=ev.target.closest&&ev.target.closest("[data-cur]");if(h){c.firstChild.textContent=h.dataset.cur;c.classList.add("on");c.style.scale=1}else{c.classList.remove("on");c.style.scale=0}});
  (function f(){x+=(tx-x)*.16;y+=(ty-y)*.16;c.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";requestAnimationFrame(f)})()}
}
/* parallax frames: inner layer moves at a different speed than the page (Casa Momo: ~.82) */
var P=[].slice.call(document.querySelectorAll("[data-par]"));
function par(){var h=innerHeight;P.forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var o=((r.top+r.height/2)-h/2)/h;e.style.transform="translate3d(0,"+(RM?0:(-o*(+e.dataset.par||.14)*r.height)).toFixed(1)+"px,0) scale(1.18)"})}
addEventListener("scroll",par,{passive:true});addEventListener("resize",par);par();
})();
