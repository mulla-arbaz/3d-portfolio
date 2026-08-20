import type { Experience, Project } from '@/types/portfolio';

export const skills = [
  'React', 'TypeScript', 'JavaScript ES6+', 'WordPress', 'Gutenberg', 'GSAP',
  'ACF', 'SCSS', 'Responsive UI', 'Core Web Vitals', 'Figma to Code', 'Git', 'PHP',
] as const;

export const projects: Project[] = [
  { no:'01', title:'ACIANA', type:'Healthcare / Pharma', status:'LIVE', summary:'A high-performance healthcare experience powered by custom Gutenberg and ACF content structures.', tags:['WordPress','Gutenberg','React','Performance'], metric:'95', metricLabel:'Desktop PageSpeed', className:'aciana' },
  { no:'02', title:'COMPANY REVAMP', type:'Corporate Platform', status:'STAGING', summary:'A complete modular rebuild spanning the homepage, navigation, sliders, CTAs and responsive system.', tags:['React','ACF','Slick.js','Figma'], metric:'90%', metricLabel:'Build ownership', className:'revamp' },
  { no:'03', title:'LMS EXPERIENCE', type:'Learning Platform', status:'STAGING', summary:'Reusable learning interfaces and Gutenberg page structures designed for clarity across every device.', tags:['WordPress','UI System','Gutenberg','Responsive'], metric:'100%', metricLabel:'Responsive', className:'lms' },
];

export const experience: Experience[] = [
  { period:'2022 — 2026', company:'Archents India Pvt Ltd', role:'WordPress UI Developer', place:'Remote · Hyderabad', detail:'Led frontend execution across a major corporate revamp, healthcare platform and LMS. Built 8–10 custom Gutenberg blocks with React and ACF.' },
  { period:'2022', company:'I-Technospace Pvt Ltd', role:'WordPress UI Developer', place:'Pune, India', detail:'Built approximately five responsive WordPress websites with Elementor, custom CSS and SCSS across desktop, tablet and mobile.' },
  { period:'2021', company:'Diztos Marketing Solutions', role:'WordPress UI Designer', place:'Remote · Hyderabad', detail:'Translated business and visual requirements into 7+ responsive website experiences using Elementor Pro.' },
  { period:'2019 — 2020', company:'Intellect Logic Software', role:'WordPress UI Designer', place:'Pune, India', detail:'Established a strong foundation in professional WordPress UI development across five client websites.' },
];

export const motionEase = [0.16, 1, 0.3, 1] as const;
