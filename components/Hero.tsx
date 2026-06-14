"use client";

import { useChannel } from "@/components/ChannelContext";
import { CHANNELS, BRAND_PROMPISE } from "@/data/channels";
import { BrandLogo } from "@/components/BrandLogo";

export function Hero() {
  const { channel } = useChannel();
  const data = CHANNELS[channel];

  return (
    <section className="relative mx-auto flex w-full max-w-6xl flex-col items-center pt-12 pb-10 px-6 text-center">
      {/* 品牌 Logo */}
      <div className="mb-8">
        <BrandLogo size={44} />
      </div>

      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/5 px-4 py-1.5 text-xs text-brand-300">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-400" />
        </span>
        {data.hero.eyebrow}
      </div>

      <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
        {data.hero.title}
        <span className="block mt-2 bg-gradient-to-br from-sky-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
          {data.hero.titleAccent}
        </span>
      </h1>

      <p className="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
        {data.hero.subtitle}
      </p>

      <div className="mb-8 rounded-2xl border border-sky-400/20 bg-sky-500/5 px-5 py-3 text-sm text-sky-200">
        ✦ {data.hero.promise}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-sky-400 via-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all hover:shadow-violet-500/50 md:text-base">
          <span>{data.hero.ctaPrimary}</span>
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
        <button className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10 md:text-base">
          {data.hero.ctaSecondary}
        </button>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {data.hero.stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
          >
            <div
              className="text-2xl font-bold md:text-3xl"
              style={{ color: s.accent }}
            >
              {s.value}
            </div>
            <div className="text-[11px] text-gray-400 md:text-xs">{s.label}</div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs text-gray-500">{BRAND_PROMPISE}</p>
    </section>
  );
}
