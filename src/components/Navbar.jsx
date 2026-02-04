import "../css/Navbar.css";
import { useState, useEffect, useRef } from "react";

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  // on mount add a ready class to animate nav items (staggered via CSS)
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    // slight timeout so styles apply after initial render
    setTimeout(() => el.classList.add('ready'), 80);
    return () => el.classList.remove('ready');
  }, []);
  const items = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Project", href: "#project" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="navbar">
      <h2 className="logo">Manu M N<span className="logo-dot">.</span></h2>

      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`hamburger ${open ? "open" : ""}`} />
      </button>

      <ul className={`nav-list ${open ? "open" : ""}`} ref={navRef}>
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={() => setOpen(false)}
              className={active === item.href.replace(/^#/, "") ? "active" : ""}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// add navRef inside component scope
