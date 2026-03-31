import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Marquee from "react-fast-marquee";
import { skills, marqueeItems } from "../data";
import "./styles/Skills.css";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".skills-head > *",
        { y:30, opacity:0 },
        { y:0, opacity:1, duration:0.7, stagger:0.1, ease:"power3.out",
          scrollTrigger: { trigger: sectionRef.current, start:"top 75%" } }
      );
      gsap.fromTo(".skill-card",
        { y:40, opacity:0, scale:0.95 },
        { y:0, opacity:1, scale:1, duration:0.6, stagger:0.08, ease:"power3.out",
          scrollTrigger: { trigger:".skills-grid", start:"top 80%" } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="skills-section" ref={sectionRef} id="skills">
      {/* Marquee rows */}
      <div className="marquee-wrap">
        <Marquee gradient={false} speed={40} pauseOnHover>
          {marqueeItems.map((item) => (
            <span className="m-item" key={item}>{item}<span className="m-dot">·</span></span>
          ))}
        </Marquee>
        <Marquee gradient={false} speed={30} direction="right" pauseOnHover>
          {[...marqueeItems].reverse().map((item) => (
            <span className="m-item m-item--alt" key={item+"r"}>{item}<span className="m-dot">·</span></span>
          ))}
        </Marquee>
      </div>

      {/* Grid */}
      <div className="section-container">
        <div className="skills-head">
          <p className="section-label">// technical skills</p>
          <h2 className="section-title">What I <em>Build With</em></h2>
        </div>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-card" key={s.category}>
              <div className="skill-icon">{s.icon}</div>
              <div className="skill-cat">{s.category}</div>
              <div className="skill-tags">
                {s.items.map((item) => (
                  <span className="s-tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
