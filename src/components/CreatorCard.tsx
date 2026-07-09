import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Creator } from "../data/creators";
import { getRepresentativeWorks } from "../utils/lookup";
import { Tag } from "./Tag";

type CreatorCardProps = {
  creator: Creator;
};

export function CreatorCard({ creator }: CreatorCardProps) {
  const reps = getRepresentativeWorks(creator.representativeWorks);

  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.045] p-5 transition hover:border-violet/45 hover:bg-white/[0.065]">
      <div className="flex items-start gap-4">
        <img src={creator.avatar} alt={creator.name} className="h-16 w-16 rounded-lg object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-lg font-semibold text-white">{creator.name}</h3>
            {creator.availableForCooperation && <CheckCircle2 className="shrink-0 text-cyan" size={16} />}
          </div>
          <p className="mt-1 text-sm text-white/58">{creator.role}</p>
        </div>
      </div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/62">{creator.bio}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {creator.skills.slice(0, 3).map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
      </div>
      <div className="mt-5 border-t border-white/10 pt-4 text-sm text-white/58">
        <span>代表作品：</span>
        <span className="text-white/78">{reps.map((work) => work?.title).join(" / ")}</span>
      </div>
      <Link to={`/creators/${creator.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white">
        查看主页
        <ArrowRight size={16} />
      </Link>
    </article>
  );
}
