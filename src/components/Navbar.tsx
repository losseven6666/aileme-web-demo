import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BrandLogo } from "./BrandLogo";

const navItems = [
  { label: "作品", en: "Works", to: "/works" },
  { label: "创作者", en: "Creators", to: "/creators" },
  { label: "挑战赛", en: "Challenge", to: "/challenge" },
  { label: "资料库", en: "Library", to: "/membership" },
  { label: "影像工坊", en: "Studio", to: "/studio" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const navClass = ({ isActive }: { isActive: boolean }) => `brand-nav-link ${isActive ? "is-active" : ""}`;

  return (
    <header className="brand-header">
      <div className="brand-header-inner">
        <BrandLogo />
        <nav className="brand-nav" aria-label="主导航">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              <span>{item.label}</span>
              <em>{item.en}</em>
            </NavLink>
          ))}
        </nav>
        <div className="brand-header-actions">
          <button className="brand-search" aria-label="搜索作品">
            <Search size={22} />
          </button>
          <NavLink to="/login" className="brand-login">
            登录 / 注册
          </NavLink>
        </div>
        <button className="brand-menu" aria-label={open ? "关闭导航" : "打开导航"} onClick={() => setOpen((state) => !state)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="brand-mobile-panel">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass} onClick={() => setOpen(false)}>
              <span>{item.label}</span>
              <em>{item.en}</em>
            </NavLink>
          ))}
          <NavLink to="/login" className="brand-login" onClick={() => setOpen(false)}>
            登录 / 注册
          </NavLink>
        </div>
      )}
    </header>
  );
}
