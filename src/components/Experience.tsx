import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience, certifications } from "../data";
import "./styles/Experience.css";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".exp-head > *",
        { y:30, opacity:0 },
        { y:0, opacity:1, duration:0.7, stagger:0.1, ease:"power3.out",
          scrollTrigger:{ trigger:sectionRef.current, start:"top 75%" } }
      );
      gsap.fromTo(".timeline-item",
        { x:-40, opacity:0 },
        { x:0, opacity:1, duration:0.7, stagger:0.15, ease:"power3.out",
          scrollTrigger:{ trigger:".timeline", start:"top 80%" } }
      );
      gsap.fromTo(".cert-card",
        { y:30, opacity:0 },
        { y:0, opacity:1, duration:0.6, stagger:0.1, ease:"power3.out",
          scrollTrigger:{ trigger:".certs-grid", start:"top 85%" } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="experience-section" ref={sectionRef} id="experience">
      <div className="section-container exp-inner">

        {/* LEFT — Timeline */}
        <div className="exp-left">
          <div className="exp-head">
            <p className="section-label">// experience</p>
            <h2 className="section-title">Where I've <em>Worked</em></h2>
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <div className="timeline-item" key={e.id}>
                <div className="tl-dot">{e.id}</div>
                <div className="tl-card">
                  <div className="tl-top">
                    <div>
                      <div className="tl-role">{e.role}</div>
                      <div className="tl-company">{e.company}</div>
                    </div>
                    <div className="tl-meta">
                      <span className="tl-date">{e.period}</span>
                      <span className="tl-type">{e.type}</span>
                    </div>
                  </div>
                  <ul className="tl-points">
                    {e.points.map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Certs */}
        <div className="exp-right">
          <div className="exp-head">
            <p className="section-label">// certifications</p>
            <h2 className="section-title">Recognition &amp; <em>Learning</em></h2>
          </div>
          <div className="certs-grid">
            {certifications.map((c) => (
              <div className="cert-card" key={c.name}>
                <div className="cert-icon">{c.icon}</div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-org">{c.org}</div>
              </div>
            ))}
          </div>
          <div className="achievement-card">
            <span className="ach-icon">🏆</span>
            <div>
              <div className="ach-title">200+ DSA Problems</div>
              <div className="ach-sub">LeetCode &amp; GeeksforGeeks</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
