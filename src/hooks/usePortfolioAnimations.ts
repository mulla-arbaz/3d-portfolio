import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioAnimations(scope: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    if (!scope.current) return;
    const context = gsap.context(() => {
      gsap.to('.page-progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.documentElement,start:'top top',end:'bottom bottom',scrub:.25}});
      gsap.utils.toArray<HTMLElement>('.gsap-fade').forEach(element => {
        gsap.fromTo(element,{y:46,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:element,start:'top 88%',toggleActions:'play none none reverse'}});
      });
      gsap.utils.toArray<HTMLElement>('.reveal-heading').forEach(heading => {
        gsap.fromTo(heading,{y:70,opacity:0},{y:0,opacity:1,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:heading,start:'top 86%'}});
      });
      gsap.to('.hero-visual',{yPercent:30,rotate:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
      gsap.to('.hero-copy',{yPercent:14,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom 20%',scrub:1}});
      gsap.to('.marquee-track',{xPercent:-50,ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:1}});
      gsap.fromTo('.dial-progress',{strokeDashoffset:584},{strokeDashoffset:29,duration:1.8,ease:'power3.out',scrollTrigger:{trigger:'.performance-band',start:'top 70%'}});
      gsap.utils.toArray<HTMLElement>('.project-card').forEach((card,index) => {
        gsap.fromTo(card,{clipPath:'inset(12% 0 12% 0)',opacity:.25},{clipPath:'inset(0% 0 0% 0)',opacity:1,duration:1.15,ease:'power4.out',scrollTrigger:{trigger:card,start:'top 85%'},delay:index*.04});
      });
      ScrollTrigger.refresh();
    },scope);
    return () => context.revert();
  },[scope]);
}
