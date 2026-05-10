'use client';

import { usePhoenixStore } from '@/lib/store';

export default function Tour() {
  const shows = usePhoenixStore((s) => s.shows);

  return (
    <section id="tour" className="bg-[#f4f0e8] px-8 py-24 text-[#0a0a0a]">
      <div className="mb-16 flex items-end gap-10 border-b border-black/15 pb-6">
        <div className="font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] uppercase">
          III / On the Road
        </div>
        <h2
          className="flex-1 font-[family-name:var(--font-anton)] leading-[0.9] tracking-tight uppercase"
          style={{ fontSize: 'clamp(60px, 10vw, 140px)' }}
        >
          Tour 2026
        </h2>
        <div className="font-[family-name:var(--font-dm-mono)] text-xs text-black/50">
          {shows.length} dates
        </div>
      </div>

      <div className="flex flex-col">
        {shows.map((show, i) => (
          <div
            key={show.id}
            className="group grid items-center gap-8 border-b border-black/15 py-7 transition-all hover:pl-4 md:grid-cols-[60px_100px_1fr_180px_140px]"
          >
            <div className="font-[family-name:var(--font-dm-mono)] text-xs text-black/40">
              № {String(i + 1).padStart(2, '0')}
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-anton)] text-3xl leading-none tracking-tight">
                {show.date}
              </span>
              <span className="mt-1 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.15em] text-[#e63027]">
                {show.weekday}
              </span>
            </div>
            <div>
              <span className="font-[family-name:var(--font-anton)] text-3xl leading-none tracking-tight uppercase">
                {show.city}
              </span>
              <span className="mt-1 block font-[family-name:var(--font-inter)] text-sm tracking-wider text-black/50">
                {show.venue}
              </span>
            </div>
            <div
              className={`font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.12em] uppercase ${
                show.status === 'available'
                  ? 'text-green-700'
                  : show.status === 'few'
                    ? 'text-yellow-600'
                    : 'text-black/40 line-through'
              }`}
            >
              ●{' '}
              {show.status === 'available'
                ? 'Tickets'
                : show.status === 'few'
                  ? 'Few left'
                  : 'Sold out'}
            </div>
            {show.ticketUrl && show.status !== 'sold' ? (
              <a
                href={show.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0a0a0a] px-5 py-3 text-center font-[family-name:var(--font-dm-mono)] text-xs tracking-wider text-[#f4f0e8] uppercase transition-colors hover:bg-[#e63027]"
              >
                Buy →
              </a>
            ) : (
              <button
                disabled
                className="cursor-not-allowed border border-black/20 bg-transparent px-5 py-3 text-center font-[family-name:var(--font-dm-mono)] text-xs tracking-wider text-black/40 uppercase"
              >
                —
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
