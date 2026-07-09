import { MembershipCard } from "../components/MembershipCard";
import { SectionTitle } from "../components/SectionTitle";
import { pricingPlans } from "../data/pricing";

export function MembershipPage() {
  return (
    <main className="page-shell pt-16">
      <SectionTitle
        eyebrow="Creator Library"
        title="创作者知识库"
        description="第一阶段以资料、案例、点评和项目机会为主，保持轻量开放，不做强付费转化。"
      />
      <div className="mt-9 grid gap-5 md:grid-cols-2">
        {pricingPlans.map((plan) => (
          <MembershipCard key={plan.name} plan={plan} />
        ))}
      </div>
    </main>
  );
}
