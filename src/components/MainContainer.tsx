import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../context/LoadingProvider";
import Navbar from "./Navbar";
import Landing from "./Landing";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Contact from "./Contact";
import "./styles/MainContainer.css";

gsap.registerPlugin(ScrollTrigger);

interface Props { children?: ReactNode; }

const MainContainer = ({ children }: Props) => {
  const { isLoading } = useLoading();
  const loaderRef = useRef<HTMLDivElement>(null);
  const glowRef   = useRef<HTMLDivElement>(null);

  /* hide loader when 3D scene is ready */
  useEffect(() => {
    if (!isLoading && loaderRef.current) {
      gsap.to(loaderRef.current, {
        opacity: 0, duration: 0.8, ease: "power2.inOut",
        onComplete: () => {
          if (loaderRef.current) loaderRef.current.style.display = "none";
          document.body.style.overflow = "auto";
        },
      });
    }
  }, [isLoading]);

  /* cursor glow follows mouse */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + "px";
        glowRef.current.style.top  = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* ── Loading screen ─────────────────── */}
      <div ref={loaderRef} className="loader">
        <div className="loader-box">
          <div className="loader-logo">MK</div>
          <div className="loader-bar"><div className="loader-fill" /></div>
          <p className="loader-text">Loading portfolio…</p>
        </div>
      </div>

      {/* ── 3D background canvas ────────────── */}
      {children}

      {/* ── Cursor glow ─────────────────────── */}
      <div ref={glowRef} className="cursor-glow" />

      {/* ── Page content ────────────────────── */}
      <div className="page-wrap">
        <Navbar />
        <main>
          <Landing />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
    </>
  );
};

export default MainContainer;
