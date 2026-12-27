import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { asset } from "../lib/assets";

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
      { t: 105.03, w: "ho" },
      { t: 105.25, w: "jandeya" },
      { t: 106.02, w: "kamaal" },
    ],
  },
  {
    decor: "flower",
    words: [
      { t: 106.45, w: "Jadon" },
      { t: 107.00, w: "baithe" },
      { t: 107.48, w: "mere" },
      { t: 107.78, w: "naal" },
      { t: 108.15, w: "fir" },
      { t: 108.48, w: "kise" },
      { t: 108.85, w: "di" },
      { t: 108.95, w: "na" },
      { t: 109.18, w: "bhaal" },
    ],
  },
  {
    decor: "leaf",
    words: [
      { t: 109.52, w: "Chehre" },
      { t: 110.03, w: "vaise" },
      { t: 110.34, w: "kyi" },
      { t: 110.72, w: "jodh" },
      { t: 111.04, w: "tera" },
      { t: 111.34, w: "mera" },
      { t: 111.68, w: "sahi" },
    ],
  },
  {
    decor: "leaf",
    words: [
      { t: 112.38, w: "Sanu" },
      { t: 112.73, w: "Rabb" },
      { t: 112.94, w: "ne" },
      { t: 113.16, w: "banaya" },
      { t: 113.62, w: "jive" },
      { t: 113.88, w: "ik" },
      { t: 114.00, w: "duje" },
      { t: 114.38, w: "lai" },
    ],
  },
  {
    decor: "sprig",
    words: [
      { t: 115.38, w: "Gulzar" },
      { t: 115.94, w: "nu" },
      { t: 116.18, w: "bulava" },
      { t: 116.82, w: "kujh" },
      { t: 117.06, w: "tere" },
      { t: 117.34, w: "te" },
      { t: 117.68, w: "likhava" },
    ],
  },
  {
    decor: "sprig",
    words: [
      { t: 118.12, w: "Mainu" },
      { t: 118.74, w: "Sanghe" },
      { t: 119.02, w: "di" },
      { t: 119.22, w: "shayari" },
      { t: 119.70, w: "kamzor" },
      { t: 120.08, w: "lagdi" },
    ],
  },
  {
    decor: "sparkle",
    words: [
      { t: 121.50, w: "Yaadan" },
      { t: 122.00, w: "yu" },
      { t: 122.20, w: "aunda" },
      { t: 122.52, w: "gal" },
      { t: 122.78, w: "door" },
      { t: 123.08, w: "di" },
      { t: 123.38, w: ".." },
    ],
  },
  {
    decor: "sparkle",
    words: [
      { t: 123.95, w: "Ajj" },
      { t: 124.27, w: "kal" },
      { t: 124.50, w: "sanu" },
      { t: 125.00, w: "teri" },
      { t: 125.30, w: "tod" },
      { t: 125.95, w: "lagdi" },
    ],
  },
  {
    decor: "flower",
    words: [
      { t: 127.28, w: "O" },
      { t: 127.68, w: "Yaadan" },
      { t: 127.98, w: "yu" },
      { t: 128.18, w: "aunda" },
      { t: 128.48, w: "gal" },
      { t: 128.76, w: "hor" },
      { t: 129.08, w: "hundi" },
      { t: 129.38, w: ".." },
    ],
  },
  {
    decor: "flower",
    words: [
      { t: 131.42, w: "Ajj" },
      { t: 131.95, w: "kal" },
      { t: 132.55, w: "sanu" },
      { t: 132.90, w: "teri" },
      { t: 133.68, w: "tod" },
      { t: 134.50, w: "lagdi" },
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
const END = 137.2; // ~2:17.2

// Deterministic golden bokeh particles
const BOKEH_PARTICLES = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  size: 14 + (i % 6) * 12, // 14px to 74px
  left: `${((i * 19 + 7) % 94) + 3}%`,
  top: `${((i * 29 + 13) % 90) + 5}%`,
  duration: 14 + (i % 5) * 4,
  delay: -((i * 3.7) % 18),
  blur: (i % 3) * 2 + 1,
  opacity: 0.18 + (i % 4) * 0.12,
  color: i % 2 === 0 ? "rgba(235, 190, 115, 0.45)" : "rgba(255, 225, 160, 0.35)",
}));

// Hand-drawn gold botanical / motif line-art
function Flower({ className = "" }) {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <svg className={className} viewBox="0 0 120 120" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none">
      <g transform="translate(60,60)">
        {petals.map((a, i) => (
          <ellipse key={i} cx="0" cy="-32" rx="13" ry="27" transform={`rotate(${a})`} fill="rgba(231, 163, 189, 0.3)" />
        ))}
        <circle r="9" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

function Leaf({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 120 120">
      <path d="M28 96 C 28 52, 70 22, 96 26 C 96 70, 54 100, 28 96 Z" fill="currentColor" opacity="0.85" />
      <path d="M32 92 C 54 76, 78 46, 94 30" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

function Sprig({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="currentColor">
      <path d="M62 108 C 62 82, 58 56, 50 30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M50 30 C 38 38, 30 47, 26 62 C 44 60, 52 50, 50 30 Z" />
      <path d="M56 62 C 70 66, 80 74, 86 88 C 70 90, 60 82, 56 62 Z" />
      <path d="M52 46 C 62 48, 70 54, 74 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Sparkle({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="currentColor" stroke="none">
      <path d="M60 8 C 63 46, 74 57, 112 60 C 74 63, 63 74, 60 112 C 57 74, 46 63, 8 60 C 46 57, 57 46, 60 8 Z" />
      <circle cx="60" cy="60" r="4" fill="#fff" />
    </svg>
  );
}

function BotanicalDecor({ type, className = "" }) {
  if (type === "flower") return <Flower className={className} />;
  if (type === "leaf") return <Leaf className={className} />;
  if (type === "sprig") return <Sprig className={className} />;
  if (type === "sparkle") return <Sparkle className={className} />;
  return null;
}

// ── 10 DIVERSE CREATIVE MOTIFS (FLORA & CELESTIAL STARS) ───────
function LotusBloom() {
  return (
    <div style={{ position: "relative", width: "100px", height: "100px" }}>
      <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", animation: "floraBloom 1.2s cubic-bezier(0.16,1,0.3,1) forwards" }}>
        <g transform="translate(60,65)">
          <path d="M-45 10 C-30 25, 30 25, 45 10 C30 18, -30 18, -45 10 Z" fill="rgba(198, 171, 114, 0.35)" stroke="#c6ab72" strokeWidth="1.2" />
          {[-50, -25, 0, 25, 50].map((rot, i) => (
            <ellipse key={i} cx="0" cy="-28" rx="14" ry="30" transform={`rotate(${rot})`} fill="rgba(255, 235, 170, 0.22)" stroke="#ffd875" strokeWidth="1.4" />
          ))}
          {[-30, 0, 30].map((rot, i) => (
            <ellipse key={`in-${i}`} cx="0" cy="-22" rx="10" ry="22" transform={`rotate(${rot})`} fill="rgba(255, 216, 117, 0.35)" stroke="#ffeaa7" strokeWidth="1.2" />
          ))}
          <circle cx="0" cy="-6" r="7" fill="#ffd875" filter="drop-shadow(0 0 8px #ffeaa7)" />
        </g>
      </svg>
      <div style={{ position: "absolute", top: "10px", left: "15px", width: "13px", height: "8px", borderRadius: "50% 0", background: "rgba(255, 216, 117, 0.8)", animation: "petalDrift1 4s ease-in-out infinite", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "35px", right: "12px", width: "11px", height: "7px", borderRadius: "0 50%", background: "rgba(235, 190, 115, 0.75)", animation: "petalDrift2 3.5s ease-in-out infinite 0.8s", pointerEvents: "none" }} />
    </div>
  );
}

function TwinRoses() {
  return (
    <div style={{ position: "relative", width: "110px", height: "90px", display: "flex", alignItems: "center", gap: "8px" }}>
      <svg viewBox="0 0 100 100" style={{ width: "52px", height: "52px", animation: "floraBloom 1.2s cubic-bezier(0.16,1,0.3,1) forwards" }}>
        <g transform="translate(50,50)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
            <path key={i} d="M0 -22 C12 -18, 16 -6, 0 0 C-16 -6, -12 -18, 0 -22 Z" transform={`rotate(${a})`} fill="rgba(255, 230, 160, 0.28)" stroke="#ffd875" strokeWidth="1.2" />
          ))}
          <circle r="8" fill="#c6ab72" />
          <circle r="4" fill="#fff" />
        </g>
      </svg>
      <svg viewBox="0 0 100 100" style={{ width: "40px", height: "40px", animation: "floraBloom 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s forwards" }}>
        <g transform="translate(50,50)">
          {[0, 60, 120, 180, 240, 300].map((a, i) => (
            <path key={i} d="M0 -18 C10 -14, 12 -4, 0 0 C-12 -4, -10 -14, 0 -18 Z" transform={`rotate(${a})`} fill="rgba(235, 190, 115, 0.3)" stroke="#c6ab72" strokeWidth="1.2" />
          ))}
          <circle r="6" fill="#ffd875" />
        </g>
      </svg>
    </div>
  );
}

function GrowingVine() {
  return (
    <div style={{ width: "160px", height: "55px", position: "relative" }}>
      <svg viewBox="0 0 200 70" style={{ width: "100%", height: "100%" }}>
        <path
          d="M10 50 Q 55 10, 100 45 T 190 25"
          fill="none"
          stroke="#ffd875"
          strokeWidth="2"
          strokeDasharray="300"
          strokeDashoffset="300"
          style={{ animation: "vinePathDraw 1.6s ease-out forwards" }}
        />
        {[
          { cx: 55, cy: 22, delay: "0.4s" },
          { cx: 95, cy: 42, delay: "0.8s" },
          { cx: 145, cy: 28, delay: "1.1s" },
          { cx: 185, cy: 25, delay: "1.4s" },
        ].map((leaf, i) => (
          <path
            key={i}
            d={`M${leaf.cx} ${leaf.cy} C ${leaf.cx + 12} ${leaf.cy - 12}, ${leaf.cx + 18} ${leaf.cy - 6}, ${leaf.cx} ${leaf.cy}`}
            fill="#ffd875"
            stroke="#fff"
            strokeWidth="0.8"
            style={{
              transformOrigin: `${leaf.cx}px ${leaf.cy}px`,
              animation: `floraBloom 0.8s cubic-bezier(0.16,1,0.3,1) ${leaf.delay} forwards`,
              opacity: 0,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

function GoldenSprigTree() {
  return (
    <div style={{ width: "95px", height: "90px" }}>
      <svg viewBox="0 0 120 110" style={{ width: "100%", height: "100%", animation: "floraBloom 1.3s cubic-bezier(0.16,1,0.3,1) forwards" }}>
        <path d="M60 100 Q 58 50, 60 15" stroke="#c6ab72" strokeWidth="2.2" fill="none" />
        {[
          { y: 30, dir: -1 }, { y: 48, dir: 1 }, { y: 65, dir: -1 }, { y: 80, dir: 1 }
        ].map((branch, i) => (
          <g key={i}>
            <path
              d={`M60 ${branch.y} Q ${60 + branch.dir * 25} ${branch.y - 15}, ${60 + branch.dir * 35} ${branch.y - 10}`}
              stroke="#ffd875"
              strokeWidth="1.6"
              fill="none"
            />
            <ellipse
              cx={60 + branch.dir * 35}
              cy={branch.y - 10}
              rx="9"
              ry="4"
              transform={`rotate(${branch.dir * 25} ${60 + branch.dir * 35} ${branch.y - 10})`}
              fill="rgba(255, 235, 170, 0.45)"
              stroke="#fff2cc"
              strokeWidth="1"
            />
          </g>
        ))}
        <circle cx="60" cy="15" r="5" fill="#ffd875" filter="drop-shadow(0 0 6px #ffeaa7)" />
      </svg>
    </div>
  );
}

function ConstellationStars() {
  return (
    <div style={{ width: "140px", height: "80px", position: "relative" }}>
      <svg viewBox="0 0 160 100" style={{ width: "100%", height: "100%" }}>
        <path
          d="M20 70 L 50 30 L 95 45 L 140 18"
          stroke="rgba(212, 163, 89, 0.45)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          fill="none"
          style={{ animation: "constellationGlow 3s ease-in-out infinite" }}
        />
        {[
          { cx: 20, cy: 70, r: 4, d: "0s" },
          { cx: 50, cy: 30, r: 6, d: "0.3s" },
          { cx: 95, cy: 45, r: 5, d: "0.6s" },
          { cx: 140, cy: 18, r: 7, d: "0.9s" },
        ].map((s, i) => (
          <g key={i} style={{ animation: `starTwinkle 2.4s ease-in-out infinite ${s.d}`, transformOrigin: `${s.cx}px ${s.cy}px` }}>
            <circle cx={s.cx} cy={s.cy} r={s.r} fill="#ffd875" filter="drop-shadow(0 0 8px #ffeaa7)" />
            <path d={`M${s.cx} ${s.cy - s.r * 2} L${s.cx} ${s.cy + s.r * 2} M${s.cx - s.r * 2} ${s.cy} L${s.cx + s.r * 2} ${s.cy}`} stroke="#fff" strokeWidth="1.2" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function StarburstCluster() {
  return (
    <div style={{ width: "95px", height: "95px", position: "relative" }}>
      <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%" }}>
        <g transform="translate(60,60)">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => (
            <line
              key={i}
              x1="0"
              y1={i % 2 === 0 ? "-38" : "-24"}
              x2="0"
              y2="-8"
              transform={`rotate(${a})`}
              stroke={i % 2 === 0 ? "#ffd875" : "#ffeaa7"}
              strokeWidth={i % 2 === 0 ? "1.8" : "1"}
              strokeLinecap="round"
              style={{ animation: `starTwinkle 2s ease-in-out infinite ${(i * 0.15) % 1.5}s` }}
            />
          ))}
          <circle r="7" fill="#ffffff" filter="drop-shadow(0 0 12px #ffd875)" />
        </g>
      </svg>
    </div>
  );
}

function ShootingStarStream() {
  return (
    <div style={{ width: "160px", height: "70px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "12px", left: "10px", width: "90px", height: "2px", background: "linear-gradient(90deg, #fff, #ffd875, transparent)", borderRadius: "1px", animation: "shootingStarSweep 2.8s ease-in-out infinite", filter: "drop-shadow(0 0 6px #ffeaa7)" }} />
      <div style={{ position: "absolute", top: "40px", left: "25px", width: "70px", height: "2px", background: "linear-gradient(90deg, #fff, #ffd875, transparent)", borderRadius: "1px", animation: "shootingStarSweep 3.2s ease-in-out infinite 1.2s", filter: "drop-shadow(0 0 6px #ffeaa7)" }} />
    </div>
  );
}

function TwinklingNightSky() {
  return (
    <div style={{ width: "130px", height: "80px", position: "relative" }}>
      {[
        { x: "15%", y: "20%", size: 10, d: "0s" },
        { x: "50%", y: "15%", size: 15, d: "0.5s" },
        { x: "85%", y: "30%", size: 12, d: "1.1s" },
        { x: "30%", y: "70%", size: 13, d: "0.8s" },
        { x: "70%", y: "75%", size: 9, d: "1.4s" },
      ].map((st, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: st.x,
            top: st.y,
            width: `${st.size}px`,
            height: `${st.size}px`,
            color: "#ffd875",
            animation: `starTwinkle 2.2s ease-in-out infinite ${st.d}`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2 L14 9 L21 11 L15 15 L17 22 L12 18 L7 22 L9 15 L3 11 L10 9 Z" />
          </svg>
        </div>
      ))}
    </div>
  );
}

function FloralMandala() {
  return (
    <div style={{ width: "105px", height: "105px", position: "relative" }}>
      <svg viewBox="0 0 140 140" style={{ width: "100%", height: "100%", animation: "mandalaRotate 24s linear infinite" }}>
        <g transform="translate(70,70)">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => (
            <ellipse key={i} cx="0" cy="-32" rx="9" ry="24" transform={`rotate(${a})`} fill="rgba(255, 225, 150, 0.18)" stroke="#ffd875" strokeWidth="1" />
          ))}
          {[0, 60, 120, 180, 240, 300].map((a, i) => (
            <circle key={`c-${i}`} cx="0" cy="-22" r="4" transform={`rotate(${a})`} fill="#fff" />
          ))}
          <circle r="12" fill="none" stroke="#ffeaa7" strokeWidth="1.5" />
          <circle r="6" fill="#ffd875" />
        </g>
      </svg>
    </div>
  );
}

function GrandFinaleCelebration() {
  return (
    <div style={{ width: "140px", height: "110px", position: "relative" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "65px", height: "65px", animation: "starTwinkle 1.8s ease-in-out infinite" }}>
        <svg viewBox="0 0 60 60" fill="currentColor" style={{ width: "100%", height: "100%", color: "#ffd875", filter: "drop-shadow(0 0 16px #fff)" }}>
          <path d="M30 0 L34 22 L56 26 L38 36 L44 58 L30 44 L16 58 L22 36 L4 26 L26 22 Z" />
        </svg>
      </div>
      <div style={{ position: "absolute", top: "15%", left: "10%", width: "15px", height: "9px", borderRadius: "50% 0", background: "rgba(255, 235, 170, 0.8)", animation: "petalDrift1 3.2s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "15%", right: "10%", width: "13px", height: "8px", borderRadius: "0 50%", background: "rgba(212, 163, 89, 0.85)", animation: "petalDrift2 3.8s ease-in-out infinite 0.5s" }} />
    </div>
  );
}

function VerseCreativeVisual({ verseIdx }) {
  switch (verseIdx % 10) {
    case 0: return <LotusBloom />;
    case 1: return <TwinRoses />;
    case 2: return <GrowingVine />;
    case 3: return <GoldenSprigTree />;
    case 4: return <ConstellationStars />;
    case 5: return <StarburstCluster />;
    case 6: return <ShootingStarStream />;
    case 7: return <TwinklingNightSky />;
    case 8: return <FloralMandala />;
    case 9: return <GrandFinaleCelebration />;
    default: return null;
  }
}

const VERSE_CONFIGS = [
  { side: "left", anim: "reelSlowRightToLeft", float: "reelCardFloatLeft", streak: "reelStreakSweepRight", tag: "LOTUS BLOOM" },
  { side: "right", anim: "reelSlowLeftToRight", float: "reelCardFloatRight", streak: "reelStreakSweepLeft", tag: "TWIN ROSES" },
  { side: "left", anim: "reelSlowTopRightToBottomLeft", float: "reelCardFloatLeft", streak: "reelStreakSweepRight", tag: "GROWING VINE" },
  { side: "right", anim: "reelSlowBottomLeftToTopRight", float: "reelCardFloatRight", streak: "reelStreakSweepLeft", tag: "GOLDEN SPRIGS" },
  { side: "left", anim: "reelSlowBottomToCenter", float: "reelCardFloatLeft", streak: "reelStreakSweepRight", tag: "CONSTELLATION" },
  { side: "right", anim: "reelSlowTopLeftToRight", float: "reelCardFloatRight", streak: "reelStreakSweepLeft", tag: "STARBURST" },
  { side: "left", anim: "reelSlowFarRightZoom", float: "reelCardFloatLeft", streak: "reelStreakSweepRight", tag: "SHOOTING STARS" },
  { side: "right", anim: "reelSlowFarLeftZoom", float: "reelCardFloatRight", streak: "reelStreakSweepLeft", tag: "NIGHT SKY" },
  { side: "left", anim: "reelSlowBottomRightArch", float: "reelCardFloatLeft", streak: "reelStreakSweepRight", tag: "FLORAL MANDALA" },
  { side: "left", anim: "reelSlowGrandFinale", float: "reelCardFloatLeft", streak: "reelStreakSweepRight", tag: "CELESTIAL FINALE" },
];

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.floor((sec % 1) * 10);
  return `${m}:${s < 10 ? "0" : ""}${s}.${ms}`;
}

export default function Filmography() {
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const galleryRef = useRef(null);
  const introTimerRef = useRef(null);
  const introFinishedRef = useRef(false);

  // Experience state machine
  const [started, setStarted] = useState(false);
  const [introActive, setIntroActive] = useState(false);
  const [introCountdown, setIntroCountdown] = useState(3);
  const [finished, setFinished] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [time, setTime] = useState(START);
  const [muted, setMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Parallax mouse coordinates (-1 to 1)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Handle Audio Preload & Metadata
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
      if (introTimerRef.current) clearInterval(introTimerRef.current);
      a.pause();
    };
  }, []);

  // Lock body scroll during active cinematic playback
  useEffect(() => {
    if (started && !finished && !showGallery) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [started, finished, showGallery]);

  // Sync mute state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  // High-precision RAF playback loop
  useEffect(() => {
    if (!started || introActive || finished) return;
    let rafId;
    const tick = () => {
      const a = audioRef.current;
      if (a) {
        const ct = a.currentTime;
        setTime(ct);
        setIsPlaying(!a.paused);
        if (ct >= END) {
          setFinished(true);
          a.pause();
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, introActive, finished]);

  // Determine current active line
  let curIdx = -1;
  for (let i = 0; i < LINES.length; i++) {
    if (LINES[i].words[0].t <= time) {
      curIdx = i;
    } else {
      break;
    }
  }
  // Clamp index for visual display if song has started
  const activeLineIdx = started && !introActive ? Math.max(0, curIdx) : 0;
  const activeLine = LINES[activeLineIdx];

  // Subtle 3D mouse parallax tracking
  const handleMouseMove = useCallback((e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 2;
    const y = (e.clientY / innerHeight - 0.5) * 2;
    setMouseOffset({ x, y });
  }, []);

  // Begin Cinema Experience with Dramatic Intro
  const startCinema = () => {
    const a = audioRef.current;
    if (introTimerRef.current) clearInterval(introTimerRef.current);
    introFinishedRef.current = false;
    setStarted(true);
    setIntroActive(true);
    setIntroCountdown(3);
    setFinished(false);
    setShowGallery(false);

    // Warm up audio in gesture callback
    if (a) {
      a.currentTime = START;
      a.volume = 0.85;
      const unlock = a.play();
      if (unlock && unlock.then) {
        unlock
          .then(() => {
            // A slow media load can resolve this warm-up after the countdown
            // has already started playback. Never pause that real playback.
            if (!introFinishedRef.current) {
              a.pause();
              a.currentTime = START;
            }
          })
          .catch((err) => console.warn("Audio unlock pending:", err));
      }
    }

    // Countdown sequence (3 -> 2 -> 1 -> Action!)
    let count = 3;
    introTimerRef.current = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setIntroCountdown(count);
      } else {
        clearInterval(introTimerRef.current);
        introTimerRef.current = null;
        introFinishedRef.current = true;
        setIntroActive(false);
        if (a) {
          a.currentTime = START;
          a.play().catch((err) => console.warn("Playback error:", err));
        }
      }
    }, 1000);
  };

  // Skip Intro directly into playback
  const skipIntro = () => {
    const a = audioRef.current;
    if (introTimerRef.current) {
      clearInterval(introTimerRef.current);
      introTimerRef.current = null;
    }
    introFinishedRef.current = true;
    setIntroActive(false);
    if (a) {
      a.currentTime = START;
      a.play().catch(console.warn);
    }
  };

  // Replay complete film
  const replay = () => {
    const a = audioRef.current;
    if (a) {
      a.currentTime = START;
      setTime(START);
    }
    startCinema();
  };

  // Toggle Play / Pause during playback
  const togglePlayPause = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play().catch(console.warn);
    } else {
      a.pause();
    }
  };

  // Seek handler for timeline progress bar
  const handleTimelineSeek = (e) => {
    const a = audioRef.current;
    if (!a) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const target = START + ratio * (END - START);
    a.currentTime = target;
    setTime(target);
  };

  // Jump to specific line
  const jumpToLine = (idx) => {
    const a = audioRef.current;
    if (!a || !LINES[idx]) return;
    const target = LINES[idx].words[0].t;
    a.currentTime = target;
    setTime(target);
    if (finished) {
      setFinished(false);
      a.play().catch(console.warn);
    }
  };

  // Progress percentage (0 - 100)
  const progressRatio = Math.max(0, Math.min(1, (time - START) / (END - START)));
  const progressPercent = progressRatio * 100;

  // Active word detection for karaoke scale & glow pop
  const currentWordIdx = useMemo(() => {
    if (!activeLine) return -1;
    let idx = -1;
    for (let i = 0; i < activeLine.words.length; i++) {
      if (time >= activeLine.words[i].t) {
        idx = i;
      }
    }
    return idx;
  }, [activeLine, time]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="cinematic-root"
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "#0a0807",
        color: "#f6f2ea",
        fontFamily: "'Bodoni Moda', Georgia, serif",
        overflowX: "hidden",
      }}
    >
      {/* ── CSS KEYFRAMES & STYLING ─────────────────────────────────── */}
      <style>{`
        @keyframes kenBurnsA {
          0% { transform: scale(1.04) translate3d(0, 0, 0); }
          100% { transform: scale(1.18) translate3d(-2%, -1.5%, 0); }
        }
        @keyframes kenBurnsB {
          0% { transform: scale(1.18) translate3d(1.5%, -1%, 0); }
          100% { transform: scale(1.05) translate3d(-1%, 1.8%, 0); }
        }
        @keyframes kenBurnsC {
          0% { transform: scale(1.06) translate3d(-1.5%, 1%, 0); }
          100% { transform: scale(1.20) translate3d(2%, -1%, 0); }
        }
        @keyframes kenBurnsD {
          0% { transform: scale(1.17) translate3d(-2%, -2%, 0); }
          100% { transform: scale(1.04) translate3d(1.5%, 1.2%, 0); }
        }
        @keyframes bokehFloat {
          0% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.2; }
          35% { transform: translate3d(30px, -45px, 0) scale(1.25); opacity: 0.6; }
          70% { transform: translate3d(-25px, -90px, 0) scale(0.9); opacity: 0.35; }
          100% { transform: translate3d(15px, -140px, 0) scale(1.1); opacity: 0.2; }
        }
        @keyframes flareSweep {
          0% { opacity: 0; transform: scaleX(0.2) translate3d(-100%, 0, 0); }
          50% { opacity: 0.9; transform: scaleX(1.3) translate3d(0, 0, 0); }
          100% { opacity: 0; transform: scaleX(0.4) translate3d(100%, 0, 0); }
        }
        @keyframes titleGlowPulse {
          0%, 100% { text-shadow: 0 0 30px rgba(198, 171, 114, 0.4), 0 0 60px rgba(165, 132, 76, 0.2); }
          50% { text-shadow: 0 0 50px rgba(255, 230, 160, 0.9), 0 0 100px rgba(212, 163, 89, 0.6), 0 0 140px rgba(235, 190, 115, 0.4); }
        }
        @keyframes wordPopIn {
          0% { transform: scale(1.28) translateY(-4px); filter: brightness(1.8) drop-shadow(0 0 25px #ffd875); color: #ffffff; }
          100% { transform: scale(1) translateY(0); filter: brightness(1) drop-shadow(0 0 12px rgba(198, 171, 114, 0.6)); color: #c6ab72; }
        }
        @keyframes wavePulse {
          0%, 100% { height: 4px; opacity: 0.4; }
          50% { height: 22px; opacity: 1; }
        }
        @keyframes countPush {
          0% { transform: scale(1.35); opacity: 0; filter: blur(12px); }
          40% { transform: scale(1); opacity: 1; filter: blur(0px); }
          85% { transform: scale(0.96); opacity: 1; filter: blur(0px); }
          100% { transform: scale(0.85); opacity: 0; filter: blur(8px); }
        }
        @keyframes decorBloom {
          0% { transform: scale(0.4) rotate(-20deg); opacity: 0; }
          60% { transform: scale(1.15) rotate(4deg); opacity: 0.9; }
          100% { transform: scale(1) rotate(0deg); opacity: 0.8; }
        }
        @keyframes cinemaCut {
          0% { opacity: 0.6; filter: brightness(1.4) contrast(1.1); }
          100% { opacity: 1; filter: brightness(1) contrast(1); }
        }

        /* ── EDITABLE REEL MOTION GRAPHICS KEYFRAMES ── */
        @keyframes reelImageInRight {
          0% {
            transform: translate3d(110vw, 0, 0) rotate(10deg) scale(0.88);
            opacity: 0;
            filter: blur(14px) brightness(1.5);
          }
          62% {
            transform: translate3d(-18px, 0, 0) rotate(-2.5deg) scale(1.02);
            opacity: 1;
            filter: blur(0px) brightness(1.1);
          }
          82% {
            transform: translate3d(6px, 0, 0) rotate(-1.2deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate3d(0, 0, 0) rotate(-1.5deg) scale(1);
            opacity: 1;
            filter: blur(0px) brightness(1);
          }
        }
        @keyframes reelImageInLeft {
          0% {
            transform: translate3d(-110vw, 0, 0) rotate(-10deg) scale(0.88);
            opacity: 0;
            filter: blur(14px) brightness(1.5);
          }
          62% {
            transform: translate3d(18px, 0, 0) rotate(2.5deg) scale(1.02);
            opacity: 1;
            filter: blur(0px) brightness(1.1);
          }
          82% {
            transform: translate3d(-6px, 0, 0) rotate(1.2deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate3d(0, 0, 0) rotate(1.5deg) scale(1);
            opacity: 1;
            filter: blur(0px) brightness(1);
          }
        }
        @keyframes reelLyricsRevealRight {
          0% {
            transform: translate3d(-120px, 0, 0) scale(0.88);
            opacity: 0;
            filter: blur(18px);
          }
          40% {
            opacity: 0.3;
            filter: blur(8px);
          }
          75% {
            transform: translate3d(8px, 0, 0) scale(1.02);
            opacity: 0.95;
            filter: blur(0px);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 1;
            filter: blur(0px);
          }
        }
        @keyframes reelLyricsRevealLeft {
          0% {
            transform: translate3d(120px, 0, 0) scale(0.88);
            opacity: 0;
            filter: blur(18px);
          }
          40% {
            opacity: 0.3;
            filter: blur(8px);
          }
          75% {
            transform: translate3d(-8px, 0, 0) scale(1.02);
            opacity: 0.95;
            filter: blur(0px);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 1;
            filter: blur(0px);
          }
        }
        @keyframes reelCardFloatLeft {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(-1.5deg);
          }
          50% {
            transform: translate3d(0, -9px, 0) rotate(-0.5deg);
          }
        }
        @keyframes reelCardFloatRight {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(1.5deg);
          }
          50% {
            transform: translate3d(0, -9px, 0) rotate(0.5deg);
          }
        }
        @keyframes reelSheenWipe {
          0% {
            transform: translate3d(-180%, -50%, 0) rotate(35deg);
            opacity: 0;
          }
          30% {
            opacity: 0.6;
          }
          100% {
            transform: translate3d(280%, -50%, 0) rotate(35deg);
            opacity: 0;
          }
        }
        @keyframes reelWordPop {
          0% {
            transform: scale(1.22) translateY(-4px);
            filter: brightness(1.9) drop-shadow(0 0 30px #ffeaa7);
            color: #ffffff;
          }
          100% {
            transform: scale(1) translateY(0);
            filter: brightness(1) drop-shadow(0 0 14px rgba(198, 171, 114, 0.7));
            color: #ffd875;
          }
        }
        @keyframes reelStreakSweepRight {
          0% {
            opacity: 0;
            transform: scaleX(0.2) translate3d(100vw, 0, 0);
          }
          50% {
            opacity: 0.85;
            transform: scaleX(1.5) translate3d(0, 0, 0);
          }
          100% {
            opacity: 0;
            transform: scaleX(0.3) translate3d(-100vw, 0, 0);
          }
        }
        @keyframes reelStreakSweepLeft {
          0% {
            opacity: 0;
            transform: scaleX(0.2) translate3d(-100vw, 0, 0);
          }
          50% {
            opacity: 0.85;
            transform: scaleX(1.5) translate3d(0, 0, 0);
          }
          100% {
            opacity: 0;
            transform: scaleX(0.3) translate3d(100vw, 0, 0);
          }
        }
        @media (max-width: 820px) {
          .reel-stage-grid {
            flex-direction: column !important;
            text-align: center !important;
            justify-content: center !important;
            gap: 16px !important;
          }
          .reel-photo-col {
            width: min(65vw, 260px) !important;
          }
          .reel-lyrics-col {
            max-width: 100% !important;
            text-align: center !important;
          }
          .reel-lyrics-col div {
            font-size: clamp(24px, 5.5vw, 42px) !important;
          }
        }
      `}</style>

      {/* ── AUDIO ELEMENT ───────────────────────────────────────────── */}
      <audio ref={audioRef} src={asset("audio/high-on-you.mp3")} preload="auto" />

      {/* ── CINEMATIC LETTERBOX BARS (2.39:1 Anamorphic Look) ────────── */}
      {started && !finished && (
        <>
          {/* TOP BAR */}
          <header
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              height: "clamp(46px, 7vh, 80px)",
              background: "linear-gradient(to bottom, #000000 70%, rgba(0,0,0,0.85) 100%)",
              zIndex: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 clamp(16px, 4vw, 40px)",
              borderBottom: "1px solid rgba(165, 132, 76, 0.2)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.9)",
              pointerEvents: "auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: isPlaying ? "#e63946" : "#c6ab72",
                  boxShadow: isPlaying ? "0 0 12px #e63946" : "none",
                  animation: isPlaying ? "wavePulse 1.4s infinite" : "none",
                }}
              />
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', Courier, monospace",
                  fontSize: "clamp(10px, 1.2vw, 12px)",
                  letterSpacing: "0.22em",
                  color: "#c6ab72",
                  textTransform: "uppercase",
                }}
              >
                [ REEL 03 ] • 35MM CINEMA • SADIE SINK
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', Courier, monospace",
                  fontSize: "clamp(10px, 1.2vw, 12px)",
                  letterSpacing: "0.18em",
                  color: "rgba(246, 242, 234, 0.6)",
                }}
              >
                {formatTime(time)} / {formatTime(END)}
              </span>

              {/* Mute Button */}
              <button
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute" : "Mute"}
                style={{
                  background: "rgba(198, 171, 114, 0.12)",
                  border: "1px solid rgba(198, 171, 114, 0.35)",
                  color: "#f6f2ea",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(198, 171, 114, 0.28)";
                  e.currentTarget.style.borderColor = "#c6ab72";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(198, 171, 114, 0.12)";
                  e.currentTarget.style.borderColor = "rgba(198, 171, 114, 0.35)";
                }}
              >
                <span>{muted ? "🔇" : "🔊"}</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "10px", letterSpacing: "0.1em" }}>
                  {muted ? "MUTED" : "SOUND ON"}
                </span>
              </button>
            </div>
          </header>

          {/* BOTTOM BAR WITH AUDIO PROGRESS & WAVEFORM */}
          <footer
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              height: "clamp(55px, 8.5vh, 90px)",
              background: "linear-gradient(to top, #000000 75%, rgba(0,0,0,0.85) 100%)",
              zIndex: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 clamp(16px, 4vw, 40px)",
              borderTop: "1px solid rgba(165, 132, 76, 0.2)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 -10px 40px rgba(0,0,0,0.9)",
              pointerEvents: "auto",
            }}
          >
            {/* Interactive Timeline Bar */}
            <div
              onClick={handleTimelineSeek}
              style={{
                position: "relative",
                width: "100%",
                height: "6px",
                background: "rgba(255, 255, 255, 0.12)",
                borderRadius: "3px",
                cursor: "pointer",
                marginBottom: "10px",
                transition: "height 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.height = "10px")}
              onMouseLeave={(e) => (e.currentTarget.style.height = "6px")}
            >
              {/* Progress Fill */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${progressPercent}%`,
                  background: "linear-gradient(90deg, #a5844c, #c6ab72 60%, #fff2cc 100%)",
                  borderRadius: "3px",
                  boxShadow: "0 0 16px rgba(198, 171, 114, 0.8)",
                  transition: "width 0.1s linear",
                }}
              />
              {/* Line Markers on Progress Bar */}
              {LINES.map((l, i) => {
                const pct = ((l.words[0].t - START) / (END - START)) * 100;
                return (
                  <div
                    key={i}
                    title={`Line ${i + 1}`}
                    style={{
                      position: "absolute",
                      left: `${pct}%`,
                      top: "-2px",
                      bottom: "-2px",
                      width: "2px",
                      background: i <= activeLineIdx ? "#ffe699" : "rgba(255, 255, 255, 0.25)",
                      pointerEvents: "none",
                    }}
                  />
                );
              })}
            </div>

            {/* Bottom Info & Waveform */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <button
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#c6ab72",
                    fontSize: "16px",
                    cursor: "pointer",
                    padding: "4px",
                  }}
                >
                  {isPlaying ? "⏸" : "▶"}
                </button>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', Courier, monospace",
                    fontSize: "11px",
                    letterSpacing: "0.15em",
                    color: "#f6f2ea",
                    textTransform: "uppercase",
                  }}
                >
                  HIGH ON YOU <span style={{ color: "#c6ab72" }}>//</span> SANGHA
                </span>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', Courier, monospace",
                    fontSize: "10px",
                    color: "rgba(198, 171, 114, 0.7)",
                    letterSpacing: "0.1em",
                  }}
                >
                  SCENE {activeLineIdx + 1} / {LINES.length}
                </span>
              </div>

              {/* Decorative Audio Waveform Visualizer */}
              <div style={{ display: "flex", alignItems: "center", gap: "3px", height: "24px" }}>
                {Array.from({ length: 22 }).map((_, wIdx) => {
                  const animDuration = 0.5 + (wIdx % 5) * 0.2;
                  const animDelay = (wIdx * 0.08) % 0.8;
                  return (
                    <div
                      key={wIdx}
                      style={{
                        width: "3px",
                        height: isPlaying ? "100%" : "3px",
                        background: "#c6ab72",
                        borderRadius: "2px",
                        opacity: 0.6,
                        animation: isPlaying
                          ? `wavePulse ${animDuration}s ease-in-out infinite alternate`
                          : "none",
                        animationDelay: `${animDelay}s`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </footer>
        </>
      )}

      {/* ── 1. CINEMATIC LANDING / IDLE SCREEN ────────────────────────── */}
      {!started && (
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 10,
            padding: "40px 20px",
            textAlign: "center",
            background:
              "radial-gradient(ellipse at 50% 45%, #211a14 0%, #110e0b 60%, #070605 100%)",
          }}
        >
          {/* Subtle Ambient Background Backdrop */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${asset(`images/opt/${IMAGES[0]}`)})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(40px) brightness(0.2) saturate(1.3)",
              opacity: 0.45,
              pointerEvents: "none",
            }}
          />

          {/* Floating Gold Bokeh Dust */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
            {BOKEH_PARTICLES.slice(0, 14).map((p) => (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  borderRadius: "50%",
                  background: p.color,
                  filter: `blur(${p.blur}px)`,
                  animation: `bokehFloat ${p.duration}s infinite ease-in-out`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </div>

          {/* Main Title Group */}
          <div style={{ position: "relative", zIndex: 12, maxWidth: "800px" }}>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontSize: "clamp(11px, 1.4vw, 13px)",
                letterSpacing: "0.35em",
                color: "#c6ab72",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              SCENE 03 • CINEMATIC VISUAL ESSAY
            </p>

            <h1
              style={{
                fontSize: "clamp(48px, 9vw, 110px)",
                fontWeight: 400,
                lineHeight: 1.05,
                color: "#f6f2ea",
                fontStyle: "italic",
                letterSpacing: "0.02em",
                margin: "0 0 16px",
                textShadow: "0 0 40px rgba(198, 171, 114, 0.4), 0 4px 30px rgba(0, 0, 0, 0.8)",
              }}
            >
              High On You
            </h1>

            <p
              style={{
                fontFamily: "'Archivo', sans-serif",
                fontSize: "clamp(14px, 2vw, 18px)",
                color: "rgba(246, 242, 234, 0.7)",
                maxWidth: "540px",
                margin: "0 auto 36px",
                lineHeight: 1.6,
                fontWeight: 300,
              }}
            >
              Synchronized word-by-word After Effects poetry with Sadie Sink.
              Audio sequence: 01:43 — 02:17.
            </p>

            {/* Dramatic Start Cinema Button */}
            <button
              onClick={startCinema}
              className="film-start"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "16px",
                background: "linear-gradient(135deg, rgba(198, 171, 114, 0.2), rgba(165, 132, 76, 0.08))",
                border: "1px solid rgba(198, 171, 114, 0.5)",
                color: "#f6f2ea",
                padding: "20px 46px",
                borderRadius: "999px",
                fontSize: "17px",
                letterSpacing: "0.18em",
                cursor: "pointer",
                boxShadow: "0 0 45px -10px rgba(198, 171, 114, 0.4), inset 0 0 20px rgba(198, 171, 114, 0.1)",
                transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.04) translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 0 65px -5px rgba(212, 163, 89, 0.7), inset 0 0 30px rgba(212, 163, 89, 0.25)";
                e.currentTarget.style.borderColor = "#ffd875";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1) translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 0 45px -10px rgba(198, 171, 114, 0.4), inset 0 0 20px rgba(198, 171, 114, 0.1)";
                e.currentTarget.style.borderColor = "rgba(198, 171, 114, 0.5)";
              }}
            >
              <span style={{ color: "#ffd875", fontSize: "15px" }}>▶</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, textTransform: "uppercase" }}>
                Begin Experience
              </span>
            </button>

            <p
              style={{
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontSize: "11px",
                color: "rgba(198, 171, 114, 0.6)",
                letterSpacing: "0.25em",
                marginTop: "24px",
              }}
            >
              ﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـ
            </p>
          </div>
        </section>
      )}

      {/* ── 2. CINEMATIC INTRO COUNTDOWN & TITLE SEQUENCE ───────────── */}
      {started && introActive && (
        <section
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 90,
            background: "#080605",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            overflow: "hidden",
          }}
        >
          {/* Anamorphic Horizontal Lens Flare Sweep */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              right: 0,
              height: "2px",
              background: "linear-gradient(90deg, transparent 0%, #a5844c 20%, #ffeaa7 50%, #a5844c 80%, transparent 100%)",
              boxShadow: "0 0 50px 8px rgba(255, 235, 170, 0.8), 0 0 100px 20px rgba(198, 171, 114, 0.5)",
              animation: "flareSweep 2.2s infinite ease-in-out",
              pointerEvents: "none",
            }}
          />

          {/* Golden Bokeh Floating during Intro */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {BOKEH_PARTICLES.map((p) => (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  borderRadius: "50%",
                  background: p.color,
                  filter: `blur(${p.blur}px)`,
                  animation: `bokehFloat ${p.duration}s infinite ease-in-out`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </div>

          {/* Letterbox Bars Sliding In */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "clamp(50px, 8vh, 90px)",
              background: "#000000",
              borderBottom: "1px solid rgba(198, 171, 114, 0.25)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "clamp(50px, 8vh, 90px)",
              background: "#000000",
              borderTop: "1px solid rgba(198, 171, 114, 0.25)",
            }}
          />

          {/* Countdown & Title Reveal Container */}
          <div style={{ position: "relative", zIndex: 10, padding: "0 20px" }}>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontSize: "13px",
                letterSpacing: "0.4em",
                color: "#c6ab72",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              WARNER CHAPPELL • SANGHA • SADIE SINK
            </p>

            {/* Song Title Revealed with Intense Letter Glow */}
            <h1
              style={{
                fontSize: "clamp(46px, 8vw, 100px)",
                fontStyle: "italic",
                letterSpacing: "0.15em",
                color: "#f6f2ea",
                margin: "0 0 20px",
                animation: "titleGlowPulse 2.5s infinite ease-in-out",
                textTransform: "uppercase",
              }}
            >
              High On You
            </h1>

            {/* Giant Countdown Number */}
            <div
              key={introCountdown}
              style={{
                fontSize: "clamp(72px, 14vw, 160px)",
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontWeight: 700,
                color: "#ffd875",
                lineHeight: 1,
                textShadow: "0 0 40px rgba(255, 216, 117, 0.8), 0 0 80px rgba(198, 171, 114, 0.5)",
                animation: "countPush 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            >
              0{introCountdown}
            </div>

            <p
              style={{
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontSize: "11px",
                letterSpacing: "0.3em",
                color: "rgba(246, 242, 234, 0.6)",
                textTransform: "uppercase",
                marginTop: "16px",
              }}
            >
              INITIALIZING ANAMORPHIC SEQUENCE...
            </p>

            {/* Skip Intro Button */}
            <button
              onClick={skipIntro}
              style={{
                marginTop: "30px",
                background: "rgba(198, 171, 114, 0.1)",
                border: "1px solid rgba(198, 171, 114, 0.3)",
                color: "#c6ab72",
                padding: "8px 24px",
                borderRadius: "999px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.2em",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(198, 171, 114, 0.25)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(198, 171, 114, 0.1)")}
            >
              SKIP INTRO ⏭
            </button>
          </div>
        </section>
      )}

      {/* ── 3. FULL-SCREEN CINEMATIC PLAYBACK STAGE (EDITABLE REEL MOTION) ── */}
      {started && !introActive && !finished && (
        <section
          style={{
            position: "fixed",
            inset: 0,
            overflow: "hidden",
            zIndex: 50,
            background: "#080605",
            userSelect: "none",
          }}
        >
          {/* ── LAYER 1: DEEP AMBIENT BACKGROUND WITH PARALLAX ──────── */}
          <div
            style={{
              position: "absolute",
              inset: "-5%",
              width: "110%",
              height: "110%",
              transform: `translate3d(${mouseOffset.x * -10}px, ${mouseOffset.y * -10}px, 0)`,
              transition: "transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)",
              zIndex: 1,
            }}
          >
            {LINES.map((line, idx) => {
              const imgName = IMAGES[idx % IMAGES.length];
              const isActive = idx === activeLineIdx;
              return (
                <div
                  key={`bg-${idx}`}
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url(${asset(`images/opt/${imgName}`)})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "blur(44px) brightness(0.2) saturate(1.4)",
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />
              );
            })}
          </div>

          {/* ── LAYER 2: ATMOSPHERIC FLOATING PARTICLES & BOKEH ─────── */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              pointerEvents: "none",
              transform: `translate3d(${mouseOffset.x * 20}px, ${mouseOffset.y * 20}px, 0)`,
              transition: "transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          >
            {BOKEH_PARTICLES.map((p) => (
              <div
                key={`bokeh-${p.id}`}
                style={{
                  position: "absolute",
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  borderRadius: "50%",
                  background: p.color,
                  filter: `blur(${p.blur}px)`,
                  animation: `bokehFloat ${p.duration}s infinite ease-in-out`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </div>

          {/* ── LAYER 3: THE EDITABLE REEL SCENE CONTAINER ──────────── */}
          {/* Keyed by activeLineIdx so whenever the verse changes, new animation executes! */}
          <div
            key={`reel-scene-${activeLineIdx}`}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(55px, 8.5vh, 95px) clamp(20px, 5vw, 90px)",
              pointerEvents: "none",
            }}
          >
            {/* Cinematic Anamorphic Light Streak Sweep along the motion direction */}
            <div
              style={{
                position: "absolute",
                top: "46%",
                left: 0,
                right: 0,
                height: "2px",
                background:
                  "linear-gradient(90deg, transparent 0%, #a5844c 25%, #fff2cc 50%, #a5844c 75%, transparent 100%)",
                boxShadow:
                  "0 0 45px 8px rgba(255, 235, 170, 0.75), 0 0 90px 18px rgba(198, 171, 114, 0.4)",
                animation:
                  activeLineIdx % 2 === 0
                    ? "reelStreakSweepRight 0.8s ease-out forwards"
                    : "reelStreakSweepLeft 0.8s ease-out forwards",
                pointerEvents: "none",
                zIndex: 15,
              }}
            />

            <div
              className="reel-stage-grid"
              style={{
                width: "100%",
                maxWidth: "1320px",
                display: "flex",
                flexDirection: activeLineIdx % 2 === 0 ? "row" : "row-reverse",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "clamp(24px, 5vw, 80px)",
              }}
            >
              {/* 1. THE MOVING PHOTO CARD */}
              {/* Enters from Right to Left (even) or Left to Right (odd), and STAYS in place with gentle float */}
              <div
                className="reel-photo-col"
                style={{
                  flex: "0 0 auto",
                  width: "clamp(260px, 32vw, 450px)",
                  position: "relative",
                  zIndex: 25, /* Above initial lyrics position so lyrics emerge from behind */
                  animation:
                    activeLineIdx % 2 === 0
                      ? "reelImageInRight 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards, reelCardFloatLeft 6s ease-in-out infinite 0.85s"
                      : "reelImageInLeft 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards, reelCardFloatRight 6s ease-in-out infinite 0.85s",
                }}
              >
                {/* Outer Glassmorphism Card Frame */}
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3 / 4",
                    borderRadius: "22px",
                    overflow: "hidden",
                    border: "1.5px solid rgba(212, 163, 89, 0.45)",
                    boxShadow:
                      "0 35px 85px -15px rgba(0, 0, 0, 0.95), 0 0 50px rgba(165, 132, 76, 0.25)",
                    background: "#14110e",
                  }}
                >
                  {/* The Image with subtle Ken Burns drift */}
                  <img
                    src={asset(`images/opt/${IMAGES[activeLineIdx % IMAGES.length]}`)}
                    alt={`Sadie Sink scene ${activeLineIdx + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center 25%",
                      display: "block",
                      filter: "saturate(0.98) contrast(1.08) sepia(0.05)",
                      animation: `kenBurns${["A", "B", "C", "D"][activeLineIdx % 4]} 18s ease-in-out infinite alternate`,
                    }}
                  />

                  {/* Cinematic Vignette Overlay inside Card */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(10,8,6,0.85) 0%, rgba(10,8,6,0.12) 50%, rgba(10,8,6,0.4) 100%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* High-End Glass Sheen Wipe on Entry */}
                  <div
                    style={{
                      position: "absolute",
                      inset: "-60%",
                      width: "220%",
                      height: "220%",
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)",
                      animation: "reelSheenWipe 1.3s ease-out 0.2s forwards",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Editable Reel Film Header Badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: "16px",
                      left: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      zIndex: 6,
                    }}
                  >
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "7px",
                        background: "rgba(10, 8, 6, 0.7)",
                        backdropFilter: "blur(6px)",
                        padding: "5px 12px",
                        borderRadius: "999px",
                        border: "1px solid rgba(198, 171, 114, 0.35)",
                      }}
                    >
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: "#ffd875",
                          boxShadow: "0 0 8px #ffd875",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "'IBM Plex Mono', Courier, monospace",
                          fontSize: "10px",
                          letterSpacing: "0.18em",
                          color: "#ffd875",
                          textTransform: "uppercase",
                        }}
                      >
                        REEL 0{activeLineIdx + 1} // 35MM
                      </span>
                    </div>

                    {/* Botanical Corner Accent Motif */}
                    {activeLine && activeLine.decor && (
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          color: "#ffd875",
                          filter: "drop-shadow(0 0 10px rgba(255, 216, 117, 0.7))",
                          animation: "decorBloom 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards",
                        }}
                      >
                        <BotanicalDecor type={activeLine.decor} className="w-full h-full block" />
                      </div>
                    )}
                  </div>

                  {/* Film Metadata & Timecode Footer inside Card */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      left: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      zIndex: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: "9px",
                        letterSpacing: "0.22em",
                        color: "rgba(246, 242, 234, 0.75)",
                        textTransform: "uppercase",
                      }}
                    >
                      FRAME 0{activeLineIdx + 1} • {formatTime(activeLine.words[0].t)}
                    </span>
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: "9px",
                        letterSpacing: "0.2em",
                        color: "#c6ab72",
                      }}
                    >
                      SADIE SINK
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. THE LYRICS: APPEARS FROM BEHIND THE PIC AND STAYS ON THE OPPOSITE SIDE */}
              <div
                className="reel-lyrics-col"
                style={{
                  flex: "1 1 clamp(320px, 48vw, 680px)",
                  maxWidth: "680px",
                  position: "relative",
                  zIndex: 18,
                  textAlign: activeLineIdx % 2 === 0 ? "left" : "right",
                  animation:
                    activeLineIdx % 2 === 0
                      ? "reelLyricsRevealRight 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both"
                      : "reelLyricsRevealLeft 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both",
                }}
              >
                {/* Verse Eyebrow Badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "16px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', Courier, monospace",
                      fontSize: "clamp(11px, 1.2vw, 13px)",
                      letterSpacing: "0.28em",
                      color: "#c6ab72",
                      textTransform: "uppercase",
                      background: "rgba(198, 171, 114, 0.12)",
                      border: "1px solid rgba(198, 171, 114, 0.35)",
                      padding: "4px 14px",
                      borderRadius: "999px",
                    }}
                  >
                    — VERSE 0{activeLineIdx + 1} OF 10 —
                  </span>
                </div>

                {/* Real-time Karaoke Lyrics Display */}
                <div
                  style={{
                    fontSize: "clamp(34px, 4.8vw, 66px)",
                    fontWeight: 500,
                    fontStyle: "italic",
                    lineHeight: 1.18,
                    letterSpacing: "0.01em",
                    color: "#f6f2ea",
                    textShadow: "0 2px 30px rgba(0, 0, 0, 0.95)",
                  }}
                >
                  {activeLine.words.map((wd, wIdx) => {
                    const isSung = time >= wd.t;
                    const isCurrent = wIdx === currentWordIdx;

                    return (
                      <span
                        key={wIdx}
                        style={{
                          display: "inline-block",
                          margin: "0 0.18em",
                          transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                          opacity: isSung ? 1 : 0.24,
                          transform: isCurrent
                            ? "scale(1.15) translateY(-3px)"
                            : isSung
                            ? "scale(1) translateY(0)"
                            : "scale(0.96) translateY(2px)",
                          color: isCurrent
                            ? "#ffffff"
                            : isSung
                            ? "#ffd875"
                            : "rgba(246, 242, 234, 0.4)",
                          textShadow: isCurrent
                            ? "0 0 28px rgba(255, 235, 170, 0.95), 0 0 55px rgba(212, 163, 89, 0.75), 0 2px 10px rgba(0,0,0,0.9)"
                            : isSung
                            ? "0 0 16px rgba(198, 171, 114, 0.45), 0 2px 10px rgba(0,0,0,0.9)"
                            : "none",
                          animation: isCurrent ? "reelWordPop 0.35s ease-out" : "none",
                        }}
                      >
                        {wd.w}
                      </span>
                    );
                  })}
                </div>

                {/* Delicate Gold Decorative Divider Line */}
                <div
                  style={{
                    width: "140px",
                    height: "1px",
                    background: "linear-gradient(90deg, transparent, #c6ab72, transparent)",
                    marginTop: "24px",
                    marginLeft: activeLineIdx % 2 === 0 ? "0" : "auto",
                    marginRight: activeLineIdx % 2 === 0 ? "auto" : "0",
                    opacity: 0.8,
                  }}
                />

                {/* Reel Motion Indicator Stamp */}
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', Courier, monospace",
                    fontSize: "10.5px",
                    letterSpacing: "0.22em",
                    color: "rgba(198, 171, 114, 0.6)",
                    textTransform: "uppercase",
                    marginTop: "16px",
                  }}
                >
                  {activeLineIdx % 2 === 0
                    ? "← REEL MOTION LOCKED // SANGHA"
                    : "SANGHA // REEL MOTION LOCKED →"}
                </p>
              </div>
            </div>
          </div>

          {/* ── LAYER 4: 35MM FILM GRAIN & VIGNETTE OVERLAY ─────────── */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 30,
              background:
                "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(10, 8, 6, 0.55) 78%, rgba(5, 4, 3, 0.95) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 31,
              opacity: 0.05,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              mixBlendMode: "overlay",
            }}
          />
        </section>
      )}

      {/* ── 4. END CREDITS & ARCHIVE GALLERY VIEW ───────────────────── */}
      {started && finished && (
        <section
          style={{
            position: "relative",
            zIndex: 30,
            background: "#080605",
            minHeight: "100vh",
            paddingTop: "60px",
          }}
        >
          {/* Top Mute / Replay Header */}
          <div
            style={{
              position: "fixed",
              top: "20px",
              right: "24px",
              zIndex: 80,
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <button
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "rgba(198, 171, 114, 0.15)",
                border: "1px solid rgba(198, 171, 114, 0.4)",
                color: "#f6f2ea",
                fontSize: "18px",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                backdropFilter: "blur(8px)",
              }}
            >
              {muted ? "🔇" : "🔊"}
            </button>
          </div>

          {/* Dramatic End Card */}
          <div
            className="film-end"
            style={{
              minHeight: "92vh",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "40px 24px",
              position: "relative",
            }}
          >
            <p
              className="film-end__eyebrow"
              style={{
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontSize: "12px",
                letterSpacing: "0.35em",
                color: "#c6ab72",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}
            >
              SCENE 03 COMPLETE • HIGH ON YOU
            </p>

            <h1
              className="film-end__title"
              style={{
                fontSize: "clamp(52px, 9vw, 115px)",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#f6f2ea",
                margin: "0 0 16px",
                textShadow: "0 0 50px rgba(198, 171, 114, 0.4)",
              }}
            >
              Sadie Sink
            </h1>

            <p
              className="film-end__credit"
              style={{
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontSize: "12px",
                letterSpacing: "0.22em",
                color: "#c6ab72",
                textTransform: "uppercase",
                marginBottom: "24px",
              }}
            >
              MUSIC: SANGHA • LYRICS: GULZAR REFERENCES • HER STORY
            </p>

            <p
              style={{
                fontFamily: "'Archivo', sans-serif",
                fontSize: "15px",
                color: "rgba(246, 242, 234, 0.7)",
                maxWidth: "480px",
                margin: "0 auto 36px",
                lineHeight: 1.6,
              }}
            >
              "Mainu Sanghe di shayari kamzor lagdi... Ajj kal sanu teri tod lagdi."
              <br />
              <span style={{ color: "#ffd875", fontSize: "14px", marginTop: "8px", display: "inline-block" }}>
                Thank you for watching this visual celebration.
              </span>
            </p>

            {/* Action Buttons: Replay & Browse Archive */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
              <button
                onClick={replay}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "linear-gradient(135deg, rgba(198, 171, 114, 0.25), rgba(165, 132, 76, 0.1))",
                  border: "1px solid #c6ab72",
                  color: "#f6f2ea",
                  padding: "16px 36px",
                  borderRadius: "999px",
                  fontSize: "15px",
                  letterSpacing: "0.14em",
                  cursor: "pointer",
                  boxShadow: "0 0 35px rgba(198, 171, 114, 0.3)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <span>↺</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>REPLAY FILM</span>
              </button>

              <button
                onClick={() => {
                  setShowGallery(true);
                  if (galleryRef.current) {
                    galleryRef.current.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "rgba(246, 242, 234, 0.06)",
                  border: "1px solid rgba(246, 242, 234, 0.25)",
                  color: "#f6f2ea",
                  padding: "16px 36px",
                  borderRadius: "999px",
                  fontSize: "15px",
                  letterSpacing: "0.14em",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(246, 242, 234, 0.14)";
                  e.currentTarget.style.borderColor = "#c6ab72";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(246, 242, 234, 0.06)";
                  e.currentTarget.style.borderColor = "rgba(246, 242, 234, 0.25)";
                }}
              >
                <span>📜</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>VIEW ALL LYRICS</span>
              </button>
            </div>

            <p
              className="film-end__hint"
              style={{
                fontFamily: "'IBM Plex Mono', Courier, monospace",
                fontSize: "11px",
                letterSpacing: "0.2em",
                color: "rgba(198, 171, 114, 0.5)",
                marginTop: "30px",
                textTransform: "uppercase",
              }}
            >
              SCROLL DOWN TO EXPLORE THE VISUAL ARCHIVE ↓
            </p>
          </div>

          {/* ── READABLE FULL EDITORIAL PAGE ARCHIVE ────────────────── */}
          <div ref={galleryRef} className="film-page" style={{ padding: "60px 6vw 120px" }}>
            <div
              style={{
                maxWidth: "1100px",
                margin: "0 auto 60px",
                textAlign: "center",
                borderBottom: "1px solid rgba(198, 171, 114, 0.2)",
                paddingBottom: "30px",
              }}
            >
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', Courier, monospace",
                  fontSize: "12px",
                  letterSpacing: "0.3em",
                  color: "#c6ab72",
                  textTransform: "uppercase",
                }}
              >
                COMPLETE VERSE ARCHIVE & PORTFOLIO
              </p>
              <h2
                style={{
                  fontSize: "clamp(36px, 6vw, 64px)",
                  fontStyle: "italic",
                  fontWeight: 400,
                  margin: "10px 0",
                  color: "#f6f2ea",
                }}
              >
                Every Word & Frame
              </h2>
            </div>

            {/* Alternating Lyric Rows with Matching Portraits */}
            <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "80px" }}>
              {LINES.map((line, idx) => {
                const imgName = IMAGES[idx % IMAGES.length];
                const isEven = idx % 2 === 0;

                return (
                  <article
                    key={idx}
                    style={{
                      display: "flex",
                      flexDirection: isEven ? "row" : "row-reverse",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "clamp(30px, 6vw, 80px)",
                      flexWrap: "wrap",
                    }}
                  >
                    {/* Portrait Card */}
                    <div
                      style={{
                        position: "relative",
                        flex: "0 0 min(100%, 420px)",
                        borderRadius: "16px",
                        overflow: "hidden",
                        border: "1px solid rgba(198, 171, 114, 0.3)",
                        boxShadow: "0 30px 70px -20px rgba(0,0,0,0.8)",
                      }}
                    >
                      <img
                        src={asset(`images/opt/${imgName}`)}
                        alt=""
                        loading="lazy"
                        style={{
                          width: "100%",
                          height: "auto",
                          display: "block",
                          aspectRatio: "3 / 4",
                          objectFit: "cover",
                          filter: "saturate(0.95) contrast(1.05)",
                        }}
                      />
                      {/* Botanical Motif Accent */}
                      {line.decor && (
                        <div
                          style={{
                            position: "absolute",
                            top: "16px",
                            right: "16px",
                            width: "56px",
                            height: "56px",
                            color: "#ffd875",
                            filter: "drop-shadow(0 0 10px rgba(255, 216, 117, 0.6))",
                          }}
                        >
                          <BotanicalDecor type={line.decor} className="w-full h-full block" />
                        </div>
                      )}
                    </div>

                    {/* Lyric Content */}
                    <div
                      style={{
                        flex: "1 1 400px",
                        textAlign: isEven ? "left" : "right",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'IBM Plex Mono', Courier, monospace",
                          fontSize: "12px",
                          letterSpacing: "0.22em",
                          color: "#c6ab72",
                          textTransform: "uppercase",
                          marginBottom: "12px",
                        }}
                      >
                        VERSE 0{idx + 1} • {formatTime(line.words[0].t)}
                      </div>

                      <div
                        style={{
                          fontSize: "clamp(28px, 4.5vw, 48px)",
                          fontStyle: "italic",
                          lineHeight: 1.22,
                          color: "#f6f2ea",
                          textShadow: "0 0 20px rgba(198, 171, 114, 0.3)",
                        }}
                      >
                        {line.words.map((wd) => wd.w).join(" ")}
                      </div>

                      <button
                        onClick={() => jumpToLine(idx)}
                        style={{
                          marginTop: "20px",
                          background: "none",
                          border: "1px solid rgba(198, 171, 114, 0.3)",
                          color: "#c6ab72",
                          padding: "6px 18px",
                          borderRadius: "999px",
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: "11px",
                          letterSpacing: "0.15em",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "#ffd875";
                          e.currentTarget.style.color = "#ffd875";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "rgba(198, 171, 114, 0.3)";
                          e.currentTarget.style.color = "#c6ab72";
                        }}
                      >
                        PLAY FROM THIS VERSE ▶
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
