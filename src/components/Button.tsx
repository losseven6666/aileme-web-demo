import { Link } from "react-router-dom";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
  className?: string;
};

const variants = {
  primary:
    "bg-white text-ink hover:bg-[#38BDF8] shadow-[0_0_32px_rgba(56,189,248,0.22)]",
  secondary:
    "border border-white/15 bg-white/8 text-white hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10",
  ghost: "text-white/75 hover:text-white hover:bg-white/10"
};

export function Button({ children, to, onClick, variant = "primary", type = "button", className = "" }: ButtonProps) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
