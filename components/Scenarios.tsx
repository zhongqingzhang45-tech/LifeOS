"use client";

import { useChannel } from "@/components/ChannelContext";
import { CHANNELS } from "@/data/channels";

export function Scenarios() {
  const { channel } = useChannel();
  const data = CHANNELS[channel];

  return (
    <section className="mx-auto mt-24 w-full max-w-6xl px-6">
      <div className="mb-12 text-center">
        <div className="mb-2 text-xs uppercase tracking-[0.25em] text-brand-400">
          Scenarios
        </div>
        <h2 className="text-2xl font-semibold text-white md:text-4xl">{data.scenarios.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-400 md:text-base">
          {data.scenarios.subtitle}
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {data.scenarios.items.map((s, idx) => (
          <div
            key={s.id}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition hover:border-brand-400/30"
            style={{ animation: `slideUp 0.6s ease-out ${idx * 50}ms both` }}
          >
            <div className="flex items-start justify-between">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-lg"
                style={{
                  background: `${s.color}15`,
                  color: s.color,
                }}
              >
                {s.icon}
              </div>
              <span
                className="font-mono text-xs opacity-50"
                style={{ color: s.color }}
              >
                0{idx + 1}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-1 text-xs text-gray-400">{s.subtitle}</p>

            <ul className="mt-4 space-y-1.5 text-sm text-gray-300">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full"
                    style={{ background: s.color }}
                  />
                  <span className="leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>

            <div
              className="mt-5 rounded-xl border p-3 text-xs"
              style={{
                borderColor: `${s.color}30`,
                background: `${s.color}08`,
                color: s.color,
              }}
            >
              ✦ {s.result}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
