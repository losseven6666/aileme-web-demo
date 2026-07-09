import { ArrowLeft, Mail } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Button } from "../components/Button";
import { SectionTitle } from "../components/SectionTitle";
import { Tag } from "../components/Tag";
import { WorkCard } from "../components/WorkCard";
import { getCreatorById, getWorksByCreator } from "../utils/lookup";

export function CreatorDetailPage() {
  const { id } = useParams();
  const creator = id ? getCreatorById(id) : undefined;
  if (!creator) return <Navigate to="/creators" replace />;
  const creatorWorks = getWorksByCreator(creator.id);

  return (
    <main className="page-shell pt-10">
      <Link to="/creators" className="inline-flex items-center gap-2 text-sm text-white/58 hover:text-white">
        <ArrowLeft size={16} />
        返回创作者
      </Link>
      <section className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
          <img src={creator.avatar} alt={creator.name} className="h-28 w-28 rounded-lg object-cover" />
          <h1 className="mt-6 text-4xl font-semibold text-white">{creator.name}</h1>
          <p className="mt-2 text-white/58">{creator.role}</p>
          <p className="mt-5 text-sm leading-7 text-white/64">{creator.bio}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {creator.skills.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
          <div className="mt-7">
            <Button to="/cooperation">
              联系合作
              <Mail className="ml-2" size={16} />
            </Button>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <DetailBlock title="工具链" items={creator.tools} />
          <DetailBlock title="合作案例" items={creator.cooperationCases} />
          <DetailBlock title="可合作类型" items={creator.cooperationTypes} />
          <DetailBlock title="合作状态" items={[creator.availableForCooperation ? "当前可合作" : "暂不接新项目"]} />
        </div>
      </section>
      <section className="mt-20">
        <SectionTitle title="代表作品" description="查看该创作者已经沉淀在 AI了么的代表案例。" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {creatorWorks.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      </section>
    </main>
  );
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <Tag key={item}>{item}</Tag>
        ))}
      </div>
    </div>
  );
}
