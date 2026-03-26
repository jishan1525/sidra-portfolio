import React from 'react';

const clients = [
  {
    name: 'Recykal',
    sector: 'Sustainability',
    desc: "Built end-to-end PR and communications strategy for India's leading circular economy platform — from brand narrative to IPO readiness.",
    highlights: [
      'Positioned brand as "Asia\'s largest circular economy marketplace" and "operating system for India\'s waste economy"',
      'Developed full IPO PR roadmap targeting 2027, including IR planning, media strategy, and awards pipeline',
      'Led dDRS/DRS pilot campaigns across Kedarnath, Himachal & Tirupati with quantified recovery metrics',
      'Secured coverage in Analytics India Magazine highlighting waste-to-data innovation',
    ],
  },
  {
    name: 'Philips',
    sector: 'Healthcare',
    desc: "Drove thought leadership and executive profiling for Philips India's healthcare innovation portfolio, focusing on AI and maternal health technology.",
    highlights: [
      'Authored articles on AI-driven MRI interpretation and maternal health tech — placed in Deccan Herald',
      'Built competitive intelligence mapping against Siemens, Medtronic & GE Healthcare',
      'Positioned Philips Bengaluru campus as a global AI healthcare leader',
    ],
  },
  {
    name: 'Turnitin',
    sector: 'EdTech & AI',
    desc: 'Led communications positioning Turnitin as a thought leader in AI-powered academic integrity, targeting higher education institutions across India.',
    highlights: [
      'Authored thought leadership piece on AI transforming learning — placed in Times Higher Education',
      'Developed messaging around at-home support and personalised AI learning experiences',
    ],
  },
  {
    name: 'IndiQube',
    sector: 'Real Estate · Tech',
    desc: "Built PR strategy for India's fast-growing flex office space brand, supporting their IPO media narrative and executive visibility.",
    highlights: [
      'Developed IPO communication strategy including Moneycontrol media interactions',
      'Led thought leadership positioning around tech adoption in flexible workspace sector',
      'Managed media relations for launch announcements and growth milestones',
    ],
  },
  {
    name: 'MiQ',
    sector: 'Ad Tech',
    desc: 'Supported communications and media positioning for MiQ, a global programmatic media partner, in the India market.',
    highlights: [
      'Managed proactive and reactive media relations across tech and business press',
      'Developed messaging frameworks for India market expansion narratives',
    ],
  },
  {
    name: 'Aerospike',
    sector: 'Tech · Data',
    desc: "Drove tech PR and thought leadership for Aerospike, a real-time data platform, targeting India's developer and enterprise audience.",
    highlights: [
      'Built executive visibility and media presence in core tech publications',
      'Developed positioning around real-time data infrastructure for enterprise scale',
    ],
  },
];

export default function ClientWork() {
  return (
    <section id="work" className="py-20 px-10">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <span className="block w-8 h-px bg-accent" />
          <span className="text-[11px] font-medium tracking-[2.5px] uppercase text-accent">Client Work</span>
        </div>
        <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-tight mb-12">
          Campaigns &amp; Case Studies
        </h2>

        <div className="grid grid-cols-2 gap-6">
          {clients.map((c) => (
            <div
              key={c.name}
              className="bg-cream-white border border-black/10 rounded-lg p-7 hover:border-accent-mid hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(200,90,46,0.07)] transition-all duration-200 cursor-default"
            >
              <div className="flex justify-between items-start mb-3.5">
                <h3 className="font-display text-[20px] font-bold text-ink">{c.name}</h3>
                <span className="text-[11px] tracking-[1.5px] uppercase text-accent font-medium bg-accent-light px-2.5 py-1 rounded-sm">
                  {c.sector}
                </span>
              </div>
              <p className="text-[14px] text-ink-soft leading-[1.7] mb-4">{c.desc}</p>
              <ul className="space-y-1.5">
                {c.highlights.map((h) => (
                  <li key={h} className="flex gap-2 items-start text-[13px] text-ink">
                    <span className="text-accent text-[12px] mt-0.5 flex-shrink-0">→</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
