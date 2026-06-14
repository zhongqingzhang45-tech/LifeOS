"use client";

import { useChannel } from "@/components/ChannelContext";
import { CHANNELS } from "@/data/channels";

export function Workflow() {
  const { channel } = useChannel();
  const data = CHANNELS[channel];

  return (
    <section className="mx-auto mt-24 w-full max-w-6xl px-6">
      <div className="mb-12 text-center">
        <div className="mb-2 text-xs uppercase tracking-[0.25em] text-brand-400">
          Workflow
        </div>
        <h2 className="text-2xl font-semibold text-white md:text-4xl">{data.workflow.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-400 md:text-base">
          {data.workflow.subtitle}
        </p>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent md:block" />

        <div className="grid gap-3 md:grid-cols-5">
          {data.workflow.steps.map((step, idx) => (
            <div
              key={step.step}
              className="relative rounded-2xl border border-white/5 bg-white/[0.02] p-5"
              style={{
                animation: `slideUp 0.6s ease-out ${idx * 60}ms both`,
              }}
            >
              <div className="relative mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-400/30 bg-brand-400/10 text-base font-bold text-brand-300">
                {idx + 1}
              </div>
              <h3 className="mb-2 text-center text-sm font-semibold text-white">{step.title}</h3>
              <p className="mb-3 text-center text-xs leading-relaxed text-gray-400">
                {step.description}
              </p>
              <div className="rounded-lg border border-brand-400/20 bg-brand-400/5 p-2.5 text-[11px] text-brand-200">
                交付：{step.deliverable}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
