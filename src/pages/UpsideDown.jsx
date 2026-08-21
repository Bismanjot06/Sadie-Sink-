import { useRef, useState, lazy, Suspense } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence, useReducedMotion } from "framer-motion";
import Reveal from "../components/Reveal";

const UpsideDownScene = lazy(() => import("../components/UpsideDownScene"));

const WORDS = [
  "Hawkins,",
  "1986.",
  "A",
  "girl",
  "who",
  "runs",
  "uphill.",
  "A",
  "world",
  "that",
  "turns",
  "beneath",
  "her.",
];

const BEATS = [
  {
    kicker: "The gate hums",
    text: "Somewhere beneath Hawkins, something remembered her name.",
    sub: "Scroll — the upside down wakes",
  },
  {
    kicker: "She reached out",
    text: "A redhead with a Walkman, and a world that answers when you call.",
    sub: "The line between worlds thins",
  },
  {
    kicker: "It breathes",
    text: "Vines, ash, and a quiet that is never, ever quiet.",
    sub: "The other side opens",
  },
  {
    kicker: "She came back changed",
    text: "Max ran uphill — and the whole world ran with her.",
    sub: "End of the descent",
  },
];

export default function UpsideDown() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const gateRef = useRef(0);
  const gateSection = useRef(null);
  const [beat, setBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: gateProgress } = useScroll({
    target: gateSection,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(gateProgress, "change", (v) => {
    gateRef.current = v;
    const b = v < 0.25 ? 0 : v < 0.5 ? 1 : v < 0.75 ? 2 : 3;
    setBeat(b);
  });

  const items = WORDS.map((w, i) => {
    const center = (i + 0.6) / WORDS.length;
    const o = useTransform(
      scrollYProgress,
      [Math.max(0, center - 0.12), center, Math.min(1, center + 0.06)],
      [0.07, 1, 1]
    );
    const y = useTransform(
      scrollYProgress,
      [Math.max(0, center - 0.12), center],
      [18, 0]
    );
    return { w, o, y };
  });

  const headOpacity = useTransform(scrollYProgress, [0, 0.28], [0.12, 1]);
  const bgY = useTransform(scrollYProgress, [0, 1], [-90, 90]);

  return (
    <>
      <section className="chapter chapter--dark" id="upsidedown" ref={sectionRef}>
        <motion.div
          className="dark__bg"
          id="darkBg"
          style={{ y: bgY, scale: 1.12 }}
          aria-hidden="true"
        />
        <div className="dark__gradient" aria-hidden="true" />

        <header className="chapter__head chapter__head--dark">
          <p className="chapter__eyebrow mono">
            <span className="chapter__num">III</span> Chapter three — the upside down
          </p>
          <motion.h2
            className="chapter__title font-display"
            id="scrubHead"
            style={{ opacity: headOpacity }}
          >
            "The hill that<br />never ends."
          </motion.h2>
          <span className="chapter__rule chapter__rule--gold" />
        </header>

        <div className="dark__words font-display" id="wordsScrub">
          {items.map((it, i) => (
            <motion.span
              key={i}
              style={{ opacity: it.o, y: it.y }}
              className={
                i === 1 || i === 2
                  ? "dark-word-gold"
                  : i === 5
                  ? "dark-word-italic"
                  : ""
              }
            >
              {it.w}
            </motion.span>
          ))}
        </div>

        <Reveal className="dark__stats" y={30}>
          <div className="dark__stat">
            <p className="dark__stat-num font-display">335M</p>
            <p className="dark__stat-label mono">
              Hours watched — week one,
              <br />
              season four · a GWR
            </p>
          </div>
          <div className="dark__stat">
            <p className="dark__stat-num font-display">5</p>
            <p className="dark__stat-label mono">
              Seasons as Max Mayfield ·
              <br />
              2017 — 2025
            </p>
          </div>
          <div className="dark__stat">
            <p className="dark__stat-num font-display">1986</p>
            <p className="dark__stat-label mono">
              The year of the Upside Down ·
              <br />
              a very bad summer
            </p>
          </div>
        </Reveal>

        <p className="dark__note mono">
          “People don’t like to see a mess.” — but we loved watching her make one.
          Max ran uphill, and the whole world ran with her.
        </p>
      </section>

      {/* ============ THE GATE — 3D STORYTELLING ============ */}
      <section className="gate" ref={gateSection} id="gate">
        <div className="gate__sticky">
          <div className="gate__canvas">
            <Suspense fallback={null}>
              <UpsideDownScene progressRef={gateRef} reduced={!!reduced} />
            </Suspense>
          </div>
          <div className="gate__veil" aria-hidden="true" />

          <div className="gate__beat">
            <p className="gate__intro" style={{ marginBottom: 28 }}>
              III · The descent — an interactive memory of the upside down
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={beat}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="gate__beat-kicker">{BEATS[beat].kicker}</p>
                <p className="gate__beat-text font-display">{BEATS[beat].text}</p>
                <p className="gate__beat-sub">{BEATS[beat].sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="gate__progress" aria-hidden="true">
            {BEATS.map((_, i) => (
              <span key={i} className={i === beat ? "is-on" : ""} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ CLOSING NARRATIVE ============ */}
      <section className="chapter chapter--dark" id="upsidedown-after">
        <div className="dark__gradient" aria-hidden="true" />
        <Reveal as="p" className="prologue__drop font-display" y={40} style={{ maxWidth: "20ch", margin: "0 auto", textAlign: "center", color: "var(--paper)" }}>
          She did not conquer the dark.
          <br />
          <em style={{ color: "var(--gold-soft)" }}>She learned its weather.</em>
        </Reveal>
        <Reveal as="p" className="prologue__text" delay={0.1} style={{ maxWidth: "56ch", margin: "34px auto 0", textAlign: "center", color: "rgba(246,242,234,0.72)" }}>
          The genius of Max Mayfield was never in the special effects. It was in
          the stillness before the storm — the way Sadie Sink let a single look
          carry the weight of an entire town’s dread. Hawkins was a set. She made
          it a feeling. And when the gate finally closed, we understood we had
          been watching a performer become a myth, one red-headed miracle at a time.
        </Reveal>
      </section>
    </>
  );
}
