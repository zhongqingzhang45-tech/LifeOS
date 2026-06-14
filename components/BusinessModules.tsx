"use client";

import { useChannel } from "@/components/ChannelContext";
import { CHANNELS } from "@/data/channels";

export function BusinessModules() {
  const { channel } = useChannel();
  const data = CHANNELS[channel];

  return (
    <section className="mx-auto mt-24 w-full max-w-6xl px-6">
      <div className="mb-12 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
        <div>
          <div className="mb-2 text-xs uppercase tracking-[0.25em] text-brand-400">
            Modules
          </div>
          <h2 className="text-2xl font-semibold text-white md:text-4xl">
            {data.modules.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm text-gray-400 md:text-base">
            {data.modules.subtitle}
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-4">
        {data.modules.items.map((m, idx) => (
          <div
            key={m.name}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition hover:-translate-y-0.5 hover:border-brand-400/30"
            style={{ animation: `slideUp 0.6s ease-out ${idx * 50}ms both` }}
          >
            <div
              className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-lg text-white"
              style={{
                background: `linear-gradient(135deg, ${m.color}30, ${m.color}10)`,
                border: `1px solid ${m.color}30`,
              }}
            >
              {m.icon}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">{m.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-400">
                {m.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
