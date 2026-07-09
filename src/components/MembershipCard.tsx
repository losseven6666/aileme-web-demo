import { Check } from "lucide-react";
import type { PricingPlan } from "../data/pricing";

type MembershipCardProps = {
  plan: PricingPlan;
};

export function MembershipCard({ plan }: MembershipCardProps) {
  return (
    <article className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
          <p className="mt-2 text-sm leading-6 text-white/54">{plan.description}</p>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-xs text-white/46">{plan.price}</span>
      </div>
      <ul className="mt-5 space-y-2">
        {plan.features.slice(0, 4).map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-white/62">
            <Check size={15} className="shrink-0 text-[#38BDF8]" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
