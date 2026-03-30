import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";

// ─── Data ─────────────────────────────────────────────────────────────────────
const stats = [
  {
    number: "4+",
    title: "Years of Experience",
    sub: "PR, Communications & Strategic Storytelling",
  },
  {
    number: "6+",
    title: "Major Clients Managed",
    sub: "Across Tech, Healthcare & Sustainability",
  },
  {
    number: "3",
    title: "Key Sectors",
    sub: "Tech & AI · Healthcare · Circular Economy",
  },
];

const headlineWords = ["Shaping", "narratives", "that", "move", "industries."];

// ─── Variants ─────────────────────────────────────────────────────────────────
const leftColVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const fadeUpVariant = {
  hidden:   { opacity: 0, y: 22 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const wordVariant = {
  hidden:   { opacity: 0, y: 28, skewY: 2 },
  visible:  { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const cardVariant = {
  hidden:   { opacity: 0, x: 36, filter: "blur(4px)" },
  visible:  { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// ─── MainHero ─────────────────────────────────────────────────────────────────
/**
 * Place this directly after <FrameHero />.
 *
 *   <FrameHero />
 *   <MainHero />          ← here
 *   <WorkSection />
 *   ...
 *
 * It occupies 200vh of scroll runway. The panel peels up from below with a
 * rounded-card feel that flattens as it docks to the top. Inner content
 * re-animates every time the panel enters/leaves view (scroll up & down).
 */
export default function MainHero() {
  const panelRef   = useRef(null);
  const contentRef = useRef(null);

  // ── Peel-up entrance driven by panel's scroll position ───────────────────
  // offset["start end"→"start start"]:
  //   0 = panel's top edge hits viewport bottom (just about to enter)
  //   1 = panel's top edge hits viewport top    (fully docked)
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "start start"],
  });

  const panelY            = useTransform(scrollYProgress, [0, 1], ["72px", "0px"]);
  const panelOpacity      = useTransform(scrollYProgress, [0, 0.55], [0, 1]);
  const panelBorderRadius = useTransform(scrollYProgress, [0, 1], ["24px", "0px"]);
  const panelBoxShadow    = useTransform(
    scrollYProgress,
    [0, 1],
    ["0 -28px 64px rgba(0,0,0,0.13)", "0 0px 0px rgba(0,0,0,0)"]
  );

  // ── Inner content animates in/out as panel enters/leaves view ────────────
  // once: false → re-fires when scrolling back up too
  const inView = useInView(contentRef, { once: false, margin: "-8%" });

  return (
    // 200vh runway — sticky inner panel pins while scroll plays
    <div ref={panelRef} className="relative h-[200vh] z-10">
      <div className="sticky top-0 h-screen overflow-hidden">

        <motion.div
          style={{
            y:            panelY,
            opacity:      panelOpacity,
            borderRadius: panelBorderRadius,
            boxShadow:    panelBoxShadow,
          }}
          className="h-full w-full bg-cream flex items-center
                     pt-24 pb-16 px-10 relative overflow-hidden"
        >

          {/* Accent radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 80% 40%, rgba(200,90,46,0.07) 0%, transparent 70%)",
            }}
          />

          <div
            ref={contentRef}
            className="grid grid-cols-2 gap-16 items-center max-w-[1100px] mx-auto w-full"
          >

            {/* ── Left column ── */}
            <motion.div
              variants={leftColVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >

              {/* Eyebrow */}
              <motion.div
                variants={fadeUpVariant}
                className="flex items-center gap-3 mb-5"
              >
                <motion.span
                  className="block h-px bg-accent"
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ width: 32, originX: 0 }}
                />
                <span className="text-[11px] font-medium tracking-[2.5px] uppercase text-accent">
                  PR Strategist · Hyderabad, India
                </span>
              </motion.div>

              {/* Headline — word by word */}
              <motion.h1
                variants={{
                  hidden:   {},
                  visible:  { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
                }}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="font-display text-[clamp(40px,6vw,72px)] leading-[1.05]
                           font-bold text-ink tracking-tight mb-6
                           flex flex-wrap gap-x-[0.22em]"
              >
                {headlineWords.map((word, i) => (
                  <motion.span
                    key={i}
                    variants={wordVariant}
                    className={word === "narratives" ? "italic text-accent" : ""}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>

              {/* Body copy */}
              <motion.p
                variants={fadeUpVariant}
                className="text-[15px] text-ink-soft leading-[1.8] mb-9 max-w-[420px]"
              >
                Communications professional with 4 years of experience crafting
                strategic stories across Tech & AI, Healthcare, and Sustainability —
                for brands that want to lead conversations, not just join them.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUpVariant} className="flex gap-4 flex-wrap">

                <motion.a
                  href="#work"
                  className="bg-ink text-cream px-7 py-3 rounded-sm text-[13px]
                             font-medium tracking-[0.4px] relative overflow-hidden"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  {/* Fill slides in on hover */}
                  <motion.span
                    className="absolute inset-0 bg-accent"
                    initial={{ x: "-101%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    style={{ zIndex: 0 }}
                  />
                  <span className="relative z-10">View My Work</span>
                </motion.a>

                <motion.a
                  href="#contact"
                  className="border border-black/20 text-ink px-7 py-3
                             rounded-sm text-[13px] font-normal"
                  whileHover={{
                    borderColor: "rgba(200,90,46,0.6)",
                    color: "rgb(200,90,46)",
                    y: -1,
                  }}
                  whileTap={{ y: 0 }}
                >
                  Let's Connect
                </motion.a>

              </motion.div>
            </motion.div>

            {/* ── Right column — stat cards ── */}
            <motion.div
              className="flex flex-col gap-4"
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={{
                hidden:   {},
                visible:  { transition: { staggerChildren: 0.13, delayChildren: 0.25 } },
              }}
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.title}
                  variants={cardVariant}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                  className="bg-cream-white border border-black/10 rounded-lg px-6 py-5
                             flex items-center gap-5 relative overflow-hidden cursor-default"
                >
                  {/* Left accent bar grows in from bottom */}
                  <motion.span
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent rounded-l-lg"
                    initial={{ scaleY: 0 }}
                    animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.35 + i * 0.1,
                    }}
                    style={{ originY: 1 }}
                  />

                  <span className="font-display text-[36px] font-bold text-accent leading-none min-w-[60px]">
                    {s.number}
                  </span>

                  <div>
                    <p className="text-[15px] font-medium text-ink mb-0.5">{s.title}</p>
                    <p className="text-[13px] text-ink-soft leading-snug">{s.sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}