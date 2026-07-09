type TagProps = {
  children: string;
  active?: boolean;
};

export function Tag({ children, active = false }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
        active
          ? "border-cyan/50 bg-cyan/15 text-cyan"
          : "border-white/12 bg-white/[0.06] text-white/72"
      }`}
    >
      {children}
    </span>
  );
}
