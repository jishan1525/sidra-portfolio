import React, { useState } from 'react';

const clients = [
  {
    name: 'Recykal',
    sector: 'Sustainability',
    desc: "Built end-to-end PR and communications strategy.",
    highlights: ['IPO roadmap', 'Circular economy positioning', 'Pilot campaigns'],
  },
  {
    name: 'Philips',
    sector: 'Healthcare',
    desc: "Drove thought leadership in AI healthcare.",
    highlights: ['AI MRI articles', 'Competitive mapping'],
  },
  {
    name: 'Turnitin',
    sector: 'EdTech',
    desc: 'AI-powered academic integrity positioning.',
    highlights: ['THE publication', 'AI learning messaging'],
  },
  {
    name: 'IndiQube',
    sector: 'Real Estate',
    desc: 'Flex workspace PR strategy.',
    highlights: ['IPO comms', 'Media relations'],
  },
];

export default function ClientWork() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false); // for mobile

  const next = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % clients.length);
  };

  const prev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + clients.length) % clients.length);
  };

  return (
    <section className="py-16 sm:py-20 px-5 sm:px-10 bg-cream">
      <div className="max-w-[900px] mx-auto text-center">

        <h2 className="font-display text-[clamp(24px,5vw,44px)] font-bold mb-10 sm:mb-12">
          Client Work
        </h2>

        <div className="relative flex items-center justify-center">

          {/* LEFT BUTTON */}
          <button
            onClick={prev}
            className="absolute left-0 sm:left-[-50px] text-xl sm:text-2xl text-accent hover:scale-110 transition"
          >
            ←
          </button>

          {/* CARD */}
          <div
            className="group perspective w-full max-w-[340px] sm:max-w-[400px] h-[240px] sm:h-[260px] cursor-pointer"
            onClick={() => setFlipped(!flipped)} // mobile tap
          >
            <div
              className={`flip-card ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >

              {/* FRONT */}
              <div className="flip-face bg-cream-white border border-black/10 rounded-xl flex items-center justify-center px-4 text-center">
                <div>
                  <h3 className="font-display text-[18px] sm:text-[22px] font-bold text-ink">
                    {clients[index].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-accent mt-2">
                    {clients[index].sector}
                  </p>
                </div>
              </div>

              {/* BACK */}
              <div className="flip-face flip-back bg-cream-white border border-black/10 rounded-xl p-4 sm:p-6 overflow-y-auto">

                <h3 className="font-display text-[16px] sm:text-[18px] font-bold text-ink mb-2">
                  {clients[index].name}
                </h3>

                <p className="text-[12px] sm:text-[13px] text-ink-soft mb-3">
                  {clients[index].desc}
                </p>

                <ul className="space-y-1">
                  {clients[index].highlights.map((h) => (
                    <li key={h} className="text-[11px] sm:text-[12px] flex gap-2">
                      <span className="text-accent">→</span>
                      {h}
                    </li>
                  ))}
                </ul>

              </div>

            </div>
          </div>

          {/* RIGHT BUTTON */}
          <button
            onClick={next}
            className="absolute right-0 sm:right-[-50px] text-xl sm:text-2xl text-accent hover:scale-110 transition"
          >
            →
          </button>

        </div>

      </div>
    </section>
  );
}