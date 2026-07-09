import { Link } from "react-router-dom";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link to="/" className="brand-logo aurora-logo" aria-label="AI了么首页">
      <span className="brand-mark aurora-mark" aria-hidden="true">
        <svg viewBox="0 0 72 72" className="h-full w-full">
          <defs>
            <linearGradient id="auroraStroke" x1="14" x2="58" y1="14" y2="58">
              <stop stopColor="#F8FAFC" />
              <stop offset="0.45" stopColor="#A9B7FF" />
              <stop offset="1" stopColor="#5F7CFF" />
            </linearGradient>
          </defs>
          <rect x="7" y="7" width="58" height="58" rx="17" fill="#050505" />
          <path d="M36 12 61 56H50.5L36 30.8 21.5 56H11L36 12Z" fill="none" stroke="url(#auroraStroke)" strokeWidth="6" strokeLinejoin="round" />
          <path d="M33.4 36.5 47.5 44.6 33.4 52.7V36.5Z" fill="#F8FAFC" />
          <circle cx="30" cy="45" r="3.1" fill="#F8FAFC" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-name">
          <span className="brand-name-main">
            <span className="brand-ai">AI</span>
            <span className="brand-cn">了么</span>
          </span>
          <span className="brand-name-sub">FILM CREATOR COMMUNITY</span>
        </span>
      )}
    </Link>
  );
}
