/* Component teardown probe. Paste into the page (terminal-browser eval, Chrome javascript_tool, DevTools).
   Set window.__sel to a CSS selector first, e.g. window.__sel='a.button'. Returns JSON: how the component is built and how it behaves.
   Reads: DOM skeleton, computed look, every CSS rule that targets it (incl. :hover/:focus/::before/::after and media queries),
   the @keyframes it uses, transitions, and what changes when it scrolls (position vs scroll). Hover states come from the stylesheets, not from simulating a hover. */
(function(){
var el=document.querySelector(window.__sel);if(!el)return JSON.stringify({error:'no match for '+window.__sel});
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
