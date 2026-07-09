import { Link } from "react-router-dom";
import { BrandLogo } from "./BrandLogo";

const footerLinks = [
  ["Works", "/works"],
  ["Creators", "/creators"],
  ["Challenge", "/challenge"],
  ["Library", "/membership"],
  ["Co-op", "/cooperation"]
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/8 bg-black/20">
      <div className="page-shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <BrandLogo />
        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.18em] text-white/44">
          {footerLinks.map(([label, to]) => (
            <Link key={label} to={to} className="hover:text-white">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
