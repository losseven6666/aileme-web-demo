import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./Button";

const navItems = [
  { label: "Works", to: "/works" },
  { label: "Creators", to: "/creators" },
  { label: "Challenge", to: "/challenge" },
  { label: "Library", to: "/membership" },
  { label: "Studio", to: "/studio" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link-cinema rounded-full px-4 py-2 text-xs uppercase transition ${
      isActive ? "is-active bg-white text-ink" : "text-white/62 hover:bg-white/8 hover:text-white"
    }`;

  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/8 bg-[#050510]/78 backdrop-blur-xl">
      <div className="page-shell flex h-[72px] items-center justify-between">
        <BrandLogo />
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button to="/login" variant="ghost" className="min-h-10 rounded-full px-5">
            登录
          </Button>
          <Button to="/cooperation" variant="secondary" className="min-h-10 rounded-full px-5">
            发起合作
          </Button>
        </div>
        <button aria-label="打开导航" className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 md:hidden" onClick={() => setOpen((state) => !state)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#050510]/96 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {[...navItems, { label: "Login", to: "/login" }].map((item) => (
              <NavLink key={item.to} to={item.to} className={navClass} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
