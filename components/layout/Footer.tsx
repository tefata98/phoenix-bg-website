'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePhoenixStore } from '@/lib/store';

export default function Footer() {
  const footer = usePhoenixStore((s) => s.footer);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const links = [
    { label: 'News', href: '/news' },
    { label: 'Discography', href: '/discography' },
    { label: 'Tour Dates', href: '/#tour' },
    { label: 'Members', href: '/#members' },
    { label: 'About the Band', href: '/#about' },
    { label: 'Booking', href: '/contact' },
  ];

  return (
    <footer id="contact" className="bg-[#f4f0e8] px-8 pt-24 pb-8 text-[#0a0a0a]">
      <div className="grid gap-16 border-b border-black/15 pb-16 md:grid-cols-3">
        <div>
          <h5 className="mb-6 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] uppercase">
            {'// Phoenix'}
          </h5>
          <p className="font-[family-name:var(--font-anton)] text-6xl leading-[0.9] tracking-tight uppercase md:text-8xl lg:text-[96px]">
            {footer.tagline.split('\n').map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <div>
          <h5 className="mb-6 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] uppercase">
            {'// Navigate'}
          </h5>
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="font-[family-name:var(--font-inter)] text-base transition-colors hover:text-[#e63027]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="mb-6 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] uppercase">
            {'// Mailing list'}
          </h5>
          <p className="mb-4 font-[family-name:var(--font-inter)] text-[15px] leading-relaxed text-[#0a0a0a]">
            {footer.mailingCopy}
          </p>
          <form onSubmit={handleSubmit} className="flex">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 border border-[#0a0a0a] bg-transparent px-4 py-3.5 font-[family-name:var(--font-inter)] text-sm text-[#0a0a0a] placeholder:text-black/40 focus:border-[#e63027] focus:outline-none"
            />
            <button
              type="submit"
              className="border border-[#0a0a0a] bg-[#0a0a0a] px-5 py-3.5 font-[family-name:var(--font-dm-mono)] text-xs tracking-wider text-[#f4f0e8] uppercase transition-colors hover:border-[#e63027] hover:bg-[#e63027]"
            >
              {sent ? '✓ in' : 'Sign up'}
            </button>
          </form>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 pt-8 font-[family-name:var(--font-dm-mono)] text-xs tracking-wider text-black/60 uppercase sm:flex-row">
        <div>© 2026 Phoenix BG · all rights reserved</div>
        <div className="flex gap-6">
          {footer.socials.map((soc) => (
            <a key={soc} href="#" className="text-[#0a0a0a] transition-colors hover:text-[#e63027]">
              {soc}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
