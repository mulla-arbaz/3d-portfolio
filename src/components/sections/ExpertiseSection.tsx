import { motion } from 'framer-motion';
import { ArrowIcon } from '@/components/common/ArrowIcon';
import { skills } from '@/data/portfolio';

const expertise=[
  ['01','Interface Engineering','Responsive, accessible and pixel-precise interfaces built with modern HTML, CSS, SCSS, JavaScript and React.'],
  ['02','WordPress Systems','Custom Gutenberg blocks, ACF-driven components, custom themes and flexible editorial systems that teams can trust.'],
  ['03','Performance','Core Web Vitals, image pipelines, lazy loading, caching and lean assets that make every page feel immediate.'],
  ['04','Design Translation','High-fidelity Figma-to-code execution with reusable components and consistent behavior across every breakpoint.'],
] as const;

export function ExpertiseSection(){return <section className="expertise section" id="services"><div className="section-index section-index--dark gsap-fade"><span>04</span><span>Expertise</span><i/></div><div className="expertise-head"><h2 className="reveal-heading">WHAT I<br/><em>BRING.</em></h2><span className="gsap-fade">Strategy-minded execution<br/>from concept to launch.</span></div><div className="expertise-list">{expertise.map(([no,title,text])=><motion.article key={no} className="expertise-item gsap-fade" whileHover="hover"><span>{no}</span><h3>{title}</h3><p>{text}</p><motion.i variants={{hover:{rotate:45,scale:1.1}}}><ArrowIcon/></motion.i></motion.article>)}</div><div className="toolbox gsap-fade"><span>Daily toolkit</span><div>{skills.slice(0,10).map(skill=><b key={skill}>{skill}</b>)}</div></div></section>;}
