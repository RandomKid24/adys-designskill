/* ---- SHADERS: fragment-shader backgrounds for Motion.shader(canvas, frag, {colors:{uBg:'#..',uInk:'#..',uAcc:'#..'}}) ----
   Uniforms always available: uRes (px), uTime (s), uScroll (0..1 page), uProg (0..1, set from a scene). Colours you pass in {colors:{uBg:'#hex'}} are declared as vec3 uniforms for you (do not redeclare them).
   These are starting points. Each one belongs to a WORLD (terrain, banknote, print); re-skin the palette AND the structure for the brand, never ship one as a generic effect.
   Rules: no glow, no neon, no gradient orbs. One material, flat palette, hairline detail, slow motion (a full change takes 30 s+). */
(function(){
var N=`
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}
float fbmS(vec2 p){float a=.55,s=0.;for(int i=0;i<4;i++){s+=a*vnoise(p);p=p*1.9+vec2(13.1,7.3);a*=.36;}return s;}
float aa(float d){
#ifdef HAS_DERIV
 return fwidth(d);
#else
 return .02;
#endif
}`;
window.Motion=window.Motion||{};
window.Motion.shaders={
/* CONTOUR: a slowly drifting terrain, drawn as hairline isolines. Every 5th line is an index line, one is accent.
   World: maps, surveys, geology, hiking, weather. colours: uBg paper, uInk line, uAcc accent. */
contour:N+`
void main(){
 vec2 uv=gl_FragCoord.xy/uRes.y;
 vec2 p=uv*1.05+vec2(0.,uScroll*.9);
 float t=uTime*.018;
 float z=fbmS(p+vec2(t,-t*.6)+.7*fbmS(p*.7-vec2(t*.7,t)));
 float lv=z*34.;
 float f=fract(lv),idx=floor(lv),w=aa(lv);
 float k=1.-smoothstep(0.,w*1.5,min(f,1.-f));           // distance to nearest integer level = the isoline
 float isMajor=step(mod(idx,5.),.5);
 float isAcc=step(abs(idx-14.),.5);
 vec3 col=uBg;
 col=mix(col,uInk,k*(isMajor>.5?.8:.2));
 col=mix(col,uAcc,k*isAcc);
 gl_FragColor=vec4(col,1.);
}`,
/* GUILLOCHE: banknote / certificate engraving. Interfering sine rosettes drawn as hairlines on cream. Slowly breathes.
   World: finance, legal, certificates, stamps. colours: uBg paper, uInk line, uAcc brass. */
guilloche:N+`
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
 float t=uTime*.05;
 vec2 c1=vec2(.52,.06),c2=vec2(-.48,-.12);
 float r1=length(uv-c1),a1=atan(uv.y-c1.y,uv.x-c1.x);
 float r2=length(uv-c2),a2=atan(uv.y-c2.y,uv.x-c2.x);
 float w1=r1*46.+3.4*sin(a1*9.+t)+1.7*sin(a1*21.-t*1.3);
 float w2=r2*46.+3.1*sin(a2*7.-t)+1.9*sin(a2*17.+t*.8);
 float e1=aa(w1),e2=aa(w2);
 float m1=1.-smoothstep(0.,e1*1.5,min(fract(w1),1.-fract(w1)));
 float m2=1.-smoothstep(0.,e2*1.5,min(fract(w2),1.-fract(w2)));
 float fade1=smoothstep(.95,.1,r1),fade2=smoothstep(.9,.1,r2);
 vec3 col=uBg;
 col=mix(col,uInk,m1*fade1*.34);
 col=mix(col,uAcc,m2*fade2*.5);
 float g=hash(floor(gl_FragCoord.xy));col-=(g-.5)*.012;
 gl_FragColor=vec4(col,1.);
}`,
/* HALFTONE: print dots whose size follows a drifting field. World: packaging, posters, zines. colours: uBg, uInk, uAcc. */
halftone:N+`
void main(){
 vec2 px=gl_FragCoord.xy;float cell=max(10.,uRes.y/58.);
 mat2 R=mat2(.8660,-.5,.5,.8660);
 vec2 g=R*px/cell;vec2 id=floor(g),f=fract(g)-.5;
 vec2 cuv=(R*(id+.5)*cell)/uRes.y;
 float t=uTime*.04;
 float z=fbm(cuv*2.2+vec2(t,-t*.5)+vec2(0.,uScroll*1.4));
 float r=clamp(z*1.25-.18,0.,.62);
 float d=length(f);
 float e=aa(d);
 float dot_=1.-smoothstep(r-e,r+e,d);
 vec3 col=mix(uBg,mix(uInk,uAcc,step(.64,z)),dot_);
 gl_FragColor=vec4(col,1.);
}`
};
})();
