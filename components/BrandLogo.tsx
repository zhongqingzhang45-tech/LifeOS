"use client";

interface BrandLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export function BrandLogo({ size = 32, showText = true, className = "" }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {/* LifeOS 品牌标识：L 字母 + 能量星 */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="lifeos-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="45%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#e879f9" />
          </linearGradient>
          <linearGradient id="lifeos-core" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
          <filter id="lifeos-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 外圆角正方形背景 */}
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="11"
          fill="url(#lifeos-gradient)"
          opacity="0.15"
        />
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="11"
          stroke="url(#lifeos-gradient)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* L 字母主体 */}
        <path
          d="M14 13 L14 35 L32 35"
          stroke="url(#lifeos-gradient)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* 右上角的能量星 —— 代表 OS / 执行系统 */}
        <g filter="url(#lifeos-glow)">
          <circle cx="32.5" cy="15.5" r="5" fill="url(#lifeos-core)" />
          <circle cx="32.5" cy="15.5" r="2.2" fill="#fff" />
        </g>

        {/* 轨道小圆点，代表 Agent/系统协同 */}
        <circle cx="15" cy="13" r="1.5" fill="#38bdf8" opacity="0.8" />
        <circle cx="36" cy="36" r="1.2" fill="#e879f9" opacity="0.7" />
      </svg>

      {showText && (
        <span className="font-bold tracking-tight text-white" style={{ fontSize: `${size * 0.55}px` }}>
          Life<span className="bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">OS</span>
        </span>
      )}
    </div>
  );
}
