"use client";

import { DEPARTMENTS } from "@/data/agents";

export function Departments() {
  return (
    <section className="mx-auto mt-24 w-full max-w-6xl px-6">
      <div className="mb-12 text-center">
        <div className="mb-2 text-xs uppercase tracking-[0.25em] text-brand-400">
          4 Departments
        </div>
        <h2 className="text-2xl font-semibold text-white md:text-4xl">
          四大部门，<span className="text-gradient-brand">自动协同</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-400 md:text-base">
          一个人也能拥有一家完整公司的执行能力。产品、研发、营销、运营四个部门彼此协作，共同向你的目标推进。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {DEPARTMENTS.map((dept, idx) => (
          <div
            key={dept.id}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            style={{
              animation: `slideUp 0.6s ease-out ${idx * 60}ms both`,
            }}
          >
            <div
              className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
              style={{ backgroundColor: dept.accent }}
            />

            <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-2xl text-white"
              style={{
                background: `linear-gradient(135deg, ${dept.accent}40, ${dept.accent}10)`,
                border: `1px solid ${dept.accent}40`,
              }}
            >
              {dept.icon}
            </div>

            <h3 className="relative mb-2 text-lg font-bold text-white">
              {dept.name}
            </h3>
            <p className="relative mb-4 text-sm font-medium text-white/80">
              {dept.tagline}
            </p>
            <p className="relative mb-6 text-xs leading-relaxed text-gray-400">
              {dept.description}
            </p>

            <div className="relative mt-auto flex flex-wrap gap-1.5">
              {dept.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-gray-300"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
