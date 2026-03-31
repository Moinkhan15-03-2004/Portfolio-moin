import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./styles/Navbar.css";

const NAV_LINKS = [
  { label: "About",      id: "about"      },
  { label: "Skills",     id: "skills"     },
  { label: "Experience", id: "experience" },
  { label: "Projects",   id: "projects"   },
  { label: "Contact",    id: "contact"    },
];

const Navbar = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(ref.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 1.4, ease: "power3.out" }
    );
  }, []);

  const scroll = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav ref={ref} className="navbar">
      <div className="nav-logo" onClick={() => scroll("hero")}>
        <span className="logo-text">MK</span>
        <span className="logo-dot" />
      </div>

      <ul className="nav-links">
        {NAV_LINKS.map((l) => (
          <li key={l.id}>
            <button onClick={() => scroll(l.id)}>{l.label}</button>
          </li>
        ))}
      </ul>

      <a href="mailto:moin46761@gmail.com" className="nav-cta">Hire Me</a>
    </nav>
  );
};

export default Navbar;
