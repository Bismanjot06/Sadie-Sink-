import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV = [
  { to: "/prologue", label: "I", text: "Prologue" },
  { to: "/filmography", label: "II", text: "Filmography" },
  { to: "/upside-down", label: "III", text: "Upside Down" },
  { to: "/frames", label: "IV", text: "Frames" },
  { to: "/epilogue", label: "V", text: "Epilogue" },
];

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-head ${solid ? "is-solid" : ""}`} id="siteHead">
      <Link className="site-head__mark" to="/" aria-label="Back to top">
        <span className="site-head__monogram font-display">S</span>
        <span className="site-head__word">Sink · MMXXVI</span>
      </Link>

      <nav className="site-nav mono" aria-label="Chapters">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to}>
            {n.label}&nbsp;&nbsp;{n.text}
          </NavLink>
        ))}
      </nav>

      <Link className="site-head__cta mono" to="/credits">
        Credits&nbsp;<span className="site-head__arrow">↘</span>
      </Link>
    </header>
  );
}
