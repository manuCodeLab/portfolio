import { useEffect, useState, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [active, setActive] = useState("home");
  const mainRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      entries => {
        // choose the entry with largest intersectionRatio
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) {
            const id = visible.target.id;
            setActive(id);
            activeRef.current = id;
          // update hash without scrolling
          if (typeof window !== "undefined" && window.history && window.history.replaceState) {
            window.history.replaceState(null, "", `#${id}`);
          }
        }
      },
      { threshold: [0.5, 0.6, 0.75, 0.9] }
    );

    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);
 

  return (
    <>
      <Navbar active={active} />

      <main ref={mainRef}>
        <section id="home" className="page">
          <Hero />
        </section>

        <section id="about" className="page">
          <About />
        </section>

        <section id="skills" className="page">
          <Skills />
        </section>

        <section id="project" className="page">
          <Projects />
        </section>

        <section id="contact" className="page">
          <Contact />
        </section>
      </main>
    </>
  );
}
