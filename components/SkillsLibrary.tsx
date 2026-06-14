"use client";

import { useMemo, useState } from "react";
import { SKILL_LIBRARY } from "@/data/agents";

export function SkillsLibrary() {
  const categories = useMemo(() => {
    const s = new Set<string>();
    SKILL_LIBRARY.forEach((k) => s.add(k.category));
    return ["全部", ...Array.from(s)];
  }, []);

  const [active, setActive] = useState<string>("全部");

  const filtered = useMemo(
    () => (active === "全部" ? SKILL_LIBRARY : SKILL_LIBRARY.filter((k) => k.category === active)),
    [active]
  );

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
          Creative Skills
        </p>
        <h2 className="mb-3 text-3xl font-bold text-white md:text-4xl">
          157+ 项创意技能
        </h2>
        <p className="mx-auto max-w-2xl text-sm text-gray-400 md:text-base">
          广告创意、品牌规范、海报设计、社媒卡片、视频模板、长文排版……
          所有对外物料统一视觉语言。
        </p>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-1.5 text-xs transition ${
              active === c
                ? "border-brand-400/50 bg-brand-400/10 text-brand-300"
                : "border-white/10 text-gray-400 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((s) => (
          <div
            key={`${s.id}-${s.name}`}
            className="group flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition hover:border-white/15 hover:bg-white/[0.04]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 text-lg">
              {s.icon}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white">{s.name}</div>
              <div className="truncate text-[11px] text-gray-500">{s.tagline}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
