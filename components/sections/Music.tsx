'use client';

import { usePhoenixStore } from '@/lib/store';

export default function Music() {
  const albums = usePhoenixStore((s) => s.albums);

  return (
    <section id="music" className="px-8 py-24">
      <div className="mb-16 flex items-end gap-10 border-b border-white/15 pb-6">
        <div className="font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] uppercase">
          II / Discography
        </div>
        <h2
          className="flex-1 font-[family-name:var(--font-anton)] leading-[0.9] tracking-tight uppercase"
          style={{ fontSize: 'clamp(60px, 10vw, 140px)' }}
        >
          Music
        </h2>
        <div className="font-[family-name:var(--font-dm-mono)] text-xs text-white/50">
          {albums.length} albums · {albums.reduce((a, b) => a + b.tracks, 0)} songs
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {albums.map((a) => (
          <div key={a.id} className="group cursor-pointer">
            <div className="relative mb-4 aspect-square overflow-hidden bg-[#1a1a1a]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:grayscale-0"
                style={{
                  backgroundImage: "url('/images/band-photo.jpg')",
                  filter: a.accent
                    ? 'grayscale(1) contrast(1.4) brightness(0.4) sepia(0.3) hue-rotate(330deg) saturate(2)'
                    : 'grayscale(1) contrast(1.2) brightness(0.5)',
                }}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-8">
                <div className="text-center font-[family-name:var(--font-anton)] text-5xl leading-none tracking-tight uppercase md:text-7xl">
                  {a.accent ? <span className="text-[#e63027]">{a.en}</span> : a.en}
                </div>
                <div className="mt-3.5 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.3em] text-[#e63027]">
                  — {a.year} —
                </div>
              </div>
              <div className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#e63027] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="ml-0.5 text-sm text-white">▶</span>
              </div>
            </div>
            <div className="mb-2 flex items-baseline justify-between border-b border-white/15 pb-2">
              <h4 className="font-[family-name:var(--font-anton)] text-2xl tracking-tight uppercase">
                {a.title}
              </h4>
              <span className="font-[family-name:var(--font-dm-mono)] text-xs text-white/50">
                {a.tracks} tr · {a.runtime}
              </span>
            </div>
            <div className="font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.15em] text-white/40">
              {a.highlight}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
