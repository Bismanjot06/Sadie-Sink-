import Reveal from "../components/Reveal";
import { asset } from "../lib/assets";

const ITEMS = [
  { cls: "gallery__item--tall", frame: "gallery__frame--arch", img: "gal-portrait-1.jpg", cap: "001 · Portrait — G. Skidmore · CC BY-SA 3.0", w: 900, h: 1200 },
  { cls: "gallery__item--b", img: "gal-a.jpg", cap: "002 · Photocall — Super Festivals · CC BY 2.0", w: 880, h: 1100 },
  { cls: "gallery__item--c", frame: "gallery__frame--wide", img: "gal-b.jpg", cap: "003 · Press line — Super Festivals · CC BY 2.0", w: 1000, h: 667 },
  { cls: "gallery__item--d", img: "gal-c.jpg", cap: "004 · Evening — Super Festivals · CC BY 2.0", w: 880, h: 1100 },
  { cls: "gallery__item--e", frame: "gallery__frame--wide", img: "gal-d.jpg", cap: "005 · Mid-gesture — Super Festivals · CC BY 2.0", w: 1000, h: 667 },
  { cls: "gallery__item--f", img: "gal-e.jpg", cap: "006 · Close — Super Festivals · CC BY 2.0", w: 880, h: 1100 },
  { cls: "gallery__item--g", frame: "gallery__frame--wide gallery__frame--la", img: "gal-f.jpg", cap: "007 · The pose — Super Festivals · CC BY 2.0", w: 1200, h: 800 },
  { cls: "gallery__item--h", frame: "gallery__frame--widest", img: "gal-group.jpg", cap: "008 · With the Hawkins cast — G. Skidmore · CC BY-SA 2.0", w: 1400, h: 933 },
  { cls: "gallery__item--i", img: "gal-paleyfest.jpg", cap: "009 · PaleyFest ’18 — C. Roth · CC BY-SA 4.0 — the newest frame in the archive", w: 1000, h: 1333 },
  { cls: "gallery__item--j", frame: "gallery__frame--wide", img: "gal-881.jpg", cap: "010 · Photocall — Super Festivals · CC BY 2.0", w: 1200, h: 800 },
];

const NOTES = [
  { img: "note-venice.jpg", cap: "Venice ’22 — P.L. Cassarino · CC BY-SA 4.0" },
  { img: "note-whale.jpg", cap: "“The Whale” — P.L. Cassarino · CC BY-SA 4.0" },
];

export default function Frames() {
  return (
    <section className="chapter chapter--cream" id="gallery">
      <header className="chapter__head">
        <p className="chapter__eyebrow mono">
          <span className="chapter__num">IV</span> Chapter four — behind the frames
        </p>
        <h2 className="chapter__title font-display">Copies of a familiar face</h2>
        <span className="chapter__rule" />
      </header>

      <Reveal as="p" className="prologue__text" style={{ maxWidth: "64ch", margin: "0 auto clamp(40px,6vh,70px)", textAlign: "center" }}>
        A face, photocopied a thousand times by a thousand lenses — and somehow
        never the same twice. These are the frames we kept. Scroll slowly; each
        one is a different woman wearing the same impossible hair.
      </Reveal>

      <div className="gallery">
        {ITEMS.map((it) => (
          <Reveal key={it.img} className={`gallery__item ${it.cls}`} y={56}>
            <span className={`gallery__frame ${it.frame || ""}`}>
              <img
                src={asset(`images/opt/${it.img}`)}
                alt={it.cap}
                loading="lazy"
                width={it.w}
                height={it.h}
              />
            </span>
            <figcaption className="figcap mono">{it.cap}</figcaption>
          </Reveal>
        ))}

        <Reveal className="gallery__notes" y={40}>
          <p className="gallery__notes-title mono">Filed in the archive</p>
          {NOTES.map((n) => (
            <figure className="gallery__note" key={n.img}>
              <span className="gallery__note-img">
                <img src={asset(`images/opt/${n.img}`)} alt={n.cap} loading="lazy" />
              </span>
              <figcaption className="figcap mono">{n.cap}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>

      <section className="chapter chapter--paper" id="frames-venice">
        <div className="max-w-shell mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <Reveal className="md:col-span-7" y={50}>
            <span className="gallery__frame gallery__frame--wide">
              <img
                src={asset("images/opt/note-venice.jpg")}
                alt="Sadie Sink at the Venice International Film Festival"
                loading="lazy"
                width="700"
                height="667"
              />
            </span>
            <figcaption className="figcap mono">
              Venice ’22 — P.L. Cassarino · CC BY-SA 4.0
            </figcaption>
          </Reveal>
          <div className="md:col-span-5">
            <Reveal as="p" className="chapter__eyebrow mono" style={{ justifyContent: "flex-start" }}>
              <span className="chapter__num">IV</span> From the lagoon
            </Reveal>
            <Reveal as="h3" className="chapter__title font-display" delay={0.05} style={{ fontSize: "clamp(28px,3.4vw,48px)", marginTop: 16 }}>
              Venice, 2022
            </Reveal>
            <Reveal as="p" className="prologue__text" delay={0.1} style={{ marginTop: 20 }}>
              The festival circuit is where a performer stops being a character
              and becomes a presence. In Venice, promoting “The Whale,” she met
              the press with the composure of someone who already knew the line
              would land.
            </Reveal>
            <Reveal as="p" className="prologue__text" delay={0.15} style={{ marginTop: 20 }}>
              The photograph barely needs a caption. It is the same face from the
              red carpet in Austin, in London, in Hawkins — and not.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="chapter chapter--cream" id="frames-note">
        <Reveal as="blockquote" className="prologue__quote font-display" style={{ maxWidth: "44ch", margin: "0 auto" }}>
          “Some actresses disappear into a role. Sadie Sink drags the role into
          the light, and makes it argue with her.”
        </Reveal>
      </section>
    </section>
  );
}
