/* Component teardown probe. Paste into the page (terminal-browser eval, Chrome javascript_tool, DevTools).
   Set window.__sel to a CSS selector (e.g. 'a.button') OR window.__text to visible text (e.g. 'Get started'): the probe finds the nearest box holding it. Scroll lazy sections into view first. Returns JSON: how the component is built and how it behaves.
   Reads: DOM skeleton, computed look, every CSS rule that targets it (incl. :hover/:focus/::before/::after and media queries),
   the @keyframes it uses, transitions, and what changes when it scrolls (position vs scroll). Hover states come from the stylesheets, not from simulating a hover. */
(function(){
var el=null;
if(window.__sel)el=document.querySelector(window.__sel);
else if(window.__text){ // find by visible text: deepest element holding it, then climb to the nearest real box (button, link, or something with a fill/border/radius)
 var q=String(window.__text).toLowerCase(),best=null,all=document.body.querySelectorAll('*');
 for(var i=0;i<all.length;i++){var n=all[i];if(/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|HEAD)$/.test(n.tagName))continue;var t=(n.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();if(t.indexOf(q)<0)continue;var r=n.getBoundingClientRect();if(!r.width||!r.height)continue;if(!best||t.length<=best.t.length)best={n:n,t:t}}
 if(best){el=best.n;for(var u=el;u&&u!==document.body;u=u.parentElement){var c=getComputedStyle(u),box=/^(BUTTON|A|LI|ARTICLE)$/.test(u.tagName)||c.backgroundColor!=='rgba(0, 0, 0, 0)'||parseFloat(c.borderTopWidth)>0||parseFloat(c.borderTopLeftRadius)>0;if(box){el=u;break}}
 el.scrollIntoView({block:'center'});window.__sel=el.id?'#'+el.id:el.tagName.toLowerCase()+(el.className&&typeof el.className==='string'?'.'+el.className.trim().split(/\s+/)[0]:'')}}
if(!el)return JSON.stringify({error:'no match for '+(window.__sel||window.__text)+' (set window.__sel or window.__text; lazy sections: scroll to them first)'});
var cs=getComputedStyle(el),pick=function(o,k){var r={};k.forEach(function(x){r[x]=o[x]});return r};
var LOOK=['display','position','width','height','padding','margin','gap','color','backgroundColor','backgroundImage','border','borderRadius','boxShadow','fontFamily','fontSize','fontWeight','letterSpacing','lineHeight','textTransform','transform','transition','animation','cursor','mixBlendMode','backdropFilter','filter','clipPath','overflow','opacity','zIndex','willChange'];
var sk=function(n,d){if(d>3)return '…';var t=n.tagName.toLowerCase(),c=(n.className&&n.className.baseVal===undefined&&n.className)?'.'+String(n.className).trim().split(/\s+/).slice(0,3).join('.'):'';var kids=[].slice.call(n.children).slice(0,6).map(function(k){return sk(k,d+1)});var tx=(n.children.length===0&&n.textContent)?' "'+n.textContent.trim().slice(0,24)+'"':'';return t+c+tx+(kids.length?'['+kids.join(', ')+']':'')};
var rules=[],kfNames={};
function walk(list,media){[].slice.call(list).forEach(function(r){
  try{
  if(r.type===1){var sel=r.selectorText,base=sel.replace(/:(hover|focus-visible|focus|active|focus-within|before|after|not\([^)]*\)|first-child|last-child|nth-child\([^)]*\))/g,'');
    var hit=false;sel.split(',').forEach(function(s){var b=s.trim().replace(/::?(hover|focus-visible|focus|active|focus-within|before|after)/g,'').trim();if(!b)return;try{if(el.matches(b)||el.querySelector(b))hit=true}catch(e){}});
    if(hit){var css=r.style.cssText;if(css.length>400)css=css.slice(0,400)+'…';rules.push((media?'@media '+media+' ':'')+sel+' {'+css+'}');var a=r.style.animationName;if(a&&a!=='none')a.split(',').forEach(function(x){kfNames[x.trim()]=1})}}
  else if(r.type===4)walk(r.cssRules,r.conditionText||r.media.mediaText);
  else if(r.type===7)r.__n=r.name;
  }catch(e){}})}
[].slice.call(document.styleSheets).forEach(function(ss){try{walk(ss.cssRules,'')}catch(e){}});
var kf=[];[].slice.call(document.styleSheets).forEach(function(ss){try{[].slice.call(ss.cssRules).forEach(function(r){if(r.type===7&&kfNames[r.name])kf.push('@keyframes '+r.name+' {'+r.cssText.replace(/\s+/g,' ').slice(0,300)+'}')})}catch(e){}});
var r0=el.getBoundingClientRect(),y0=r0.top,sy=scrollY;
var anim=el.getAnimations?el.getAnimations().map(function(a){return (a.animationName||a.transitionProperty||'anim')+' '+(a.effect&&a.effect.getTiming?a.effect.getTiming().duration+'ms '+a.effect.getTiming().easing:'')}):[];
return JSON.stringify({selector:window.__sel,skeleton:sk(el,0),look:pick(cs,LOOK),before:getComputedStyle(el,'::before').content!=='none'?pick(getComputedStyle(el,'::before'),['content','position','width','height','backgroundColor','transform','transition']):null,after:getComputedStyle(el,'::after').content!=='none'?pick(getComputedStyle(el,'::after'),['content','position','width','height','backgroundColor','transform','transition']):null,cssRulesTargetingIt:rules.slice(0,40),keyframes:kf.slice(0,6),runningAnimations:anim.slice(0,6),topAtScroll:{y:Math.round(y0),scrollY:Math.round(sy)}},null,1)})()
