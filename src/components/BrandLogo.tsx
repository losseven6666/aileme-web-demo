import { Link } from "react-router-dom";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link to="/" className={`brand-logo-new ${compact ? "is-compact" : ""}`} aria-label="AIU首页">
      <span className="aiu-nav-mark" aria-hidden="true">
        <span className="aiu-nav-a">A</span>
        <span className="aiu-nav-i">I</span>
        <span className="aiu-nav-u">U</span>
        <span className="aiu-nav-dot" />
      </span>
      <span className="aiu-nav-text">
        <em>AI Film Creator Community</em>
      </span>
    </Link>
  );
}
