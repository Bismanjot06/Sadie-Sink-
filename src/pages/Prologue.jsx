import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "../components/Reveal";
import { asset } from "../lib/assets";

const VH = typeof window !== "undefined" ? window.innerHeight : 800;

export default function Prologue() {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-46, 46]);

  return (
    <section className="chapter chapter--cream" id="prologue">
      <header className="chapter__head">
        <p className="chapter__eyebrow mono">
          <span className="chapter__num">I</span> Chapter one — the prologue
        </p>
        <h2 className="chapter__title font-display">Where it began</h2>
        <span className="chapter__rule" />
      </header>

      <div className="prologue__grid">
        <Reveal className="prologue__fig" y={60}>
          <span className="prologue__frame" id="prologueFrame" ref={frameRef}>
            <motion.img
              src={asset("images/opt/prologue.jpg")}
              alt="Portrait of Sadie Sink in an elegant black dress"
              loading="lazy"
              width="1100"
              height="1467"
              style={{ scale: 1.12, y: imgY }}
            />
          </span>
          <figcaption className="figcap mono">
            Portrait — Gage Skidmore · C.C. BY-SA 2.0
          </figcaption>
        </Reveal>

        <div className="prologue__body">
          <Reveal as="p" className="prologue__drop font-display" y={40}>
            <span className="prologue__dropcap font-display">T</span>exas gives its
            girls strong jaws and strong winds. Brenham gave the world a redhead
            with a runway stride and a lion’s steadiness — a girl who, at ten
            years old, stood on a Broadway stage in <em>Annie</em> and decided,
            quite simply, that this was the life she was meant to live.
          </Reveal>

          <Reveal as="p" className="prologue__text" delay={0.05}>
            The career that followed reads less like a biography and more like a
            fever-dream filmography: a fierce summer camp survivor in a horror
            trilogy, the heartbreak of an autumn scarf in a ten-minute film, a daughter
            clawing at her father in a Venice drama — and, of course, the tomboy
            with the Walkman who runs uphill into a storm.
          </Reveal>

          <Reveal as="blockquote" className="prologue__quote font-display" delay={0.1}>
            “She is the rare performer who looks most like herself{" "}
            <em>as somebody else.”</em>
          </Reveal>
          <Reveal as="p" className="prologue__quote-src mono" delay={0.15}>
            — A critic’s note, scribbled at a premiere
          </Reveal>

          <Reveal className="dossier mono" delay={0.1}>
            <p className="dossier__title mono">The dossier</p>
            <div className="dossier__row">
              <span>Name</span>
              <b>Sadie Elizabeth Sink</b>
            </div>
            <div className="dossier__row">
              <span>Born</span>
              <b>16 April 2002 · Brenham, TX</b>
            </div>
            <div className="dossier__row">
              <span>Debuted</span>
              <b>Broadway, “Annie” — 2012</b>
            </div>
            <div className="dossier__row">
              <span>Known for</span>
              <b>Stranger Things · The Whale · Fear Street</b>
            </div>
            <div className="dossier__row">
              <span>Trademark</span>
              <b>The red, the defiance, the quiet</b>
            </div>
            <div className="dossier__row">
              <span>Siblings</span>
              <b>Four — Mitchell, Spencer, Caleb, Jacey</b>
            </div>
          </Reveal>
        </div>
      </div>

      <section className="chapter chapter--paper" id="prologue-more">
        <header className="chapter__head">
          <p className="chapter__eyebrow mono">
            <span className="chapter__num">I</span> The making of — a girl with a plan
          </p>
          <h2 className="chapter__title font-display">Three rooms, one career</h2>
          <span className="chapter__rule" />
        </header>

        <div className="max-w-shell mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal className="prologue__fig" y={56}>
            <span className="prologue__frame">
              <img
                src={asset("images/opt/gal-portrait-1.jpg")}
                alt="Studio portrait of Sadie Sink"
                loading="lazy"
                width="900"
                height="1200"
              />
            </span>
            <figcaption className="figcap mono">
              Portrait — G. Skidmore · CC BY-SA 3.0
            </figcaption>
          </Reveal>

          <div>
            <Reveal as="p" className="prologue__text">
              Before the monsters, before the red carpets, there was a rehearsal room.
              Sadie Sink learned the craft the old way — eight shows a week, a
              call sheet at dawn, and the quiet discipline of knowing your light
              cue by heart.
            </Reveal>
            <Reveal as="p" className="prologue__text" delay={0.08}>
              What follows is less a résumé than a route — three rooms she walked
              through, each one bigger than the last, each one insisting she
              belonged.
            </Reveal>

            <Reveal className="mt-10" delay={0.12}>
              <div className="border-l border-[rgba(165,132,76,0.4)] pl-6 space-y-7">
                <div>
                  <p className="font-mono text-gold text-[11px] tracking-[0.3em] uppercase">
                    2002 · Brenham, Texas
                  </p>
                  <p className="prologue__text" style={{ marginTop: 8 }}>
                    Born into a house of five kids and strong wind. The red,
                    the defiance, the quiet — all of it, Texan.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-gold text-[11px] tracking-[0.3em] uppercase">
                    2012 · Broadway, New York
                  </p>
                  <p className="prologue__text" style={{ marginTop: 8 }}>
                    “Annie” at ten years old. A leotard, a spotlight, and the
                    first proof that the room would hold her.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-gold text-[11px] tracking-[0.3em] uppercase">
                    2017 → Hawkins, Indiana
                  </p>
                  <p className="prologue__text" style={{ marginTop: 8 }}>
                    A skateboard and a Walkman. The role that turned a theatre
                    kid into a worldwide fixation.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </section>
  );
}
