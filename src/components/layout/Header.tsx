import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowIcon } from '@/components/common/ArrowIcon';
import { BrandLogo } from '@/components/common/BrandLogo';
import { motionEase } from '@/data/portfolio';
import { scrollToSection } from '@/utils/dom';

const navigation=['work','about','experience'] as const;

export function Header(){
  const[menuOpen,setMenuOpen]=useState(false);const[scrolled,setScrolled]=useState(false);
  useEffect(()=>{const update=()=>setScrolled(window.scrollY>36);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update);},[]);
  const navigate=(event:MouseEvent<HTMLAnchorElement>,id:string)=>{event.preventDefault();scrollToSection(id);setMenuOpen(false);};
  return <motion.header className={`header ${scrolled?'header--scrolled':''}`} initial={{y:-90}} animate={{y:0}} transition={{duration:.9,ease:motionEase,delay:.35}}>
    <a className="logo" href="#top" onClick={event=>navigate(event,'#top')} aria-label="Arbaz Mulla home"><BrandLogo/><span className="logo-text">Arbaz Mulla<small>Frontend Developer</small></span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item=><a key={item} href={`#${item}`} onClick={event=>navigate(event,`#${item}`)}>{item}</a>)}</nav>
    <a className="header-cta" href="#contact" onClick={event=>navigate(event,'#contact')}><span>Let’s talk</span><i><ArrowIcon/></i></a>
    <button className={`menu-button ${menuOpen?'is-open':''}`} onClick={()=>setMenuOpen(value=>!value)} aria-label="Toggle menu" aria-expanded={menuOpen}><i/><i/></button>
    <AnimatePresence>{menuOpen&&<motion.div className="mobile-menu" initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:.65,ease:motionEase}}>
      {[...navigation,'contact'].map((item,index)=><motion.a key={item} href={`#${item}`} onClick={event=>navigate(event,`#${item}`)} initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.16+index*.07}}><small>0{index+1}</small>{item}</motion.a>)}
    </motion.div>}</AnimatePresence>
  </motion.header>;
}
