'use client';

import { useState } from 'react';
import Link from 'next/link';

interface NavigationProps {
  onAdminClick?: () => void;
}

export default function Navigation({ onAdminClick }: NavigationProps) {
  const [showAdmin] = useState(() =>
    typeof window !== 'undefined' ? window.location.search.includes('admin') : false
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { label: 'News', href: '/news' },
    { label: 'Music', href: '/discography' },
    { label: 'Tour', action: () => scrollTo('tour') },
    { label: 'Members', action: () => scrollTo('members') },
    { label: 'About', action: () => scrollTo('about') },
  ];

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between border-b border-white/10 bg-[#0a0a0a]/85 px-8 py-4 backdrop-blur-xl">
      <Link
        href="/"
        className="flex items-center gap-2.5 font-[family-name:var(--font-anton)] text-xl tracking-wider"
      >
        <div className="h-3.5 w-3.5 rotate-45 bg-[#e63027]" />
        <span>Phoenix</span>
      </Link>

      <ul className="hidden items-center gap-7 text-[13px] font-medium tracking-[0.12em] uppercase md:flex">
        {links.map((link) => (
          <li key={link.label}>
            {'href' in link && link.href ? (
              <Link
                href={link.href}
                className="text-[#f4f0e8]/70 transition-opacity hover:text-[#f4f0e8]"
              >
                {link.label}
              </Link>
            ) : (
              <button
                onClick={link.action}
                className="text-[#f4f0e8]/70 transition-opacity hover:text-[#f4f0e8]"
              >
                {link.label}
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2.5">
        {showAdmin && onAdminClick && (
          <button
            onClick={onAdminClick}
            className="hidden border border-white/20 px-4 py-2.5 font-[family-name:var(--font-dm-mono)] text-xs tracking-wider text-[#f4f0e8] uppercase transition-colors hover:border-[#e63027] hover:text-[#e63027] sm:inline-block"
          >
            Admin
          </button>
        )}
        <button
          onClick={() => scrollTo('tour')}
          className="bg-[#e63027] px-5 py-2.5 font-[family-name:var(--font-dm-mono)] text-xs tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#0a0a0a]"
        >
          Get Tickets
        </button>
      </div>
    </nav>
  );
}
