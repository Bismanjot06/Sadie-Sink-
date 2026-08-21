import Footer from "../components/Footer";
import Reveal from "../components/Reveal";

export default function Credits() {
  return (
    <div>
      <section className="chapter chapter--cream" id="credits-intro" style={{ paddingBottom: 0 }}>
        <header className="chapter__head" style={{ marginBottom: "clamp(40px,6vh,70px)" }}>
          <p className="chapter__eyebrow mono">
            <span className="chapter__num">✦</span> Credits — the colophon
          </p>
          <h2 className="chapter__title font-display">Who made the light</h2>
          <span className="chapter__rule" />
        </header>

        <Reveal as="p" className="prologue__text" style={{ maxWidth: "60ch", margin: "0 auto 20px", textAlign: "center" }}>
          Every frame on this retrospective was sourced from the public archives
          of Wikimedia Commons. No photograph is used for profit; this is a
          fan-made homage, built as a study in editorial motion design.
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
