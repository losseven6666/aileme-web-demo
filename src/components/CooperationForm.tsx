import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "./Button";

const cooperationTypes = [
  "AI短剧概念片 / 样片制作",
  "AI漫剧视觉开发",
  "小说 / 剧本 / IP 视觉化",
  "品牌 AI广告短片",
  "海外短剧本地化 demo",
  "AI影视工作流培训",
  "AI创作者资源推荐"
];

export function CooperationForm() {
  const [toast, setToast] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setToast("已收到合作需求，我们会尽快联系你。");
    window.setTimeout(() => setToast(""), 3000);
  }

  return (
    <form onSubmit={handleSubmit} className="relative rounded-lg border border-white/10 bg-white/[0.055] p-5 md:p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="公司 / 个人名称" placeholder="请输入名称" />
        <Field label="联系方式" placeholder="手机号 / 邮箱 / 微信" />
        <label className="space-y-2">
          <span className="text-sm text-white/68">合作类型</span>
          <select className="h-12 w-full rounded-md border border-white/10 bg-ink px-3 text-sm text-white outline-none focus:border-cyan/50">
            {cooperationTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <Field label="项目预算" placeholder="如 5万以内 / 10-30万" />
        <Field label="期望周期" placeholder="如 2周 / 1个月" />
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm text-white/68">项目描述</span>
          <textarea
            rows={5}
            placeholder="简单说明项目背景、目标、参考方向与期望交付"
            className="w-full resize-none rounded-md border border-white/10 bg-ink px-3 py-3 text-sm text-white outline-none placeholder:text-white/32 focus:border-cyan/50"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit">
          提交需求
          <Send className="ml-2" size={16} />
        </Button>
        {toast && <span className="text-sm text-cyan">{toast}</span>}
      </div>
    </form>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="space-y-2">
      <span className="text-sm text-white/68">{label}</span>
      <input
        placeholder={placeholder}
        className="h-12 w-full rounded-md border border-white/10 bg-ink px-3 text-sm text-white outline-none placeholder:text-white/32 focus:border-cyan/50"
      />
    </label>
  );
}
