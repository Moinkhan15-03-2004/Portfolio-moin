import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personalInfo, stats } from "../data";
import "./styles/About.css";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-left > *",
        { y:40, opacity:0 },
        { y:0, opacity:1, duration:0.8, stagger:0.12, ease:"power3.out",
          scrollTrigger: { trigger: sectionRef.current, start:"top 75%" } }
      );
      gsap.fromTo(".stat-card",
        { y:30, opacity:0, scale:0.95 },
        { y:0, opacity:1, scale:1, duration:0.6, stagger:0.1, ease:"power3.out",
          scrollTrigger: { trigger:".about-stats", start:"top 80%" } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="about" ref={sectionRef} id="about">
      <div className="section-container about-inner">
        <div className="about-left">
          <p className="section-label">// about me</p>
          <h2 className="section-title">Crafting Code<br />That <em>Ships</em></h2>
          <p className="about-text">{personalInfo.bio}</p>
          <p className="about-text">{personalInfo.bio2}</p>
          <p className="about-location">📍 {personalInfo.location} &nbsp;·&nbsp; 📧 {personalInfo.email}</p>
          <div className="about-badges">
            <span className="badge">B.Tech CSE</span>
            <span className="badge">Bundelkhand University</span>
            <span className="badge">Expected Jun 2026</span>
          </div>
        </div>

        <div className="about-right">
          <div className="about-stats">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
