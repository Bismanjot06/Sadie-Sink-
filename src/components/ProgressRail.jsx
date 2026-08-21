import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useState } from "react";

const LABELS = ["00", "01", "02", "03", "04", "05", "06"];

export default function ProgressRail() {
  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });
  const fillH = useTransform(spring, [0, 1], ["0%", "100%"]);
  const barW = useTransform(spring, [0, 1], ["0%", "100%"]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(LABELS.length - 1, Math.round(v * (LABELS.length - 1))));
  });

  return (
    <>
      <aside className="rail" aria-hidden="true">
        <div className="rail__track">
          <motion.div className="rail__fill" style={{ height: fillH }} />
        </div>
        <div className="rail__labels mono">
          {LABELS.map((l, i) => (
            <span key={l} className={i === active ? "is-active" : ""}>
              {l}
            </span>
          ))}
        </div>
        <span className="rail__cap mono">The reel</span>
      </aside>
      <motion.div className="topbar" style={{ width: barW }} aria-hidden="true" />
    </>
  );
}
