'use client';
import {useEffect,useRef,useState,type FocusEvent} from 'react';

export function useAutoLoop(count:number,delay=2000,initial=0){
  const ref=useRef<HTMLDivElement>(null);
  const [selected,setSelected]=useState(initial);
  const [paused,setPaused]=useState(false);
  const [hovered,setHovered]=useState(false);
  const [focused,setFocused]=useState(false);
  const [visible,setVisible]=useState(false);
  const [pageVisible,setPageVisible]=useState(true);
  const [reduced,setReduced]=useState(true);
  const [reset,setReset]=useState(0);
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion=()=>setReduced(motion.matches);
    const updateVisibility=()=>setPageVisible(!document.hidden);
    updateMotion();updateVisibility();motion.addEventListener('change',updateMotion);document.addEventListener('visibilitychange',updateVisibility);
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});
    if(ref.current)observer.observe(ref.current);
    return()=>{observer.disconnect();motion.removeEventListener('change',updateMotion);document.removeEventListener('visibilitychange',updateVisibility)};
  },[]);
  const playing=visible&&pageVisible&&!paused&&!hovered&&!focused&&!reduced;
  useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setSelected(i=>(i+1)%count),delay);return()=>clearInterval(timer)},[playing,count,delay,reset]);
  function select(index:number){setSelected((index+count)%count);setReset(v=>v+1)}
  const interactionProps={onMouseEnter:()=>setHovered(true),onMouseLeave:()=>setHovered(false),onFocusCapture:()=>setFocused(true),onBlurCapture:(event:FocusEvent<HTMLDivElement>)=>{if(!event.currentTarget.contains(event.relatedTarget))setFocused(false)}};
  return {ref,selected,select,paused,setPaused,playing,reduced,interactionProps};
}
