import React from 'react';

const articles = [
  {
    pub: 'Deccan Herald',
    title: 'The Age of Intelligent Healthcare: Philips Bengaluru Campus Takes AI Lead',
    topic: 'Healthcare · Artificial Intelligence',
    url: 'https://www.deccanherald.com/business/the-age-of-intelligent-healthcare-philips-b-luru-campus-takes-ai-lead-3830947',
  },
  {
    pub: 'Times Higher Education',
    title: 'AI Can Transform Learning Experiences and Provide At-Home Support',
    topic: 'EdTech · AI in Education',
    url: 'https://www.timeshighereducation.com/campus/ai-can-transform-learning-experiences-and-provide-athome-support',
  },
  {
    pub: 'Analytics India Magazine',
    title: "The Startup Turning India's Trash into Data Gold",
    topic: 'Sustainability · Circular Economy',
    url: 'https://analyticsindiamag.com/ai-startups/the-startup-turning-indias-trash-into-data-gold',
  },
  {
    pub: 'Autocar Professional',
    title: 'Aston Martin DB12 Launched in India at ₹4.59 Crore',
    topic: 'Automotive · Luxury',
    url: 'https://www.autocarpro.in/news/aston-martin-db12-launched-in-india-at-rs-459-crore-117041',
  },
];

export default function Writing() {
  return (
    <section
      id="writing"
      className="bg-cream-white border-y border-black/10 py-20 px-10"
    >
      <div className="max-w-[1100px] mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <span className="block w-8 h-px bg-accent" />
          <span className="text-[11px] font-medium tracking-[2.5px] uppercase text-accent">Published Work</span>
        </div>
        <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-tight mb-10">
          Thought Leadership &amp; Articles
        </h2>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {articles.map((a) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[120px_1fr_auto] gap-8 items-center py-6 no-underline hover:bg-accent-light/30 px-2 -mx-2 rounded transition-colors duration-150"
            >
              <span className="text-[11px] font-medium tracking-[1.5px] uppercase text-ink-muted">
                {a.pub}
              </span>
              <div>
                <p className="font-display text-[17px] font-normal text-ink leading-[1.4] group-hover:text-accent transition-colors duration-200">
                  {a.title}
                </p>
                <p className="text-[11px] text-ink-muted uppercase tracking-[1px] mt-1">{a.topic}</p>
              </div>
              <span className="text-[18px] text-ink-muted group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
