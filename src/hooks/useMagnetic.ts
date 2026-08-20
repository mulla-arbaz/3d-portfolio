import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

export function useMagnetic(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element=ref.current;
    if(!element||window.matchMedia('(pointer: coarse)').matches)return;
    const move=(event:MouseEvent)=>{const rect=element.getBoundingClientRect();const x=event.clientX-rect.left-rect.width/2;const y=event.clientY-rect.top-rect.height/2;gsap.to(element,{x:x*.27,y:y*.27,rotationX:-y*.07,rotationY:x*.07,scale:1.035,duration:.4,ease:'power2.out'});};
    const leave=()=>gsap.to(element,{x:0,y:0,rotationX:0,rotationY:0,scale:1,duration:1,ease:'elastic.out(1,.35)'});
    element.addEventListener('mousemove',move);element.addEventListener('mouseleave',leave);
    return()=>{element.removeEventListener('mousemove',move);element.removeEventListener('mouseleave',leave);};
  },[ref]);
}
