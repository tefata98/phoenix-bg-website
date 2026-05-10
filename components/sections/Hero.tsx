'use client';

import { usePhoenixStore } from '@/lib/store';

export default function Hero() {
  const hero = usePhoenixStore((s) => s.hero);
  const about = usePhoenixStore((s) => s.about);
  const intensity = usePhoenixStore((s) => s.theme.intensity);

  const title = hero.title;
  const i = hero.accentLetter;

  const filter =
    intensity === 'moody'
      ? 'grayscale(1) contrast(1.2) brightness(0.5)'
      : 'grayscale(1) contrast(1.05) brightness(0.7)';

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative flex h-screen min-h-[720px] items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-[center_30%]"
        style={{
          backgroundImage: "url('/images/band-photo.jpg')",
          filter,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-12 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/30 via-[#0a0a0a]/40 to-[#0a0a0a]/95" />

      <div className="absolute top-24 left-8 hidden rotate-180 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] [writing-mode:vertical-rl] md:block">
        EST · {about.established} · {about.city.toUpperCase()}
      </div>

      <div className="relative z-10 mx-8 mb-20 max-w-[1100px]">
        <div className="mb-5 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.3em] text-[#e63027] uppercase">
          {hero.eyebrow}
        </div>
        <h1
          className="font-[family-name:var(--font-anton)] leading-[0.85] tracking-tight uppercase"
          style={{ fontSize: 'clamp(80px, 18vw, 280px)' }}
        >
          {title.slice(0, i)}
          <span className="text-[#e63027]">{title[i]}</span>
          {title.slice(i + 1)}
        </h1>
        <p
          className="mt-8 max-w-[580px] font-[family-name:var(--font-inter)] text-lg leading-relaxed font-light text-[#c0c0c0]"
          style={{ fontSize: 'clamp(16px, 1.5vw, 22px)' }}
        >
          {hero.sub}
        </p>
        <div className="mt-9 flex gap-4">
          <button
            onClick={() => scrollTo('music')}
            className="bg-[#e63027] px-7 py-4 font-[family-name:var(--font-dm-mono)] text-sm tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#0a0a0a]"
          >
            ▶ Listen now
          </button>
          <button
            onClick={() => scrollTo('tour')}
            className="border border-white/30 bg-transparent px-7 py-4 font-[family-name:var(--font-dm-mono)] text-sm tracking-wider text-[#f4f0e8] uppercase transition-colors hover:border-[#f4f0e8]"
          >
            Tour dates
          </button>
        </div>
      </div>

      <div className="absolute right-8 bottom-20 hidden items-center gap-2.5 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-white/50 uppercase md:flex">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e63027]" />
        scroll
      </div>

      <div className="absolute -right-24 bottom-0 -left-24 h-[60px] origin-bottom-left -skew-y-2 bg-[#e63027]">
        <div className="flex h-full items-center overflow-hidden px-8 font-[family-name:var(--font-anton)] text-2xl tracking-[0.3em] whitespace-nowrap text-[#0a0a0a]">
          PHOENIX BG · 2026 · TOUR · OGAN · NEW ALBUM · TICKETS LIVE · PHOENIX BG · 2026 · TOUR ·
          OGAN · NEW ALBUM · TICKETS LIVE ·
        </div>
      </div>
    </section>
  );
}
