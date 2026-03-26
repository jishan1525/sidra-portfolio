import React from 'react';

const stats = [
  {
    number: '4+',
    title: 'Years of Experience',
    sub: 'PR, Communications & Strategic Storytelling',
  },
  {
    number: '6+',
    title: 'Major Clients Managed',
    sub: 'Across Tech, Healthcare & Sustainability',
  },
  {
    number: '3',
    title: 'Key Sectors',
    sub: 'Tech & AI · Healthcare · Circular Economy',
  },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-24 pb-16 px-10 relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 40%, rgba(200,90,46,0.07) 0%, transparent 70%)' }}
      />

      <div className="grid grid-cols-2 gap-16 items-center max-w-[1100px] mx-auto w-full">
        {/* Left */}
        <div>
          <div className="flex items-center gap-3 mb-5 animate-fade-up animation-delay-100 animation-fill-both">
            <span className="block w-8 h-px bg-accent" />
            <span className="text-[11px] font-medium tracking-[2.5px] uppercase text-accent">
              PR Strategist · Hyderabad, India
            </span>
          </div>

          <h1
            className="font-display text-[clamp(40px,6vw,72px)] leading-[1.05] font-bold text-ink tracking-tight mb-6 animate-fade-up animation-delay-200 animation-fill-both"
          >
            Shaping <em className="italic text-accent">narratives</em>{' '}
            that move industries.
          </h1>

          <p className="text-[15px] text-ink-soft leading-[1.8] mb-9 max-w-[420px] animate-fade-up animation-delay-300 animation-fill-both">
            Communications professional with 4 years of experience crafting strategic stories across Tech & AI, Healthcare, and Sustainability — for brands that want to lead conversations, not just join them.
          </p>

          <div className="flex gap-4 flex-wrap animate-fade-up animation-delay-400 animation-fill-both">
            <a
              href="#work"
              className="bg-ink text-cream px-7 py-3 rounded-sm text-[13px] font-medium tracking-[0.4px] hover:bg-accent transition-colors duration-200 hover:-translate-y-px active:translate-y-0"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="border border-black/20 text-ink px-7 py-3 rounded-sm text-[13px] font-normal hover:border-accent hover:text-accent transition-colors duration-200"
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* Right — stat cards */}
        <div className="flex flex-col gap-4">
          {stats.map((s, i) => (
            <div
              key={s.title}
              className="bg-cream-white border border-black/10 rounded-lg px-6 py-5 flex items-center gap-5 hover:border-accent-mid hover:translate-x-1 transition-all duration-200 animate-fade-up animation-fill-both"
              style={{ animationDelay: `${0.3 + i * 0.15}s` }}
            >
              <span className="font-display text-[36px] font-bold text-accent leading-none min-w-[60px]">
                {s.number}
              </span>
              <div>
                <p className="text-[15px] font-medium text-ink mb-0.5">{s.title}</p>
                <p className="text-[13px] text-ink-soft leading-snug">{s.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
