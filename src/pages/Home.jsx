import { useRef, useState, lazy, Suspense } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Link } from "react-router-dom";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import { chapters } from "../lib/chapters";
import { asset } from "../lib/assets";

const HomeScene = lazy(() => import("../components/HomeScene"));

const BEATS = [
  "Sadie Elizabeth Sink",
  "Brenham, Texas — 2002",
  "Broadway, before she was twelve",
  "Hawkins — and the world leaned in",
];

const CAREER = [
  {
    year: "2012",
    title: "Annie · Broadway",
    text: "A ten-year-old from Brenham steps onto a Broadway stage and decides, quietly, that this is the life. The first transfer of self.",
    img: "tl-photo-885.jpg",
  },
  {
    year: "2017",
    title: "Max Mayfield · Stranger Things",
    text: "A girl on a skateboard with a Walkman. The role that turned a theatre kid into a worldwide fixation — and made red hair a symbol.",
    img: "tl-photo-892.jpg",
  },
  {
    year: "2022",
    title: "Ellie · The Whale",
    text: "Venice, a rowboat of grief, and the hardest line in the film. A performer acknowledged as an athlete of the face.",
    img: "tl-photo-904.jpg",
  },
  {
    year: "2023",
    title: "Berlin Nobody · & Beyond",
    text: "From Venice to Berlin — proving that the theatre kid from Brenham could carry any room, any country, any genre. The reel keeps rolling.",
    img: "tl-new.jpg",
  },
];

const BEAUTY = [
  { img: "prologue.jpg", cap: "Portrait — G. Skidmore · CC BY-SA 2.0", arch: true },
  { img: "gal-portrait-1.jpg", cap: "Studio portrait — G. Skidmore · CC BY-SA 3.0" },
  { img: "hero.jpg", cap: "Red carpet — press · CC BY-SA 2.0" },
  { img: "gal-a.jpg", cap: "Photocall — Super Festivals · CC BY 2.0" },
  { img: "gal-b.jpg", cap: "Press line — Super Festivals · CC BY 2.0", wide: true },
  { img: "gal-d.jpg", cap: "Evening — Super Festivals · CC BY 2.0" },
];

export default function Home() {
  const reduced = useReducedMotion();
  const presenceRef = useRef(null);
  const sceneRef = useRef(0);
  const [beat, setBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: presenceRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    sceneRef.current = v;
    const b = v < 0.2 ? 0 : v < 0.45 ? 1 : v < 0.7 ? 2 : 3;
    setBeat(b);
  });

  return (
    <div>
      {/* ============ BANNER (artistic overlapping photos) ============ */}
      <section className="banner" id="top">
        <div className="banner__collage" aria-hidden="true">
          <figure className="banner__photo banner__photo--a">
            <img src={asset("images/opt/2286395.webp")} alt="" loading="eager" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--b">
            <img src={asset("images/opt/3c090ad11d82e9f63225c6fd183464e7.webp")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--c">
            <img src={asset("images/opt/eeb0db2b0043c5aea0dd1f1477f2d6b8.webp")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--d">
            <img src={asset("images/opt/f276641c1a456b30e35466eaf9ed4441.webp")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--e">
            <img src={asset("images/opt/wp11854385.webp")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--f">
            <img src={asset("images/opt/25a10b7dbe0b7146c2e976cc873aa7af.jpg")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--g">
            <img src={asset("images/opt/4a060ab6ddd2bf322168896d9f4c0ec5.jpg")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--h">
            <img src={asset("images/opt/68412f62dac7be9d3328771c93988f22.jpg")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--i">
            <img src={asset("images/opt/cd82b5748118acc3fc0f48f8069fec8b.jpg")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--j">
            <img src={asset("images/opt/aed89e74730e9370753e67c85d0bf9ff.jpg")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
          <figure className="banner__photo banner__photo--k">
            <img src={asset("images/opt/d3a8550f76e2f9df7c2a8248ee0db335.jpg")} alt="" loading="lazy" width="900" height="1200" />
          </figure>
        </div>

        <div className="banner__overlay">
          <p className="banner__eyebrow mono">An online retrospective — MMXXVI</p>
          <h1 className="hero__name banner__name">
            <span className="hero__line hero__line--one">Sadie</span>
            <span className="hero__line hero__line--two">Sink</span>
          </h1>
          <p className="banner__sub mono">
            Her story — told in reels, red carpets &amp; one red-headed miracle
          </p>
        </div>

        <div className="banner__cue" aria-hidden="true">
          <span className="banner__cue-label mono">Descend</span>
          <span className="banner__cue-line" />
        </div>
      </section>

      {/* ============ CAREER ============ */}
      <section className="chapter chapter--paper" id="career">
        <header className="chapter__head">
          <p className="chapter__eyebrow mono">
            <span className="chapter__num">✦</span> The career — a life in transfers
          </p>
          <h2 className="chapter__title font-display">Every role, a becoming</h2>
          <span className="chapter__rule" />
        </header>

        <div className="max-w-shell mx-auto space-y-24">
          {CAREER.map((c, i) => (
            <div key={c.year}>
              <Reveal
                y={50}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <span
                    className="gallery__frame block max-w-[480px] mx-auto aspect-[3/2] rounded-xl overflow-hidden shadow-2xl border border-[rgba(165,132,76,0.25)] group"
                  >
                    <img
                      src={asset(`images/opt/${c.img}`)}
                      alt={`${c.title}`}
                      loading="lazy"
                      width="1000"
                      height="700"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </span>
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <p className="font-mono text-gold text-sm tracking-[0.3em] uppercase">
                    {c.year}
                  </p>
                  <h3
                    className="font-display"
                    style={{ fontSize: "clamp(28px,3.4vw,48px)", marginTop: 10, lineHeight: 1.1 }}
                  >
                    {c.title}
                  </h3>
                  <p className="prologue__text" style={{ marginTop: 18 }}>
                    {c.text}
                  </p>
                </div>
              </Reveal>
              {i < CAREER.length - 1 && (
                <div
                  className="flex items-center justify-center gap-4 pt-16 md:pt-20 opacity-50"
                  aria-hidden="true"
                >
                  <span className="h-px w-20 md:w-32 bg-gradient-to-r from-transparent to-gold" />
                  <span className="font-mono text-gold text-xs">✦</span>
                  <span className="h-px w-20 md:w-32 bg-gradient-to-l from-transparent to-gold" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Marquee />

      {/* ============ BEAUTY ============ */}
      <section className="chapter chapter--cream" id="beauty">
        <header className="chapter__head">
          <p className="chapter__eyebrow mono">
            <span className="chapter__num">✦</span> The beauty — copies of a familiar face
          </p>
          <h2 className="chapter__title font-display">Light, and how she takes it</h2>
          <span className="chapter__rule" />
        </header>

        <div className="max-w-shell mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {BEAUTY.map((b, i) => (
            <Reveal
              key={b.img}
              className="group"
              y={50}
              delay={(i % 3) * 0.08}
            >
              <span
                className={`gallery__frame block mx-auto ${
                  b.arch
                    ? "gallery__frame--arch aspect-[3/4] max-w-[340px]"
                    : b.wide
                    ? "aspect-[4/3] max-w-[420px] rounded-xl"
                    : "aspect-[3/4] max-w-[340px] rounded-xl"
                } overflow-hidden shadow-xl border border-[rgba(165,132,76,0.18)] transition-all duration-500 group-hover:border-[rgba(165,132,76,0.45)] group-hover:shadow-2xl`}
              >
                <img
                  src={asset(`images/opt/${b.img}`)}
                  alt={b.cap}
                  loading="lazy"
                  width="900"
                  height="1200"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </span>
              <figcaption className="figcap mono text-center mt-3">{b.cap}</figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="prologue__text" delay={0.1} style={{ maxWidth: "62ch", margin: "56px auto 0", textAlign: "center" }}>
          “She is the rare performer who looks most like herself <em>as somebody
          else.</em>” The camera finds her everywhere — and everywhere, she is
          unmistakably, defiantly herself.
        </Reveal>
      </section>

      {/* ============ PRESENCE (Three.js — lowered) ============ */}
      <section className="hero hero--stage" id="presence" ref={presenceRef}>
        <div className="hero__stage-sticky">
          <div className="hero__stage-canvas">
            <Suspense fallback={null}>
              <HomeScene progressRef={sceneRef} reduced={!!reduced} />
            </Suspense>
          </div>
          <div className="hero__stage-veil" aria-hidden="true" />

          <div className="hero__beat" aria-hidden="true">
            <AnimatePresence mode="wait">
              <motion.p
                key={beat}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {BEATS[beat]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="hero__cue" aria-hidden="true">
            <span className="hero__cue-label mono">Descend</span>
            <span className="hero__cue-line" />
          </div>
        </div>
      </section>

      {/* ============ RECENT & NOW ============ */}
      <section className="chapter chapter--paper" id="recent">
        <header className="chapter__head">
          <p className="chapter__eyebrow mono">
            <span className="chapter__num">✦</span> Recent &amp; now — the latest frames
          </p>
          <h2 className="chapter__title font-display">Still in motion</h2>
          <span className="chapter__rule" />
        </header>

        <div className="max-w-shell mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <Reveal className="md:col-span-7" y={50}>
            <span className="gallery__frame block aspect-[16/10] max-w-[560px] mx-auto">
              <img
                src={asset("images/opt/tl-new.jpg")}
                alt="Sadie Sink at a press event"
                loading="lazy"
                width="720"
                height="480"
                className="w-full h-full object-cover"
              />
            </span>
            <figcaption className="figcap mono">Press · a new chapter begins</figcaption>
          </Reveal>

          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6">
            <Reveal y={50} delay={0.08} className="group">
              <span className="gallery__frame block aspect-[3/4] max-w-[320px] mx-auto rounded-xl overflow-hidden shadow-xl border border-[rgba(165,132,76,0.2)]">
                <img
                  src={asset("images/opt/gal-paleyfest.jpg")}
                  alt="Sadie Sink at PaleyFest 2018 with the Stranger Things cast"
                  loading="lazy"
                  width="1000"
                  height="1333"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </span>
              <figcaption className="figcap mono text-center md:text-left mt-2">2018 · PaleyFest — the Hawkins family</figcaption>
            </Reveal>

            <Reveal y={50} delay={0.16} className="group">
              <span className="gallery__frame block aspect-[3/2] max-w-[360px] mx-auto rounded-xl overflow-hidden shadow-xl border border-[rgba(165,132,76,0.2)]">
                <img
                  src={asset("images/opt/gal-881.jpg")}
                  alt="Sadie Sink posing for a photocall"
                  loading="lazy"
                  width="1200"
                  height="800"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </span>
              <figcaption className="figcap mono text-center md:text-left mt-2">Press · a photocall, mid-laugh</figcaption>
            </Reveal>
          </div>
        </div>

        <Reveal as="blockquote" className="prologue__quote font-display" delay={0.15} style={{ margin: "44px auto 0", maxWidth: "40ch" }}>
          “Some actresses disappear into a role. Sadie Sink drags the role into
          the light, and makes it argue with her.”
        </Reveal>
      </section>

      {/* ============ CHAPTER INDEX ============ */}
      <section className="chapter chapter--cream" id="index">
        <header className="chapter__head">
          <p className="chapter__eyebrow mono">
            <span className="chapter__num">✦</span> The retrospective — five chapters
          </p>
          <h2 className="chapter__title font-display">Begin the reel</h2>
          <span className="chapter__rule" />
          <p className="chapter__hint mono" style={{ marginTop: 18 }}>
            choose a chapter — or simply descend
          </p>
        </header>

        <nav className="index" aria-label="Chapters">
          {chapters.map((c) => (
            <Link key={c.slug} to={`/${c.slug}`} className="index__row">
              <span className="index__num">{c.num}</span>
              <span className="index__title font-display">
                {c.title}
                <small>{c.sub}</small>
              </span>
              <span className="index__arrow">→</span>
            </Link>
          ))}
          <Link to="/credits" className="index__row">
            <span className="index__num">✦</span>
            <span className="index__title font-display">
              Credits &amp; colophon
              <small>The people behind the frames</small>
            </span>
            <span className="index__arrow">→</span>
          </Link>
        </nav>
      </section>
    </div>
  );
}
