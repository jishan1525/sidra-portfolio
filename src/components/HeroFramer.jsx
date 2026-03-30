import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const name = "Sidra S Khan";

// ─── Letter ──────────────────────────────────────────────────────────────────
function Letter({ char }) {
  const [key, setKey] = useState(0);

  return (
    <span
      className="relative inline-block overflow-hidden cursor-pointer select-none"
      onMouseEnter={() => setKey((k) => k + 1)}
    >
      {/* Main letter — slides in from left on each hover */}
      <motion.span
        key={key}
        initial={{ x: "-100%" }}
        animate={{ x: "0%" }}
        transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>

      {/* Ghost trail — exits to the right */}
      <motion.span
        key={`ghost-${key}`}
        initial={{ x: "0%" }}
        animate={{ x: "100%" }}
        transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
        className="absolute left-0 top-0 opacity-20 pointer-events-none"
        aria-hidden
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
}

// ─── FrameHero ────────────────────────────────────────────────────────────────
/**
 * Usage in your page:
 *
 *   <FrameHero />
 *   <MainHero />
 *   ...other sections
 *
 * The parent wrapper must NOT have overflow-hidden so window scroll propagates.
 * FrameHero occupies 150vh of scroll runway; the inner content is sticky.
 */
export default function FrameHero() {
  const ref = useRef(null);

  // 0 = panel top at viewport top  →  1 = panel bottom at viewport top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // ── scroll-driven transforms ──────────────────────────────────────────────
  const rawScale   = useTransform(scrollYProgress, [0, 1],         [1, 2.6]);
  const opacity    = useTransform(scrollYProgress, [0, 0.6, 1],    [1, 0.9, 0]);
  const rawBlur    = useTransform(scrollYProgress, [0, 0.55, 1],   [0, 0, 14]);
  const y          = useTransform(scrollYProgress, [0, 1],         ["0%", "-28%"]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08],     [1, 0]);

  // Spring on scale → feels physical, not mechanical
  const scale  = useSpring(rawScale, { stiffness: 75, damping: 18 });
  const filter = useTransform(rawBlur, (v) => `blur(${v}px)`);

  return (
    // 150vh runway so scroll-driven bulge has space to play
    <div ref={ref} className="relative h-[150vh] z-0">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center bg-cream">

        {/* Breathing radial glow behind the name */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 40% at 50% 50%, rgba(200,90,46,0.08) 0%, transparent 70%)",
          }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Perspective wrapper → scale reads as Z-depth, not flat zoom */}
        <div style={{ perspective: "900px" }}>
          <motion.h1
            style={{ scale, opacity, filter, y }}
            className="font-display font-bold leading-none flex flex-wrap
                       justify-center text-center tracking-[-0.03em]
                       text-[12vw] sm:text-[10vw] md:text-[8vw]
                       lg:text-[7vw] xl:text-[6vw]"
          >
            {name.split("").map((char, i) => (
              <Letter key={i} char={char} />
            ))}
          </motion.h1>
        </div>

        {/* Scroll hint — vanishes the moment scroll begins */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2
                     flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-[10px] tracking-[3px] uppercase text-ink/40">
            Scroll
          </span>
          <motion.span
            className="block w-px h-8 bg-ink/20 origin-top"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

      </div>
    </div>
  );
}