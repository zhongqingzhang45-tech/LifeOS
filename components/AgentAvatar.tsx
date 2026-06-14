"use client";

import type { AgentExpert } from "@/data/agents";

type Size = "sm" | "md" | "lg" | "xl" | number;

const SIZE_MAP: Record<string, number> = {
  sm: 32,
  md: 44,
  lg: 56,
  xl: 72,
};

interface AgentAvatarProps {
  agent?: AgentExpert;
  icon?: string;
  accent?: string;
  name?: string;
  size?: Size;
  glow?: boolean;
  showStatus?: boolean;
  className?: string;
}

export function AgentAvatar({
  agent,
  icon,
  accent,
  size = "md",
  glow = true,
  showStatus = false,
  className = "",
}: AgentAvatarProps) {
  const finalIcon = agent?.glyph || icon || "✦";
  const finalAccent = agent?.accent || accent || "#6366f1";
  const pxSize = typeof size === "number" ? size : SIZE_MAP[size] || 44;
  const iconSize = pxSize * 0.45;

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      <div
        className="relative inline-flex items-center justify-center rounded-xl"
        style={{
          width: `${pxSize}px`,
          height: `${pxSize}px`,
          background: `linear-gradient(135deg, ${finalAccent}cc, ${finalAccent}55)`,
          boxShadow: glow ? `0 0 ${pxSize * 0.4}px ${finalAccent}66` : "none",
          border: `1.5px solid ${finalAccent}55`,
        }}
      >
        <div
          className="absolute inset-0 rounded-xl"
          style={{
            background: `linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%)`,
          }}
        />
        <span
          className="relative font-bold select-none"
          style={{
            fontSize: `${iconSize}px`,
            color: "#fff",
            lineHeight: 1,
            textShadow: `0 1px 2px rgba(0,0,0,0.3)`,
          }}
        >
          {finalIcon}
        </span>
      </div>
      {showStatus && (
        <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-ink-950 bg-emerald-500">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        </span>
      )}
    </div>
  );
}
