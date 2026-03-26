import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-black/10 py-8 px-10 text-center text-[13px] text-ink-muted">
      © {new Date().getFullYear()} Sidra S. Khan · PR Strategist | Storyteller | Communications Leader
    </footer>
  );
}
