import { ArrowRight } from "lucide-react";
import { ChallengeBanner } from "../components/ChallengeBanner";
import { HeroSection } from "../components/HeroSection";
import { SectionTitle } from "../components/SectionTitle";
import { WorkCard } from "../components/WorkCard";
import { works } from "../data/works";

const nextFeatures = [
  { label: "线上电影节", text: "让 AI短剧、漫剧、广告和角色视觉以展映方式被看见。" },
  { label: "创作者名片", text: "沉淀代表作品、擅长方向、工具链和可合作状态。" },
  { label: "项目孵化入口", text: "把影视公司、品牌方和创作者的需求放到同一个连接场。" },
  { label: "精品短剧挑战", text: "用 3 分钟左右的样片，筛选第一批有潜力的 AI影视作品。" }
];

export function HomePage() {
  return (
    <main>
      <HeroSection />

      <section className="page-shell mt-20">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow="Now Screening" title="作品展映" description="用电影海报的方式展示 AI短剧、漫剧、广告与角色视觉。" />
          <a href="/works" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white">
            查看全部
            <ArrowRight size={16} />
          </a>
        </div>
        <div className="poster-gallery mt-8">
          {works.slice(0, 8).map((work) => (
            <WorkCard key={work.id} work={work} compact />
          ))}
        </div>
      </section>

      <section className="page-shell mt-28">
        <div className="platform-radar">
          <div>
            <p>Festival Network</p>
            <h2>这里不是普通工具站，而是 AI影视创作者的展映场和机会入口。</h2>
          </div>
          <div className="platform-radar-grid">
            {nextFeatures.map((item, index) => (
              <article key={item.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.label}</strong>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell mt-36 md:mt-44">
        <ChallengeBanner />
      </section>
    </main>
  );
}
