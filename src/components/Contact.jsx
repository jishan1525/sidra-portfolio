import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-10 text-center">
      <div className="max-w-[600px] mx-auto">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="block w-8 h-px bg-accent" />
          <span className="text-[11px] font-medium tracking-[2.5px] uppercase text-accent">Get in Touch</span>
          <span className="block w-8 h-px bg-accent" />
        </div>

        <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-tight mb-4">
          Let's build something{' '}
          <em className="italic text-accent">worth talking about.</em>
        </h2>

        <p className="text-[16px] text-ink-soft leading-[1.8] mb-10">
          Open to senior PR, communications, and marketing roles. Also available for consulting, thought leadership strategy, and media advisory work.
        </p>

        <div className="flex justify-center gap-5 flex-wrap">
          <a
            href="mailto:sidraskhan14@gmail.com"
            className="flex items-center gap-2 px-6 py-3 border border-black/20 rounded-sm text-[14px] text-ink hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m2 7 10 7 10-7" />
            </svg>
            sidraskhan14@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/sidra-s-khan-12a589192/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-black/20 rounded-sm text-[14px] text-ink hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="4" />
              <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
            </svg>
            LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
}
