/* ---- KIT js ---- */
(function(){
/* build pill internals (bg layer + ghost arrow) and roll text letters */
document.querySelectorAll(".pill").forEach(function(p){if(!p.querySelector(".bg")){var b=document.createElement("span");b.className="bg";p.insertBefore(b,p.firstChild)}
 var a=p.querySelector(".a svg");if(a&&!p.querySelector(".a svg.g")){var g=a.cloneNode(true);g.setAttribute("class","g");a.parentNode.appendChild(g)}
 var t=p.querySelector(".t");if(t&&!t.querySelector(".roll")){t.dataset.roll=1}});
document.querySelectorAll("[data-roll]").forEach(function(e){var txt=e.textContent,mk=function(c){return '<span class="w '+c+'" aria-hidden="true">'+txt.split("").map(function(ch,i){return '<span class="l" style="--i:'+i+'">'+(ch===" "?"&nbsp;":ch)+'</span>'}).join("")+'</span>'};
 e.innerHTML='<span class="roll"><span class="sr" style="position:absolute;clip:rect(0 0 0 0)">'+txt+'</span>'+mk("w1")+mk("w2")+'</span>'});var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* parallax frames: inner layer moves at a different speed than the page (Casa Momo: ~.82) */
var P=[].slice.call(document.querySelectorAll("[data-par]"));
function par(){var h=innerHeight;P.forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var o=((r.top+r.height/2)-h/2)/h;e.style.transform="translate3d(0,"+(RM?0:(-o*(+e.dataset.par||.14)*r.height)).toFixed(1)+"px,0) scale(1.18)"})}
addEventListener("scroll",par,{passive:true});addEventListener("resize",par);par();
})();
