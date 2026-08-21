import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import Preloader from "./components/Preloader";
import Ambient from "./components/Ambient";
import Cursor from "./components/Cursor";
import ProgressRail from "./components/ProgressRail";
import SiteHeader from "./components/SiteHeader";
import Footer from "./components/Footer";
import PageShell from "./components/PageShell";

import Home from "./pages/Home";
import Prologue from "./pages/Prologue";
import Filmography from "./pages/Filmography";
import UpsideDown from "./pages/UpsideDown";
import Frames from "./pages/Frames";
import Epilogue from "./pages/Epilogue";
import Credits from "./pages/Credits";

const EASE_IO = [0.65, 0.05, 0, 1];

export default function App() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [stage, setStage] = useState("idle"); // idle | cover | reveal

  useEffect(() => {
    if (reduced) {
      window.scrollTo(0, 0);
      setDisplayLocation(location);
      return;
    }
    if (location.pathname !== displayLocation.pathname) {
      setStage("cover");
    }
  }, [location, displayLocation, reduced]);

  return (
    <>
      <Preloader />
      <Ambient />
      <Cursor />
      <ProgressRail />
      <SiteHeader />

      <main>
        <Routes location={displayLocation}>
          <Route path="/" element={<PageShell><Home /></PageShell>} />
          <Route path="/prologue" element={<PageShell><Prologue /></PageShell>} />
          <Route path="/filmography" element={<PageShell><Filmography /></PageShell>} />
          <Route path="/upside-down" element={<PageShell><UpsideDown /></PageShell>} />
          <Route path="/frames" element={<PageShell><Frames /></PageShell>} />
          <Route path="/epilogue" element={<PageShell><Epilogue /></PageShell>} />
          <Route path="/credits" element={<PageShell><Credits /></PageShell>} />
          <Route path="*" element={<PageShell><Home /></PageShell>} />
        </Routes>
      </main>

      {displayLocation.pathname !== "/credits" && <Footer />}

      <AnimatePresence>
        {stage !== "idle" && (
          <motion.div
            key="curtain"
            className="curtain"
            initial={{ scaleY: stage === "cover" ? 0 : 1 }}
            animate={{ scaleY: stage === "cover" ? 1 : 0 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.55, ease: EASE_IO }}
            style={{ transformOrigin: stage === "cover" ? "top" : "bottom" }}
            onAnimationComplete={() => {
              if (stage === "cover") {
                window.scrollTo(0, 0);
                setDisplayLocation(location);
                setStage("reveal");
              } else {
                setStage("idle");
              }
            }}
          >
            <span className="curtain__mark font-display">S</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
