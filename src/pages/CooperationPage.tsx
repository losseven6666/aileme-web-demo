import { CooperationForm } from "../components/CooperationForm";
import { SectionTitle } from "../components/SectionTitle";
import { Tag } from "../components/Tag";

const directions = [
  "AI短剧概念片 / 样片制作",
  "AI漫剧视觉开发",
  "小说 / 剧本 / IP 视觉化",
  "品牌 AI广告短片",
  "海外短剧本地化 demo",
  "AI影视工作流培训",
  "AI创作者资源推荐"
];

export function CooperationPage() {
  return (
    <main className="page-shell pt-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section>
          <SectionTitle
            eyebrow="Cooperation"
            title="项目合作"
            description="把品牌、IP、影视团队和 AI创作者连接起来，用更轻的样片成本验证视觉方向、内容潜力和制作流程。"
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {directions.map((direction) => (
              <Tag key={direction}>{direction}</Tag>
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <p className="text-lg font-semibold text-white">适合提交的需求</p>
            <p className="mt-3 text-sm leading-7 text-white/62">
              你可以提交项目背景、预算区间、期望周期和参考风格。第一版表单不做真实提交，只用于 demo 展示合作链路与信息结构。
            </p>
          </div>
        </section>
        <CooperationForm />
      </div>
    </main>
  );
}
