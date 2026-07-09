type CategoryFilterProps<T extends string> = {
  items: T[];
  value: T;
  onChange: (value: T) => void;
};

export function CategoryFilter<T extends string>({ items, value, onChange }: CategoryFilterProps<T>) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
            value === item
              ? "border-cyan/60 bg-cyan/15 text-cyan"
              : "border-white/12 bg-white/[0.04] text-white/62 hover:border-white/30 hover:text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
