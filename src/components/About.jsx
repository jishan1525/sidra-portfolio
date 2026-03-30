import React from 'react';

const expertise = [
  'Media Relations & Press Strategy',
  'Thought Leadership & Authored Content',
  'Executive & Leadership Profiling',
  'IPO PR & Investor Communications',
  'Campaign Development & Execution',
  'Competitive Intelligence & Mapping',
  'Sustainability & ESG Narratives',
  'Integrated Communications Planning',
];

const sectors = [
  'Tech & AI',
  'Healthcare',
  'Sustainability',
  'Corporate Comms',
  'IPO PR',
  'Media Relations',
];

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10  border-y border-black/10 py-20 px-6 sm:px-10"
    >
      <div className="max-w-[1100px] mx-auto">
        
        {/* Heading line */}
        <div className="flex items-center gap-3 mb-3">
          <span className="block w-8 h-px bg-accent" />
          <span className="text-[11px] font-medium tracking-[2.5px] uppercase text-accent">
            About Me
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          
          {/* LEFT */}
          <div>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-tight mb-8">
              Storyteller. Strategist.<br />Communications Lead.
            </h2>

            <div className="space-y-5 text-[15px] sm:text-[16px] text-ink-soft leading-[1.8]">
              <p>
                I'm <strong className="text-ink font-medium">Sidra S. Khan</strong>, a PR and communications professional who believes the best stories don’t just get coverage—they create credibility.
              </p>

              <p>
                From positioning <strong className="text-ink font-medium">Recykal</strong> as Asia’s largest circular economy marketplace to thought leadership for{' '}
                <strong className="text-ink font-medium">Philips</strong> on AI-driven healthcare—I work at the intersection of insight and storytelling.
              </p>

              <p>
                My edge? Aligning what journalists want, what audiences need, and what brands must say.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-8">
              {sectors.map((s) => (
                <span
                  key={s}
                  className="px-3.5 py-1.5 border border-black/20 rounded-sm text-[12px] text-ink-soft"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="w-14 h-[1.5px] bg-accent mb-8" />

            <ul className="space-y-3">
              {expertise.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[14px] text-ink"
                >
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}