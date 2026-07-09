const colorTokens = [
  ["Black Stage", "#050509", "主背景 / 黑场"],
  ["Ink Panel", "#0A0D14", "卡片 / 导航"],
  ["Festival Cream", "#FFF1C7", "Logo / 标题"],
  ["Signal Coral", "#FF6A3D", "CTA / 活动"],
  ["AI Cyan", "#42E8E0", "AI 光点 / 状态"],
  ["Festival Violet", "#8B5CF6", "挑战赛 / 未来媒体"],
  ["Slate Text", "#94A3B8", "说明文字"],
  ["Cloud White", "#F8FAFC", "正文高亮"]
];

const assets = [
  { title: "品牌符号", src: "/brand/aileme-symbol.svg", note: "社群头像、角标、认证章" },
  { title: "横版主标识", src: "/brand/aileme-logo-horizontal.svg", note: "官网顶导、PPT、合作提案" },
  { title: "竖版标识", src: "/brand/aileme-logo-stacked.svg", note: "方形封面、活动海报" }
];

export function BrandPage() {
  return (
    <main className="page-shell py-16">
      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.42em] text-cyan">Brand System V1.0</p>
          <h1 className="mt-5 font-serif text-5xl font-black leading-tight text-cream md:text-7xl">AI了么品牌视觉系统</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/62">
            Creator Signal：让下一代 AI 影视创作者被看见。用于官网、路演、首发活动、创作者招募和项目合作提案。
          </p>
          <a className="mt-8 inline-flex rounded-full bg-cream px-6 py-3 text-sm font-black text-ink" href="/brand/aileme-banner-1920x640.svg" target="_blank" rel="noreferrer">
            查看宣发 Banner
          </a>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/40">
          <img className="w-full rounded-2xl border border-white/8" src="/brand/aileme-social-card-1200x630.svg" alt="AI了么社媒分享卡" />
        </div>
      </section>

      <section className="mt-20">
        <p className="text-xs font-bold uppercase tracking-[0.42em] text-cyan">Logo Kit</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {assets.map((asset) => (
            <article key={asset.title} className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
              <div className="grid aspect-square place-items-center rounded-2xl bg-black/40 p-6">
                <img className="max-h-full max-w-full" src={asset.src} alt={asset.title} />
              </div>
              <h2 className="mt-5 text-xl font-black text-cream">{asset.title}</h2>
              <p className="mt-2 text-sm text-white/52">{asset.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <p className="text-xs font-bold uppercase tracking-[0.42em] text-cyan">Color System</p>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {colorTokens.map(([name, hex, use]) => (
            <article key={name} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
              <div className="h-28" style={{ backgroundColor: hex }} />
              <div className="p-4">
                <h3 className="font-black text-cream">{name}</h3>
                <p className="mt-1 font-mono text-sm text-cyan">{hex}</p>
                <p className="mt-2 text-xs text-white/48">{use}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-[28px] border border-white/10 bg-white/[0.035] p-6 md:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.42em] text-cyan">Banner</p>
        <img className="mt-6 w-full rounded-2xl border border-white/8" src="/brand/aileme-banner-1920x640.svg" alt="AI了么品牌宣发横幅" />
      </section>
    </main>
  );
}
