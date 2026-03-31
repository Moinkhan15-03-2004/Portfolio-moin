import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data";
import "./styles/Projects.css";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".proj-head > *",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
      );
      gsap.fromTo(".project-card",
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".projects-grid", start: "top 80%" } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="projects-section" ref={sectionRef} id="projects">
      <div className="section-container">
        <div className="proj-head">
          <p className="section-label">// projects</p>
          <h2 className="section-title">Things I've <em>Built</em></h2>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.id}>
              <div className="project-thumb" style={{ background: p.gradient }}>
                <span className="proj-num">{p.id}</span>
                <span className="proj-emoji">{p.emoji}</span>
                <div className="proj-accent-line" style={{ background: p.color }} />
              </div>
              <div className="project-body">
                <div className="project-header">
                  <div>
                    <div className="project-name">{p.name}</div>
                    <div className="project-sub">{p.subtitle}</div>
                  </div>
                  <div className="project-links">
                    <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <FiGithub />
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label="Live">
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-stack">
                  {p.stack.map((t) => (
                    <span className="stack-tag" key={t}
                      style={{ borderColor: p.color + "55", color: p.color, background: p.color + "10" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
