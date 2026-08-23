import { useEffect, useRef, useState } from "react";

// ── WORD-BY-WORD TIMED LYRICS (song starts 1:43 = 103s) ─────
// each word has its exact timestamp (seconds) from the audio
const LINES = [
  {
    decor: "flower",
    words: [
      { t: 103.80, w: "Ki" },
      { t: 104.02, w: "puchhde" },
      { t: 104.35, w: "oh" },
      { t: 104.56, w: "haal" },
      { t: 104.95, w: "ho" },
      { t: 105.18, w: "jandeya" },
      { t: 105.62, w: "kamaal" },
    ],
  },
  {
    decor: "flower",
    words: [
      { t: 106.95, w: "Jadon" },
      { t: 107.20, w: "baithe" },
      { t: 107.48, w: "mere" },
      { t: 107.78, w: "naal" },
      { t: 108.55, w: "fir" },
      { t: 108.78, w: "kise" },
      { t: 109.05, w: "di" },
      { t: 109.25, w: "na" },
      { t: 109.48, w: "bhaal" },
    ],
  },
  {
    decor: "leaf",
    words: [
      { t: 110.72, w: "Chehre" },
      { t: 111.03, w: "vaise" },
      { t: 111.34, w: "kyi" },
      { t: 111.72, w: "jodh" },
      { t: 112.04, w: "tera" },
      { t: 112.34, w: "mera" },
      { t: 112.68, w: "sahi" },
    ],
  },
  {
    decor: "leaf",
    words: [
      { t: 113.48, w: "Sanu" },
      { t: 113.73, w: "Rabb" },
      { t: 113.94, w: "ne" },
      { t: 114.16, w: "banaya" },
      { t: 114.62, w: "jive" },
      { t: 114.88, w: "ik" },
      { t: 115.08, w: "duje" },
      { t: 115.38, w: "lai" },
    ],
  },
  {
    decor: "sprig",
    words: [
      { t: 116.58, w: "Gulzar" },
      { t: 116.94, w: "nu" },
      { t: 117.18, w: "bulava" },
      { t: 117.82, w: "kujh" },
      { t: 118.06, w: "tere" },
      { t: 118.34, w: "te" },
      { t: 118.58, w: "likhava" },
    ],
  },
  {
    decor: "sprig",
    words: [
      { t: 119.42, w: "Mainu" },
      { t: 119.74, w: "Sanghe" },
      { t: 120.02, w: "di" },
      { t: 120.22, w: "shayari" },
      { t: 120.70, w: "kamzor" },
      { t: 121.08, w: "lagdi" },
    ],
  },
  {
    decor: "sparkle",
    words: [
      { t: 122.70, w: "Yaadan" },
      { t: 123.00, w: "yu" },
      { t: 123.20, w: "aunda" },
      { t: 123.52, w: "gal" },
      { t: 123.78, w: "door" },
      { t: 124.08, w: "di" },
    ],
  },
  {
    decor: "sparkle",
    words: [
      { t: 125.05, w: "Ajj" },
      { t: 125.27, w: "kal" },
      { t: 125.50, w: "sanu" },
      { t: 125.80, w: "teri" },
      { t: 126.08, w: "tod" },
      { t: 126.40, w: "lagdi" },
    ],
  },
  {
    decor: "flower",
    words: [
      { t: 127.48, w: "O" },
      { t: 127.68, w: "Yaadan" },
      { t: 127.98, w: "yu" },
      { t: 128.18, w: "aunda" },
      { t: 128.48, w: "gal" },
      { t: 128.76, w: "hor" },
      { t: 129.08, w: "hundi" },
    ],
  },
  {
    decor: "flower",
    words: [
      { t: 130.02, w: "Ajj" },
      { t: 130.25, w: "kal" },
      { t: 130.50, w: "sanu" },
      { t: 130.80, w: "teri" },
      { t: 131.08, w: "tod" },
      { t: 131.40, w: "lagdi" },
    ],
  },
  {
    decor: "leaf",
    words: [
      { t: 132.50, w: "Ajj" },
      { t: 132.76, w: "kal" },
      { t: 133.02, w: "sanu" },
      { t: 133.34, w: "teri" },
      { t: 133.62, w: "tod" },
      { t: 133.96, w: "lagdi" },
    ],
  },
];

const IMAGES = [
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

const START = 103; // 1:43
const END = 134.5; // a beat after the final word (133.96)

// ── hand-drawn gold botanical / motif line-art ───────────────
function Flower({ className }) {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <svg className={className} viewBox="0 0 120 120" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <g transform="translate(60,60)">
        {petals.map((a, i) => (
          <ellipse key={i} cx="0" cy="-32" rx="13" ry="27" transform={`rotate(${a})`} fill="var(--bloom)" />
        ))}
        <circle r="9" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

function Leaf({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120">
      <path d="M28 96 C 28 52, 70 22, 96 26 C 96 70, 54 100, 28 96 Z" fill="currentColor" />
      <path d="M32 92 C 54 76, 78 46, 94 30" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

function Sprig({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="currentColor">
      <path d="M62 108 C 62 82, 58 56, 50 30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M50 30 C 38 38, 30 47, 26 62 C 44 60, 52 50, 50 30 Z" />
      <path d="M56 62 C 70 66, 80 74, 86 88 C 70 90, 60 82, 56 62 Z" />
      <path d="M52 46 C 62 48, 70 54, 74 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Sparkle({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="currentColor" stroke="none">
      <path d="M60 8 C 63 46, 74 57, 112 60 C 74 63, 63 74, 60 112 C 57 74, 46 63, 8 60 C 46 57, 57 46, 60 8 Z" />
      <circle cx="60" cy="60" r="4" />
    </svg>
  );
}

function Decor({ type, corner }) {
  const cls = `film-decor film-decor--${corner}`;
  if (type === "flower") return <span className={cls}><Flower className="film-decor__svg" /></span>;
  if (type === "leaf") return <span className={cls}><Leaf className="film-decor__svg" /></span>;
  if (type === "sprig") return <span className={cls}><Sprig className="film-decor__svg" /></span>;
  if (type === "sparkle") return <span className={cls}><Sparkle className="film-decor__svg" /></span>;
  return null;
}

function lineStart(i) {
  return LINES[i].words[0].t;
}

function Row({ line, img, dir, active, finished, time, rowRef }) {
  const shown = finished
    ? line.words.length
    : line.words.filter((wd) => time >= wd.t).length;
  const on = active || finished;
  const corner = dir === 1 ? "bl" : "tr";

  return (
    <section
      className={`film-row ${dir === 1 ? "film-row--left" : "film-row--right"} ${
        on ? "is-active" : ""
      }`}
      ref={rowRef}
    >
      <figure className="film-row__pic">
        <div className="film-row__pic-inner">
          <img src={`/images/opt/${img}`} alt="" loading="lazy" width="900" height="1200" />
        </div>
        {line.decor && <Decor type={line.decor} corner={corner} />}
      </figure>
      <div className="film-row__lyric">
        {line.words.map((wd, i) => (
          <span key={i} className="film-word" style={{ opacity: i < shown ? 1 : 0 }}>
            {wd.w}
          </span>
        ))}
        <span className="film-lyric__rule" />
      </div>
    </section>
  );
}

function snapScroll(el, top, dur = 300) {
  const start = el.scrollTop;
  const diff = top - start;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    el.scrollTop = start + diff * e;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function Filmography() {
  const audioRef = useRef(null);
  const scrollRef = useRef(null);
  const rowRefs = useRef([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [time, setTime] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onMeta = () => {
      try {
        a.currentTime = START;
      } catch (e) {}
    };
    a.addEventListener("loadedmetadata", onMeta);
    return () => {
      a.removeEventListener("loadedmetadata", onMeta);
      a.pause();
    };
  }, []);

  useEffect(() => {
    if (started && !finished) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [started, finished]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  // drive off real playback time
  useEffect(() => {
    if (!started || finished) return;
    let raf;
    const tick = () => {
      const a = audioRef.current;
      if (a) {
        setTime(a.currentTime);
        if (a.currentTime > END) setFinished(true);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, finished]);

  // current line from its first word's timestamp
  let curIdx = -1;
  for (let i = 0; i < LINES.length; i++) {
    if (lineStart(i) <= time) curIdx = i;
    else break;
  }

  // snappy auto-scroll down to the active section (cinematic only)
  useEffect(() => {
    if (finished) return;
    const el = scrollRef.current;
    const row = rowRefs.current[curIdx];
    if (el && row) snapScroll(el, row.offsetTop, 320);
  }, [curIdx, finished]);

  const start = () => {
    const a = audioRef.current;
    setStarted(true);
    if (!a) return;
    try {
      a.currentTime = START;
    } catch (e) {}
    a.volume = 0.85;
    const p = a.play();
    if (p && p.catch) p.catch((err) => console.warn("audio play blocked:", err));
  };

  const renderRows = (mode) =>
    LINES.map((line, i) => (
      <Row
        key={i}
        line={line}
        img={IMAGES[i % IMAGES.length]}
        dir={i % 2 === 0 ? 1 : -1}
        active={mode === "cinematic" && curIdx === i}
        finished={mode === "page"}
        time={mode === "cinematic" ? time : END}
        rowRef={(el) => (rowRefs.current[i] = el)}
      />
    ));

  return (
    <section className={`film-stage ${finished ? "is-done" : ""}`} id="filmography">
      {!started && (
        <div className="film-stage__intro">
          <button className="film-start" onClick={start} aria-label="Start">
            <span className="film-start__icon">▶</span>
            <span className="film-start__label mono">Start</span>
          </button>
          <p className="mono film-stage__credit">High on You — Jind Universe</p>
        </div>
      )}

      {started && !finished && (
        <div className="film-scroll film-scroll--locked" ref={scrollRef}>
          {renderRows("cinematic")}
        </div>
      )}

      {started && finished && (
        <div className="film-page">{renderRows("page")}</div>
      )}

      {started && (
        <button
          className="film-mute"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? "🔇" : "🔊"}
        </button>
      )}

      <audio ref={audioRef} src="/audio/high-on-you.mp3" preload="auto" loop />
    </section>
  );
}
