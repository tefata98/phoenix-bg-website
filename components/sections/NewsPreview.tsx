'use client';

import { usePhoenixStore } from '@/lib/store';
import { NewsArticle } from '@/types';

interface NewsPreviewProps {
  onOpenArticle: (id: number) => void;
}

export default function NewsPreview({ onOpenArticle }: NewsPreviewProps) {
  const news = usePhoenixStore((s) => s.news);
  const cover = news.find((n) => n.cover) || news[0];
  const rest = news.filter((n) => n.id !== cover?.id);

  if (!cover) return null;

  return (
    <section id="news" className="px-8 pt-24 pb-16">
      <div className="mb-16 flex items-end gap-10 border-b border-white/15 pb-6">
        <div className="font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] uppercase">
          I / Dispatches
        </div>
        <h2
          className="flex-1 font-[family-name:var(--font-anton)] leading-[0.9] tracking-tight uppercase"
          style={{ fontSize: 'clamp(60px, 10vw, 140px)' }}
        >
          News
        </h2>
        <div className="font-[family-name:var(--font-dm-mono)] text-xs text-white/50">
          {news.length} posts
        </div>
      </div>

      <div
        className="grid cursor-pointer border border-white/10 bg-[#111] md:grid-cols-[1fr_1.5fr]"
        onClick={() => onOpenArticle(cover.id)}
      >
        <div
          className="min-h-[280px] bg-cover bg-center contrast-110 grayscale"
          style={{ backgroundImage: "url('/images/band-photo.jpg')" }}
        />
        <div className="flex flex-col justify-center p-12">
          <div className="mb-3.5 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.25em] text-[#e63027] uppercase">
            {'// '}
            {cover.date}
            {cover.pinned && ' · 📌 PINNED'}
          </div>
          <h3 className="mb-4 font-[family-name:var(--font-anton)] text-4xl leading-[0.95] tracking-tight uppercase md:text-6xl">
            {cover.title}
          </h3>
          <p className="max-w-[560px] font-[family-name:var(--font-inter)] text-lg leading-relaxed font-light text-white/70">
            {cover.excerpt}
          </p>
          <span className="mt-5 inline-block font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.2em] text-[#e63027] uppercase">
            Прочети повече →
          </span>
        </div>
      </div>

      {rest.length > 0 && (
        <div className="mt-5 flex flex-col">
          {rest.map((n) => (
            <NewsRow key={n.id} article={n} onClick={() => onOpenArticle(n.id)} />
          ))}
        </div>
      )}
    </section>
  );
}

function NewsRow({ article, onClick }: { article: NewsArticle; onClick: () => void }) {
  return (
    <article
      onClick={onClick}
      className="group grid cursor-pointer items-start gap-8 border-b border-white/15 py-7 transition-all hover:pl-4 md:grid-cols-[140px_1fr_80px]"
    >
      <div className="pt-1.5 font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.15em] text-[#e63027]">
        {article.date}
        {article.pinned && ' 📌'}
      </div>
      <div>
        <h4 className="mb-2.5 font-[family-name:var(--font-anton)] text-2xl leading-none uppercase transition-colors group-hover:text-[#e63027] md:text-4xl">
          {article.title}
        </h4>
        <p className="max-w-[680px] font-[family-name:var(--font-inter)] text-[15px] leading-relaxed font-light text-white/60">
          {article.excerpt}
        </p>
      </div>
      <div className="hidden pt-2.5 text-right font-[family-name:var(--font-dm-mono)] text-xs tracking-[0.15em] text-white/40 uppercase md:block">
        Read →
      </div>
    </article>
  );
}
