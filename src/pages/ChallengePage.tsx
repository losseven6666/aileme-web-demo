import { Award, ClipboardList, Send, Users } from "lucide-react";
import { Button } from "../components/Button";
import { SectionTitle } from "../components/SectionTitle";
import { Tag } from "../components/Tag";
import { challengeEvent } from "../data/events";

export function ChallengePage() {
  return (
    <main className="page-shell pt-16">
      <section className="glass rounded-lg p-6 md:p-10">
        <Tag active>Challenge</Tag>
        <h1 className="mt-5 text-4xl font-semibold text-white md:text-6xl">{challengeEvent.title}</h1>
        <p className="mt-5 text-2xl text-cyan md:text-3xl">{challengeEvent.theme}</p>
        <p className="mt-6 max-w-3xl text-base leading-8 text-white/66">{challengeEvent.intro}</p>
        <div className="mt-8">
          <Button to="/cooperation">
            投稿报名
            <Send className="ml-2" size={16} />
          </Button>
        </div>
      </section>
      <GridSection title="参赛方向" icon={ClipboardList} items={challengeEvent.directions} />
      <GridSection title="奖项设置" icon={Award} items={challengeEvent.awards} />
      <GridSection title="评审资源占位" icon={Users} items={challengeEvent.juryPlaceholder} />
      <section className="mt-16">
        <SectionTitle title="投稿规则" description="第一版以清晰规则和投稿入口为主，后续可扩展报名后台、评审系统与作品榜单。" />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {challengeEvent.rules.map((rule) => (
            <div key={rule} className="rounded-lg border border-white/10 bg-white/[0.045] p-5 text-sm leading-7 text-white/66">
              {rule}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function GridSection({ title, icon: Icon, items }: { title: string; icon: typeof Award; items: string[] }) {
  return (
    <section className="mt-16">
      <SectionTitle title={title} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => (
          <div key={item} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <Icon className="text-cyan" size={22} />
            <p className="mt-5 text-lg font-semibold text-white">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
