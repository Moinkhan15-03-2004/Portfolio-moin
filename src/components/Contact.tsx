import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiMail, FiPhone, FiGithub } from "react-icons/fi";
import { personalInfo } from "../data";
import "./styles/Contact.css";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-inner > *",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="contact-section" ref={sectionRef} id="contact">
      <div className="section-container">
        <div className="contact-inner">
          <p className="section-label">// contact</p>
          <h2 className="section-title">Let's <em>Connect</em></h2>
          <p className="contact-sub">
            Open to internships, freelance projects, and full-time opportunities.<br />
            Let's build something great together.
          </p>
          <div className="contact-links">
            <a href={`mailto:${personalInfo.email}`} className="contact-link">
              <FiMail /> {personalInfo.email}
            </a>
            <a href={`tel:${personalInfo.phone}`} className="contact-link">
              <FiPhone /> {personalInfo.phone}
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-link">
              <FiGithub /> GitHub
            </a>
          </div>
          <a href={`mailto:${personalInfo.email}`} className="contact-cta">
            Say Hello →
          </a>
        </div>
        <footer className="contact-footer">
          <span>© 2025 Moin Khan</span>
          <span>New Delhi, India</span>
          <span>Built with React + Three.js</span>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
