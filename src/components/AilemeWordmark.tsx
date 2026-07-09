import { useId } from "react";

type AilemeWordmarkProps = {
  className?: string;
};

export function AilemeWordmark({ className = "" }: AilemeWordmarkProps) {
  const id = useId().replace(/:/g, "");
  const creamId = `creamWord-${id}`;
  const warmId = `warmWord-${id}`;
  const cyanId = `cyanDot-${id}`;
  const glowId = `softCreamGlow-${id}`;

  return (
    <svg className={className} viewBox="0 0 760 214" role="img" aria-label="AI了么">
      <defs>
        <linearGradient id={creamId} x1="0" x2="0" y1="16" y2="142">
          <stop stopColor="#FFF9DF" />
          <stop offset="0.68" stopColor="#FFF0C9" />
          <stop offset="1" stopColor="#E5D8C2" />
        </linearGradient>
        <linearGradient id={warmId} x1="410" x2="640" y1="144" y2="22">
          <stop stopColor="#FFECCA" />
          <stop offset="0.35" stopColor="#FF906F" />
          <stop offset="0.72" stopColor="#FF5135" />
          <stop offset="1" stopColor="#FFF4D3" />
        </linearGradient>
        <linearGradient id={cyanId} x1="618" x2="724" y1="118" y2="160">
          <stop stopColor="#69EFE6" />
          <stop offset="1" stopColor="#37C7C2" />
        </linearGradient>
        <filter id={glowId} x="-8%" y="-20%" width="116%" height="150%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feColorMatrix in="blur" type="matrix" values="1 0 0 0 1  0 1 0 0 .84  0 0 1 0 .52  0 0 0 .34 0" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${glowId})`}>
        <text x="0" y="137" fill={`url(#${creamId})`} fontFamily="Space Grotesk, Inter, Arial Black, sans-serif" fontSize="132" fontWeight="900" letterSpacing="-13">
          AI
        </text>
        <path d="M178 56H265" stroke={`url(#${creamId})`} strokeWidth="9" strokeLinecap="round" opacity="0.92" />
        <text
          x="282"
          y="137"
          fill={`url(#${warmId})`}
          fontFamily='"Noto Sans SC", "Microsoft YaHei", "PingFang SC", ui-sans-serif, system-ui, sans-serif'
          fontSize="116"
          fontWeight="900"
          letterSpacing="-10"
        >
          了么
        </text>
        <path d="M589 139L641 143L623 157L570 153Z" fill="#D9D0B9" opacity="0.62" />
        <rect x="618" y="125" width="76" height="28" rx="14" fill={`url(#${cyanId})`} />
      </g>

      <text x="4" y="191" fill="rgba(148, 163, 184, 0.48)" fontFamily="Space Grotesk, Inter, ui-sans-serif, system-ui, sans-serif" fontSize="24" fontWeight="800" letterSpacing="7">
        AI Film Creator Community
      </text>
    </svg>
  );
}
