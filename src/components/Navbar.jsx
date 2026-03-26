import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-[60px] transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md border-b border-black/10'
          : 'bg-transparent'
      }`}
    >
      <span className="font-display text-[18px] font-bold tracking-tight text-ink">
        Sidra S. Khan
      </span>
      <div className="flex gap-8">
        {['About', 'Work', 'Writing', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[13px] font-normal tracking-widest uppercase text-ink-soft hover:text-accent transition-colors duration-200"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}
