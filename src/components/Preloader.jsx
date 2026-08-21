import { useEffect, useState } from "react";

const LETTERS = ["S", "A", "D", "I", "E", " ", "S", "I", "N", "K"];

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const fontReady =
      document.fonts && document.fonts.ready
        ? document.fonts.ready
        : Promise.resolve();
    let timer;
    Promise.all([
      fontReady,
      new Promise((r) => setTimeout(r, 700)),
    ]).then(() => {
      const elapsed = performance.now() - start;
      timer = setTimeout(() => setDone(true), Math.max(0, 120 - elapsed));
    });
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 1700);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;

  return (
    <div className={`preloader ${done ? "is-done" : ""}`} aria-hidden="true">
      <div className="preloader__panel preloader__panel--top" />
      <div className="preloader__panel preloader__panel--bottom" />
      <div className="preloader__inner">
        <p className="preloader__eyebrow mono">An online retrospective — MMXXVI</p>
        <h1 className="preloader__name">
          {LETTERS.map((c, i) =>
            c === " " ? (
              <span key={i} className="preloader__space" />
            ) : (
              <span key={i}>{c}</span>
            )
          )}
        </h1>
        <span className="preloader__rule" />
        <p className="preloader__foot mono">a story in six chapters</p>
      </div>
    </div>
  );
}
