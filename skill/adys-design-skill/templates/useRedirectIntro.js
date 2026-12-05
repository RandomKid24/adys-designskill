"use client";
// useRedirectIntro: the redirect-intro clock for React / Next.js (App Router or Pages). Copy next to your component.
// Rules baked in: nothing runs on the server (effects only), safe under StrictMode double-mount, everything cleaned on unmount,
// pauses on hover/focus (pause/resume) and when the tab is hidden, Esc skips, reduced motion shortens the wait, location.replace (no back-button trap).
// Usage:  const {secs,state,pause,resume,stay,skip}=useRedirectIntro({dest:"https://example.com/"});
// Put the visual intro in your component (canvas in a ref inside its own useEffect with cleanup); keep <noscript><meta http-equiv="refresh" …> in the document head.
import {useCallback,useEffect,useRef,useState} from "react";
export function useRedirectIntro({dest,ms=9000,reducedMs=1500,navigate=u=>window.location.replace(u)}){
  const [secs,setSecs]=useState(Math.ceil(ms/1000)),[state,setState]=useState("running"); // running | stopped | leaving
  const c=useRef({paused:false,stopped:false,leave:null,navigate});c.current.navigate=navigate; // ref, not an effect dependency: an inline `navigate` changes every render and would restart the clock
  useEffect(()=>{
    const total=window.matchMedia("(prefers-reduced-motion: reduce)").matches?reducedMs:ms;
    let raf=0,done=false,elapsed=0,last=performance.now();
    const leave=()=>{if(done||c.current.stopped)return;done=true;cancelAnimationFrame(raf);setState("leaving");c.current.navigate(dest)};
    const tick=now=>{if(done||c.current.stopped)return;const dt=Math.min(100,now-last);last=now;if(!c.current.paused&&!document.hidden)elapsed+=dt;
      setSecs(Math.max(0,Math.ceil((total-elapsed)/1000)));if(elapsed>=total)return leave();raf=requestAnimationFrame(tick)};
    const key=e=>{if(e.key==="Escape")leave()};
    c.current.leave=leave;addEventListener("keydown",key);raf=requestAnimationFrame(tick);
    return()=>{done=true;c.current.leave=null;cancelAnimationFrame(raf);removeEventListener("keydown",key)};
  },[dest,ms,reducedMs]);
  return{secs,state,
    pause:useCallback(()=>{c.current.paused=true},[]),resume:useCallback(()=>{c.current.paused=false},[]),
    stay:useCallback(()=>{c.current.stopped=true;setState("stopped")},[]),skip:useCallback(()=>{c.current.leave&&c.current.leave()},[])};
}
