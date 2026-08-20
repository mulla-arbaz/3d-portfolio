import { skills } from '@/data/portfolio';
export function SkillsMarquee(){const line=[...skills,...skills];return <div className="marquee" aria-hidden="true"><div className="marquee-track">{line.map((skill,index)=><span key={`${skill}-${index}`}>{skill}<i>✦</i></span>)}</div></div>;}
