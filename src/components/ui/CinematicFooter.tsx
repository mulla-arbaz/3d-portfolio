import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "@/components/common/ArrowIcon";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Magnetic } from "@/components/ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const footerSkills = [
  "Frontend Developer",
  "WordPress Specialist",
  "React Interfaces",
  "Gutenberg Systems",
  "Performance First",
];
function MarqueeLine() {
  return (
    <div className="cinematic-footer__marquee-line">
      {footerSkills.map((skill) => (
        <Fragment key={skill}>
          <span>{skill}</span>
          <i>✦</i>
        </Fragment>
      ))}
    </div>
  );
}

export function CinematicFooter() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const spacer = spacerRef.current;
    const footer = footerRef.current;
    const page = document.querySelector<HTMLElement>(".page-content");
    if (!spacer || !footer || !page) return;
    const targets = footer.querySelectorAll("[data-footer-reveal]");
    const watermark = footer.querySelector("[data-footer-watermark]");
    const context = gsap.context(() => {
      gsap.fromTo(
        page,
        { y: 0 },
        {
          y: -96,
          ease: "none",
          scrollTrigger: {
            trigger: spacer,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      gsap.fromTo(
        targets,
        { y: 54, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: spacer,
            start: "top 72%",
            end: "top 24%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      if (watermark)
        gsap.fromTo(
          watermark,
          { y: "13vh", scale: 0.86, opacity: 0 },
          {
            y: "0vh",
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: spacer,
              start: "top bottom",
              end: "top 8%",
              scrub: true,
            },
          },
        );
      ScrollTrigger.refresh();
    }, footer);
    return () => context.revert();
  }, []);
  return (
    <>
      <div
        ref={spacerRef}
        className="footer-reveal-spacer"
        aria-hidden="true"
      />
      <footer ref={footerRef} className="cinematic-footer">
        <div className="cinematic-footer__aurora" />
        <div className="cinematic-footer__grid" />
        <div data-footer-watermark className="cinematic-footer__watermark">
          ARBAZ
        </div>
        <div className="cinematic-footer__top" data-footer-reveal>
          <a href="#top" className="logo">
            <BrandLogo />
            <span className="logo-text">
              Arbaz Mulla<small>Frontend Developer</small>
            </span>
          </a>
          <span className="cinematic-footer__signature">
            Designed with intent
            <br />
            Developed with care
          </span>
        </div>
        <div className="cinematic-footer__marquee">
          <div className="cinematic-footer__marquee-track">
            <MarqueeLine />
            <MarqueeLine />
          </div>
        </div>
        <div className="cinematic-footer__center">
          <p className="cinematic-footer__eyebrow" data-footer-reveal>
            Have something in mind?
          </p>
          <h2 className="cinematic-footer__title" data-footer-reveal>
            READY TO
            <br />
            BEGIN?
          </h2>
          <div data-footer-reveal>
            <div className="cinematic-footer__actions">
              <Magnetic
                as="a"
                href="mailto:arbazmulla9619@gmail.com"
                className="footer-pill"
              >
                Email me{" "}
                <span className="footer-pill__icon">
                  <ArrowIcon />
                </span>
              </Magnetic>
              <Magnetic
                as="a"
                href="/arbaz-mulla-resume.pdf"
                download
                className="footer-pill"
              >
                Download résumé{" "}
                <span className="footer-pill__icon">
                  <ArrowIcon down />
                </span>
              </Magnetic>
            </div>
            <div className="cinematic-footer__socials">
              <Magnetic
                as="a"
                href="https://www.linkedin.com/in/arbazmulla96"
                target="_blank"
                rel="noreferrer"
                className="footer-pill footer-pill--small"
              >
                LinkedIn ↗
              </Magnetic>
              <Magnetic
                as="a"
                href="https://github.com/mulla-arbaz"
                target="_blank"
                rel="noreferrer"
                className="footer-pill footer-pill--small"
              >
                GitHub ↗
              </Magnetic>
            </div>
          </div>
        </div>
        <div className="cinematic-footer__bottom" data-footer-reveal>
          <div className="cinematic-footer__copyright">
            © 2026 Arbaz Mulla. All rights reserved.
            <br />
            <span>Pune, Maharashtra · India — IST</span>
          </div>
          <nav className="cinematic-footer__legal" aria-label="Legal">
            <a href="#">Privacy Policy</a>
            <span>|</span>
            <a href="#">Terms</a>
          </nav>
          <div className="footer-pill footer-pill--credit">
            Crafted with <span className="cinematic-footer__heart">♥</span> by{" "}
            <strong>Arbaz Mulla</strong>
          </div>
          <Magnetic
            as="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="footer-pill footer-pill--round"
            aria-label="Back to top"
          >
            <ArrowIcon up />
          </Magnetic>
        </div>
      </footer>
    </>
  );
}
