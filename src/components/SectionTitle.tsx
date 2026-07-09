type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionTitle({ eyebrow, title, description, align = "left" }: SectionTitleProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-cyan">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold leading-tight tracking-normal text-white md:text-5xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-sm leading-7 text-white/56 md:text-base">{description}</p>}
    </div>
  );
}
