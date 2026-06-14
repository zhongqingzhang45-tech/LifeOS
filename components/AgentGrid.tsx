"use client";

import { useEffect, useMemo, useState } from "react";
import type { AgentExpert } from "@/data/agents";
import { AGENT_EXPERTS, DEPARTMENTS } from "@/data/agents";
import { AgentChatPanel } from "./AgentChatPanel";

const STATUS_LABEL: Record<string, string> = {
  online: "在线",
  busy: "忙碌",
  idle: "待命",
};

export function AgentGrid() {
  const [active, setActive] = useState<AgentExpert | null>(null);
  const [activeDept, setActiveDept] = useState<string>("all");

  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ agentId: string }>;
      const agentId = ce.detail?.agentId;
      if (!agentId) return;
      const match = AGENT_EXPERTS.find((a) => a.id === agentId);
      if (match) setActive(match);
    };
    if (typeof window !== "undefined") {
      window.addEventListener("lifeos-open-agent", handler);
      return () => window.removeEventListener("lifeos-open-agent", handler);
    }
  }, []);

  const filteredAgents = useMemo(() => {
    if (activeDept === "all") return AGENT_EXPERTS;
    return AGENT_EXPERTS.filter((a) => a.department === activeDept);
  }, [activeDept]);

  const deptLabel = useMemo(() => {
    const match = DEPARTMENTS.find((d) => d.id === activeDept);
    return match?.name ?? "全部专家";
  }, [activeDept]);

  return (
    <section id="lifeos-agent-team" className="mx-auto mt-12 w-full max-w-6xl px-6 pb-16">
      <div className="mb-10 text-center">
      <div className="mb-3 text-xs uppercase tracking-[0.25em] text-brand-400">
        AI Expert Team
      </div>
      <h2 className="text-3xl font-semibold text-white md:text-4xl">
        <span className="bg-gradient-to-br from-white via-brand-200 to-brand-400 bg-clip-text text-transparent">
        12+ 位 AI 专家
        </span>
        ，全天候在线
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-400 md:text-base">
        每一位专家都经过专门训练，可独立工作，也可跨部门协同。点击任意一位，立即开始对话。
      </p>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
      <button
        type="button"
        onClick={() => setActiveDept("all")}
        className={`rounded-full border px-4 py-1.5 text-xs transition ${
          activeDept === "all"
            ? "border-brand-400/50 bg-brand-400/10 text-brand-300"
            : "border-white/10 text-gray-400 hover:text-white"
        }`}
      >
        全部
      </button>
      {DEPARTMENTS.map((d) => (
        <button
          type="button"
          key={d.id}
          onClick={() => setActiveDept(d.id)}
          className={`rounded-full border px-4 py-1.5 text-xs transition ${
            activeDept === d.id
              ? "border-white/20 bg-white/10 text-white"
              : "border-white/10 text-gray-400 hover:text-white"
          }`}
        >
          {d.name}
        </button>
      ))}
      </div>

      <div className="mb-4 text-center text-[11px] text-gray-500">
        当前展示 {deptLabel} · {filteredAgents.length} 位专家
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {filteredAgents.map((agent, idx) => (
        <button
          key={agent.id}
          type="button"
          onClick={() => setActive(agent)}
          className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-5 text-left transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04]"
          style={{
            animation: `slideUp 0.6s ease-out ${idx * 40}ms both`,
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(ellipse at center top, ${agent.accent}30, transparent 70%)`,
            }}
          />
          <div className="relative mb-3">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white"
              style={{
                background: `linear-gradient(135deg, ${agent.accent}, ${agent.accent}aa)`,
                boxShadow: `0 0 24px ${agent.accent}55`,
              }}
            >
              {agent.name.slice(0, 2)}
            </div>
            <span
              className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-ink-950 ${
                agent.status === "online"
                  ? "bg-emerald-500"
                  : agent.status === "busy"
                  ? "bg-amber-500"
                  : "bg-gray-500"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>
          </div>

          <div className="relative text-sm font-semibold text-white text-center">{agent.name}</div>
          <div className="relative mt-0.5 text-center text-[10px] uppercase tracking-wider text-gray-500">
            {agent.role}
          </div>
          <div className="relative mt-2 line-clamp-2 min-h-[32px] text-center text-[11px] leading-relaxed text-gray-400">
            {agent.tagline}
          </div>
          <div className="relative mt-3 w-full text-[10px] text-gray-500 text-center truncate">
            {STATUS_LABEL[agent.status]} · {agent.currentTask}
          </div>
        </button>
      ))}
      </div>

      <AgentChatPanel agent={active} onClose={() => setActive(null)} />
    </section>
  );
}
