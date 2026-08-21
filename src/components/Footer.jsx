import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="footer" id="credits">
      <div className="footer__band" aria-hidden="true" />
      <div className="footer__veil" aria-hidden="true" />

      <Reveal as="p" className="footer__big font-display" y={20}>
        Sadie&nbsp;Sink
      </Reveal>

      <div className="footer__grid">
        <div className="footer__col">
          <p className="footer__col-title mono">The retrospective</p>
          <p className="footer__text">
            An unofficial, fan-made celebration of the career of actress Sadie
            Sink — written and built as a single evening’s scroll through
            photojournalism archives.
          </p>
        </div>

        <div className="footer__col footer__col--credit">
          <p className="footer__col-title mono">Photograph credits</p>
          <ul className="footer__credit-list">
            <li>
              Red carpet &amp; press shots — <b>Gage Skidmore</b> · CC BY-SA 2.0 /
              3.0
            </li>
            <li>
              Photocall series — <b>Super Festivals</b> · CC BY 2.0
            </li>
            <li>
              Venice ’22 stills — <b>Pietro Luca Cassarino</b> · CC BY-SA 4.0
            </li>
            <li>
              PaleyFest portrait — <b>Chris Roth</b> · CC BY-SA 4.0
            </li>
          </ul>
          <p className="footer__text footer__text--small">
            All photographs sourced from Wikimedia Commons under Creative
            Commons licences. Monuments of thanks to their photographers.
          </p>
        </div>

        <div className="footer__col footer__col--end">
          <p className="footer__col-title mono">Colophon</p>
          <ul className="footer__credit-list">
            <li>Set in Bodoni Moda, Archivo &amp; IBM Plex Mono</li>
            <li>Built in React · Tailwind · Framer Motion</li>
            <li>Re-cut from a vanilla original</li>
          </ul>
          <Link className="epilogue__top mono" to="/credits" style={{ marginTop: 24 }}>
            Full credits ↑
          </Link>
        </div>
      </div>

      <div className="footer__base">
        <p className="footer__base-left mono">
          Her story · An online retrospective — MMXXVI
        </p>
        <p className="footer__base-right mono">
          Made with restraint, butter &amp; champagne-gold ✦
        </p>
      </div>
    </footer>
  );
}
