"use client";

interface AgentAvatarProps {
  icon: string;
  accent: string;
  name?: string;
  size?: number;
  glow?: boolean;
  className?: string;
}

export function AgentAvatar({
  icon,
  accent,
  size = 48,
  glow = true,
  className = "",
}: AgentAvatarProps) {
  const iconSize = size * 0.45;

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl shrink-0 ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `linear-gradient(135deg, ${accent}cc, ${accent}55)`,
        boxShadow: glow ? `0 0 ${size * 0.4}px ${accent}66` : "none",
        border: `1.5px solid ${accent}55`,
      }}
    >
      {/* 高光层 */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background: `linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%)`,
        }}
      />

      {/* 符号 */}
      <span
        className="relative font-bold select-none"
        style={{
          fontSize: `${iconSize}px`,
          color: "#fff",
          lineHeight: 1,
          textShadow: `0 1px 2px rgba(0,0,0,0.3)`,
        }}
      >
        {icon}
      </span>
    </div>
  );
}
