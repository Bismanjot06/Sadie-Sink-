import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const GALLERY = [
  "2286395.webp",
  "3c090ad11d82e9f63225c6fd183464e7.webp",
  "eeb0db2b0043c5aea0dd1f1477f2d6b8.webp",
  "f276641c1a456b30e35466eaf9ed4441.webp",
  "wp11854385.webp",
  "25a10b7dbe0b7146c2e976cc873aa7af.jpg",
  "4a060ab6ddd2bf322168896d9f4c0ec5.jpg",
  "68412f62dac7be9d3328771c93988f22.jpg",
  "aed89e74730e9370753e67c85d0bf9ff.jpg",
  "cd82b5748118acc3fc0f48f8069fec8b.jpg",
  "d3a8550f76e2f9df7c2a8248ee0db335.jpg",
  "gal-portrait-1.jpg",
  "gal-a.jpg",
  "gal-c.jpg",
  "hero.jpg",
  "note-venice.jpg",
  "tl-new.jpg",
];

export default function Filmography() {
  const audioRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onMeta = () => {
      try {
        a.currentTime = 115;
      } catch (e) {}
    };
    a.addEventListener("loadedmetadata", onMeta);
    return () => {
      a.removeEventListener("loadedmetadata", onMeta);
      a.pause();
    };
  }, []);

  const startExperience = () => {
    const a = audioRef.current;
    setStarted(true);
    if (!a) return;
    try {
      a.currentTime = 115;
    } catch (e) {}
    a.volume = 0.85;
    const p = a.play();
    if (p && p.catch) p.catch((err) => console.warn("audio play blocked:", err));
  };

  return (
    <section className="chapter chapter--paper" id="filmography" style={{ minHeight: "100vh" }}>
      {!started && (
        <div
          className="audio-gate"
          onClick={startExperience}
          role="button"
          tabIndex={0}
          onKeyDown={(e) =>
            (e.key === "Enter" || e.key === " ") && startExperience()
          }
        >
          <figure className="audio-gate__pic">
            <img
              src="/images/opt/25a10b7dbe0b7146c2e976cc873aa7af.jpg"
              alt="Sadie Sink"
              width="900"
              height="1200"
            />
          </figure>
          <p className="audio-gate__label font-display">Click anywhere to start</p>
          <p className="audio-gate__song mono">“High on You” — Jind Universe</p>
        </div>
      )}

      {started && (
        <motion.div
          className="film-gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {GALLERY.map((src, i) => (
            <motion.figure
              key={src}
              className="film-gallery__item"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={`/images/opt/${src}`}
                alt="Sadie Sink"
                loading="lazy"
                width="900"
                height="1200"
              />
            </motion.figure>
          ))}
        </motion.div>
      )}

      <audio ref={audioRef} src="/audio/high-on-you.mp3" preload="auto" loop />
    </section>
  );
}
