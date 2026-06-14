"use client";

import { useChannel } from "@/components/ChannelContext";
import { CHANNELS } from "@/data/channels";

export function Pain() {
  const { channel } = useChannel();
  const data = CHANNELS[channel];
  const list = data.pain.items;

  return (
    <section className="mx-auto mt-8 w-full max-w-6xl px-6">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">
          {data.pain.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-400 md:text-base">
          {data.pain.subtitle}
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {list.map((entry, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition hover:border-brand-400/20"
          >
            <div className="mb-3 flex items-start gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-rose-500/10 text-sm font-bold text-rose-400">
                !
              </div>
              <h3 className="text-base font-semibold leading-snug text-white">
                {entry.pain}
              </h3>
            </div>

            <div className="mb-4 h-px w-full bg-white/5" />

            <p className="text-sm leading-relaxed text-gray-300">
              <span className="text-brand-300">LifeOS：</span>
              {entry.solution}
            </p>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-400">
              {entry.metric}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
