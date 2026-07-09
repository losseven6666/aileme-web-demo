import { useMemo, useState } from "react";
import { CategoryFilter } from "../components/CategoryFilter";
import { SectionTitle } from "../components/SectionTitle";
import { WorkCard } from "../components/WorkCard";
import { workCategories, works } from "../data/works";

export function WorksPage() {
  const [category, setCategory] = useState<(typeof workCategories)[number]>("全部");
  const filteredWorks = useMemo(
    () => (category === "全部" ? works : works.filter((work) => work.category === category)),
    [category]
  );

  return (
    <main className="page-shell pt-16">
      <SectionTitle
        eyebrow="Works Gallery"
        title="作品广场"
        description="按内容类型浏览 AI影视作品，快速查看工具链、制作周期、合作状态和创作者信息。"
      />
      <div className="mt-8">
        <CategoryFilter items={workCategories} value={category} onChange={setCategory} />
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredWorks.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
      </div>
    </main>
  );
}
