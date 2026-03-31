import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./styles/Landing.css";

const Landing = () => {
  const tagRef  = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef  = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.6 });
    tl.fromTo(tagRef.current,  { y:20, opacity:0 }, { y:0, opacity:1, duration:0.6, ease:"power3.out" })
      .fromTo(nameRef.current, { y:40, opacity:0 }, { y:0, opacity:1, duration:0.8, ease:"power3.out" }, "-=0.3")
      .fromTo(subRef.current,  { y:20, opacity:0 }, { y:0, opacity:1, duration:0.6, ease:"power3.out" }, "-=0.4")
      .fromTo(ctaRef.current,  { y:20, opacity:0 }, { y:0, opacity:1, duration:0.6, ease:"power3.out" }, "-=0.3")
      .fromTo(scrollRef.current, { opacity:0 },     { opacity:1, duration:0.5 }, "-=0.1");
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="landing" id="hero">
      <div className="landing-content">
        <span ref={tagRef} className="landing-tag">
          Available for opportunities · New Delhi, India
        </span>

        <h1 ref={nameRef} className="landing-name">
          <span className="n-moin">Moin</span>
          <span className="n-khan">Khan</span>
        </h1>

        <p ref={subRef} className="landing-sub">
          Full Stack Developer &amp; ML Engineer — building from RESTful APIs to deep learning pipelines.
        </p>

        <div ref={ctaRef} className="landing-cta">
          <button className="btn-primary" onClick={() => scrollTo("projects")}>
            View Projects
          </button>
          <a href="mailto:moin46761@gmail.com" className="btn-ghost">
            moin46761@gmail.com
          </a>
        </div>
      </div>

      <div ref={scrollRef} className="scroll-hint">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
};

export default Landing;
