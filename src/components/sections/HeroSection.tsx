import { motion } from 'framer-motion';
import { ArrowIcon } from '@/components/common/ArrowIcon';
import { motionEase } from '@/data/portfolio';
import { scrollToSection } from '@/utils/dom';

function CodeGlyph(){return <div className="code-glyph" aria-hidden="true"><span className="glyph-orbit orbit-1"><i/></span><span className="glyph-orbit orbit-2"><i/></span><span className="glyph-orbit orbit-3"><i/></span><div className="glyph-core"><b>AM</b><small>UI / DEV</small></div><div className="glyph-code glyph-code-a"><span>const</span> craft = <b>true</b>;</div><div className="glyph-code glyph-code-b">&lt;PixelPerfect /&gt;</div><div className="glyph-label">6Y · 15+ · 95</div></div>;}

export function HeroSection(){
  const parent={hidden:{},show:{transition:{staggerChildren:.09,delayChildren:.55}}};
  const child={hidden:{y:'110%'},show:{y:0,transition:{duration:1.1,ease:motionEase}}};
  return <section className="hero" id="top"><div className="hero-grid" aria-hidden="true"/><motion.div className="hero-status" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1}}><span><i/>Available for frontend roles</span><span>Pune, India · 18.5204° N</span></motion.div>
    <div className="hero-copy"><motion.div className="kicker" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.55,duration:.8}}><span>01 / Portfolio</span><p>Frontend Developer<br/>& WordPress Specialist</p></motion.div>
      <motion.h1 variants={parent} initial="hidden" animate="show" aria-label="Arbaz Mulla"><span className="hero-line"><motion.span variants={child}>ARBAZ</motion.span></span><span className="hero-line outline"><motion.span variants={child}>MULLA<i>.</i></motion.span></span></motion.h1>
      <motion.div className="hero-footer" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:1.15,duration:.8}}><p>I build <strong>fast, precise and scalable</strong> interfaces where thoughtful design meets dependable code.</p><a href="#work" onClick={event=>{event.preventDefault();scrollToSection('#work');}} className="round-link"><span>Explore<br/>my work</span><ArrowIcon down/></a></motion.div>
    </div><motion.div className="hero-visual" initial={{opacity:0,scale:.8,rotate:-8}} animate={{opacity:1,scale:1,rotate:0}} transition={{delay:.8,duration:1.3,ease:motionEase}}><CodeGlyph/></motion.div><motion.div className="hero-side" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.3}}><span>Scroll to discover</span><i/></motion.div>
  </section>;
}
