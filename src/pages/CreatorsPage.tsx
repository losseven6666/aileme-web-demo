import { useMemo, useState } from "react";
import { CategoryFilter } from "../components/CategoryFilter";
import { CreatorCard } from "../components/CreatorCard";
import { SectionTitle } from "../components/SectionTitle";
import { creatorFilters, creators } from "../data/creators";

export function CreatorsPage() {
  const [filter, setFilter] = useState<(typeof creatorFilters)[number]>("全部");
  const filteredCreators = useMemo(
    () => (filter === "全部" ? creators : creators.filter((creator) => creator.skills.includes(filter))),
    [filter]
  );

  return (
    <main className="page-shell pt-16">
      <SectionTitle
        eyebrow="Creator Directory"
        title="创作者"
        description="沉淀创作者主页、代表作品和合作能力，让影视资源与品牌需求更快找到合适的人。"
      />
      <div className="mt-8">
        <CategoryFilter items={creatorFilters} value={filter} onChange={setFilter} />
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {filteredCreators.map((creator) => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>
    </main>
  );
}
