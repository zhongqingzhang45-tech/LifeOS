"use client";

import { useChannel } from "@/components/ChannelContext";
import { CHANNELS } from "@/data/channels";

export function Pricing() {
  const { channel } = useChannel();
  const data = CHANNELS[channel];

  return (
    <section className="mx-auto mt-24 w-full max-w-6xl px-6">
      <div className="mb-12 text-center">
        <div className="mb-2 text-xs uppercase tracking-[0.25em] text-brand-400">
          Pricing
        </div>
        <h2 className="text-2xl font-semibold text-white md:text-4xl">{data.pricing.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-400 md:text-base">
          {data.pricing.subtitle}
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {data.pricing.tiers.map((tier, idx) => (
          <div
            key={tier.id}
            className={`relative flex flex-col overflow-hidden rounded-3xl border p-6 transition ${
              tier.highlight
                ? "border-brand-400/50 bg-gradient-to-b from-brand-400/10 via-white/[0.03] to-transparent"
                : "border-white/5 bg-white/[0.02] hover:border-white/15"
            }`}
            style={{
              animation: `slideUp 0.6s ease-out ${idx * 60}ms both`,
            }}
          >
            {tier.highlight && (
              <div className="absolute right-5 top-5 rounded-full bg-brand-400 px-2.5 py-1 text-[10px] font-bold text-ink-950">
                推荐
              </div>
            )}

            <div className="text-sm font-medium text-gray-300">{tier.name}</div>
            <div className="mt-4 flex items-baseline gap-1">
              <span
                className="text-3xl font-bold"
                style={{ color: tier.accent }}
              >
                {tier.price}
              </span>
              <span className="text-xs text-gray-500">{tier.unit}</span>
            </div>

            <div className="mt-1 text-[11px] text-gray-500">{tier.included}</div>

            <ul className="mt-5 space-y-2.5 text-sm text-gray-300">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span
                    className="mt-1 flex h-3 w-3 shrink-0 items-center justify-center rounded-full"
                    style={{ background: `${tier.accent}30`, color: tier.accent }}
                  >
                    <span className="text-[8px]">✓</span>
                  </span>
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            <button
              className={`mt-6 w-full rounded-xl py-2.5 text-sm font-medium transition ${
                tier.highlight
                  ? "bg-gradient-to-r from-brand-400 to-brand-500 text-ink-950 hover:brightness-110"
                  : "border border-white/10 text-white hover:border-brand-400/40 hover:text-brand-300"
              }`}
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
