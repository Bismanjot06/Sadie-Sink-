import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const CARDS = [
  { n: "001", year: "2012", role: "Duffy → Annie", project: "Broadway · “Annie”", blurb: "A seven-year-old in a leotard and tap shoes the size of envelopes — first in the ensemble of “Duffy”, finally in the title role itself.", img: "tl-photo-885.jpg" },
  { n: "002", year: "2015", role: "Suzanne Ballard", project: "Television · “American Odyssey”", blurb: "Her first taste of camera crews and trailers — a wartime drama where a girl learns to wait for news.", img: "tl-photo-890.jpg" },
  { n: "003", year: "2017", role: "Max Mayfield", project: "Netflix · “Stranger Things” S2", blurb: "A new girl rides into Hawkins on a skateboard with a stepbrother’s shadow and a Walkman turn to 1986. The world has never been the same.", img: "tl-photo-892.jpg" },
  { n: "004", year: "2021", role: "Ziggy Berman", project: "Netflix · “Fear Street” 94 / 78 / 66", blurb: "Three stitches of the same curse — a leather-jacket outsider who out-survives every slasher beat the series can throw.", img: "tl-photo-893.jpg" },
  { n: "005", year: "2021", role: "Her", project: "Short film · “All Too Well” — dir. T. Swift", blurb: "Fifteen minutes, one scarf, a whole autumn of grief. A short film that reminded everyone that actresses are athletes of the face.", img: "tl-photo-898.jpg", swift: true },
  { n: "006", year: "2021", role: "Regan Abbott", project: "Film · “A Quiet Place Part II”", blurb: "Silence is survival; fury is louder. As Regan, she carries the sequel’s heart — and its hearing aids — into a monster’s tide.", img: "tl-photo-901.jpg" },
  { n: "007", year: "2022", role: "Ellie", project: "Film · “The Whale” — dir. D. Aronofsky", blurb: "Venice, a rowboat of grief, and a daughter delivering the hardest line in the film: “People don’t like to see a mess.”", img: "tl-photo-904.jpg" },
  { n: "008", year: "2025", role: "O’Dessa", project: "Film · “O’Dessa” — a rock odyssey", blurb: "A travelling muse with a guitar and a mission — her fiercest, weirdest, most musical gamble yet.", img: "tl-photo-906.jpg" },
  { n: "009", year: "2025", role: "The End — S5", project: "Netflix · “Stranger Things” · The finale", blurb: "Five seasons and a Guinness World Record for the most-watched premiere in streaming history later, the tomboy from Hawkins runs one final lap — and the world holds its breath.", stamp: "The<br>end" },
  { n: "010", year: "2026", role: "Brand New Day", project: "Marvel · “Spider-Man: Brand New Day”", blurb: "Her Marvel debut — a redhead walks into the MCU and the role stayed a mystery until opening night. Brenham to Broadway to Hawkins… and now, beyond.", img: "tl-new.jpg", stamp: "To be<br>continued", last: true },
];

export default function Filmography() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [shift, setShift] = useState(0);
  const [hot, setHot] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const spring = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const x = useTransform(spring, [0, 1], [0, -shift]);
  const progressW = useTransform(spring, [0, 1], ["0%", "100%"]);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const padL = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const avail = window.innerWidth - padL * 2;
      setShift(Math.max(0, track.scrollWidth - avail));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const vw = window.innerWidth;
      if (vw <= 1080) return; // vertical layout on mobile
      const cards = trackRef.current?.querySelectorAll(".card");
      if (!cards) return;
      let idx = -1;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        if (cx > vw * 0.3 && cx < vw * 0.75) idx = i;
      });
      setHot(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="chapter chapter--paper" id="filmography">
      <Reveal as="p" className="prologue__text" style={{ maxWidth: "64ch", margin: "0 auto clamp(40px,6vh,70px)", textAlign: "center" }}>
        Every role was a transfer of self. Scroll the reel and watch her step out
        of one life and into the next — a shaved head, a hearing aid, a scarf, a
        guitar. Ten exits, ten entrances.
      </Reveal>

      <div className="film" ref={sectionRef}>
        <div className="film__viewport" id="filmViewport">
          <header className="chapter__head chapter__head--film">
            <p className="chapter__eyebrow mono">
              <span className="chapter__num">II</span> Chapter two — the filmography
            </p>
            <h2 className="chapter__title font-display">Every role, a transfer</h2>
            <span className="chapter__rule" />
            <p className="chapter__hint mono">keep scrolling — the reel advances</p>
          </header>

          <motion.div className="film__track" id="filmTrack" ref={trackRef} style={{ x }}>
            {CARDS.map((c, i) => (
              <article
                key={c.n}
                className={`card ${c.swift ? "card--swift" : ""} ${
                  c.last ? "card--last card--new" : ""
                } ${i === 0 ? "card--first" : ""} ${hot === i ? "is-hot" : ""}`}
              >
                <p className="card__index mono">№ {c.n}</p>
                <p className="card__year font-display">{c.year}</p>
                <p className="card__role font-display">{c.role}</p>
                <p className="card__project mono">{c.project}</p>
                <p className="card__blurb">{c.blurb}</p>
                {c.img && (
                  <figure className="card__img">
                    <img
                      src={`/images/opt/${c.img}`}
                      alt={`Sadie Sink — ${c.role}`}
                      loading="lazy"
                      width="720"
                      height="480"
                    />
                  </figure>
                )}
                {c.stamp && (
                  <span
                    className="card__stamp font-display"
                    dangerouslySetInnerHTML={{ __html: c.stamp }}
                  />
                )}
              </article>
            ))}
          </motion.div>

          <div className="film__progress" aria-hidden="true">
            <motion.i style={{ width: progressW }} />
          </div>
        </div>
      </div>

      <section className="chapter chapter--beige" id="filmography-after" style={{ textAlign: "left" }}>
        <div className="max-w-shell mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <span className="gallery__frame">
              <img
                src="/images/opt/note-whale.jpg"
                alt="Sadie Sink presenting The Whale in Venice"
                loading="lazy"
                width="403"
                height="471"
              />
            </span>
            <figcaption className="figcap mono">“The Whale” — P.L. Cassarino · CC BY-SA 4.0</figcaption>
          </Reveal>
          <div>
            <Reveal as="p" className="chapter__eyebrow mono" style={{ justifyContent: "flex-start" }}>
              <span className="chapter__num">II</span> After the reel
            </Reveal>
            <Reveal as="h3" className="chapter__title font-display" delay={0.05} style={{ fontSize: "clamp(30px,4vw,56px)", marginTop: 18 }}>
              The hardest line
            </Reveal>
            <Reveal as="p" className="prologue__text" delay={0.1} style={{ marginTop: 22 }}>
              “People don’t like to see a mess.” In Venice, as Ellie, she delivered
              it like a verdict — and the room understood the daughter was the
              only honest person left. That is the transfer the reel cannot show:
              not the costume, but the conscience.
            </Reveal>
            <Reveal as="p" className="prologue__text" delay={0.15} style={{ marginTop: 22 }}>
              From Annie to the Upside Down to a rock odyssey and beyond, the through
              line was never the genre. It was the refusal to phone it in.
            </Reveal>
          </div>
        </div>
      </section>
    </section>
  );
}
