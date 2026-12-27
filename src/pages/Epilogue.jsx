import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { asset } from "../lib/assets";

export default function Epilogue() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.15, 0.45], [0.96, 1]);
  const y = useTransform(scrollYProgress, [0.15, 0.45], [26, 0]);

  return (
    <>
      <section className="chapter chapter--beige" id="epilogue" ref={ref}>
      <p className="chapter__eyebrow mono chapter__eyebrow--center">
        <span className="chapter__num">V</span> Chapter five — the epilogue
      </p>

      <div className="epilogue__seal" aria-hidden="true">
        <span className="epilogue__seal-quote font-display">"</span>
        <span className="epilogue__seal-star mono">✦</span>
      </div>

      <motion.blockquote
        className="epilogue__quote font-display"
        style={{ opacity, scale, y }}
      >
        Some actresses disappear
        <br />
        <em>into</em> a role.
        <br />
        Sadie Sink drags the role
        <br />
        into the light,
        <br />
        and makes it argue with her.
      </motion.blockquote>

      <Reveal as="p" className="epilogue__note mono" delay={0.1}>
        — End of the retrospective · the story, of course, continues
      </Reveal>
      <Reveal y={20} delay={0.15}>
        <Link className="epilogue__top mono" to="/">
          Return to the top ↑
        </Link>
      </Reveal>
    </section>

    <section className="chapter chapter--paper" id="epilogue-next">
      <header className="chapter__head">
        <p className="chapter__eyebrow mono">
          <span className="chapter__num">V</span> And then — the next reel
        </p>
        <h2 className="chapter__title font-display">Beyond Hawkins</h2>
        <span className="chapter__rule" />
      </header>

      <div className="max-w-shell mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <Reveal y={50} className="group">
          <span className="gallery__frame block aspect-[3/2] max-w-[500px] mx-auto rounded-xl overflow-hidden shadow-2xl border border-[rgba(165,132,76,0.25)]">
            <img
              src={asset("images/opt/tl-new.jpg")}
              alt="Sadie Sink at a press event"
              loading="lazy"
              width="720"
              height="480"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </span>
          <figcaption className="figcap mono text-center mt-3">
            Press · a portrait through time
          </figcaption>
        </Reveal>

        <div>
          <Reveal as="p" className="prologue__text">
            Brenham to Broadway to Hawkins… and beyond. From Venice's red carpet to
            Berlin's indie scene — a fitting journey for an actress who has always been
            most herself as somebody else.
          </Reveal>
          <Reveal as="p" className="prologue__text" delay={0.08} style={{ marginTop: 22 }}>
            Whatever the role, the tell is the same: a steadiness, a defiance, a
            quiet. The retrospective ends here, but the reel does not. It simply
            rolls on, frame after frame, into a future none of us can quite see
            yet — and she will be the first to find the light in it.
          </Reveal>
          <Reveal as="blockquote" className="prologue__quote font-display" delay={0.14} style={{ marginTop: 34 }}>
            “The story, of course, <em>continues.”</em>
          </Reveal>
        </div>
      </div>
      </section>
    </>
  );
}
