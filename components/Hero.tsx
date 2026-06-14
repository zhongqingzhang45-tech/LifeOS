"use client";

import { useEffect, useState } from "react";

const TITLES = [
  "一套融合 120+ AI 专家的完整公司能力。",
  "让每一个想法都有产品、研发、营销、运营团队一起推进。",
  "从 0 到 1 的每一步，都有 AI 专家同行。",
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const iv = setInterval(() => setIdx((i) => (i + 1) % TITLES.length), 4500);
    return () => clearInterval(iv);
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openAgentChat = (agentId: string) => {
    const customEvent = new CustomEvent("lifeos-open-agent", { detail: { agentId } });
    window.dispatchEvent(customEvent);
  };

  return (
    <section className="relative mx-auto flex w-full max-w-6xl flex-col items-center pt-24 pb-8 px-6 text-center md:pt-32">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/5 px-4 py-1.5 text-xs text-brand-300">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-400" />
        </span>
        LifeOS · AI Business Operating System
      </div>

      <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
        <span className="block">LifeOS</span>
        <span className="mt-3 block bg-gradient-to-br from-white via-brand-200 to-brand-400 bg-clip-text text-3xl font-medium text-transparent md:text-4xl lg:text-5xl">
          你的 AI 公司
        </span>
      </h1>

      <div className="mb-8 flex min-h-[64px] items-center justify-center">
        <p
          className="animate-fade-in max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg"
          key={idx}
          suppressHydrationWarning
        >
          {hydrated ? TITLES[idx] : TITLES[0]}
        </p>
      </div>

      <p className="mb-10 max-w-2xl text-sm text-gray-400 md:text-base">
        融合 agency-agents 的业务能力 + open-design 的创意与品牌系统，为你自动组建
        产品、研发、营销、运营 四大部门 —— 只需要说出你的目标。
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => openAgentChat("product-manager")}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:shadow-brand-500/50 md:text-base"
        >
          <span>立即启动 AI 公司</span>
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToId("lifeos-agent-team")}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10 md:text-base"
        >
          查看专家团队
        </button>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400 md:text-sm">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
          <span className="text-emerald-400">●</span> 12+ 业务专家
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
          <span className="text-sky-400">●</span> 153 品牌设计体系
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
          <span className="text-amber-400">●</span> 157 创意技能
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
          <span className="text-rose-400">●</span> 全链路自动化
        </div>
      </div>
    </section>
  );
}
