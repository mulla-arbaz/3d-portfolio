import { useEffect } from 'react';

export function useCustomCursor(): void {
  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>('.cursor');
    if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;
    let currentX=0,currentY=0,targetX=0,targetY=0,frame=0;
    const move = (event:PointerEvent) => { targetX=event.clientX; targetY=event.clientY; };
    const loop = () => { currentX+=(targetX-currentX)*.16; currentY+=(targetY-currentY)*.16; cursor.style.transform=`translate3d(${currentX}px,${currentY}px,0)`; frame=requestAnimationFrame(loop); };
    const hoverables=document.querySelectorAll<HTMLElement>('a,button,input,textarea,select,.project-card');
    const enter=()=>cursor.classList.add('is-hover');
    const leave=()=>cursor.classList.remove('is-hover');
    window.addEventListener('pointermove',move,{passive:true});
    hoverables.forEach(el=>{el.addEventListener('mouseenter',enter);el.addEventListener('mouseleave',leave);});
    loop();
    return()=>{window.removeEventListener('pointermove',move);cancelAnimationFrame(frame);hoverables.forEach(el=>{el.removeEventListener('mouseenter',enter);el.removeEventListener('mouseleave',leave);});};
  },[]);
}
