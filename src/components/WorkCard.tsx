import { Clock, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import type { Work } from "../data/works";
import { getCreatorById } from "../utils/lookup";
import { Tag } from "./Tag";

type WorkCardProps = {
  work: Work;
  compact?: boolean;
};

export function WorkCard({ work, compact = false }: WorkCardProps) {
  const creator = getCreatorById(work.creatorId);

  return (
    <Link
      to={`/works/${work.id}`}
      className="group neon-border block overflow-hidden rounded-[24px] bg-white/[0.04] shadow-card transition hover:-translate-y-1 hover:bg-white/[0.065]"
    >
      <div className="poster-ratio relative overflow-hidden">
        <img src={work.cover} alt={work.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/16 to-transparent" />
        <div className="absolute left-4 top-4">
          <Tag active>{work.category}</Tag>
        </div>
      </div>
      {!compact && (
        <div className="space-y-4 p-4">
          <div>
            <p className="text-xs text-white/46">{creator?.name}</p>
            <h3 className="mt-1 text-xl font-semibold leading-tight text-white">{work.title}</h3>
          </div>
          <p className="line-clamp-2 text-sm leading-6 text-white/62">{work.description}</p>
          <div className="flex flex-wrap gap-2">
            {work.tools.slice(0, 3).map((tool) => (
              <Tag key={tool}>{tool}</Tag>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 text-xs text-white/52">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} />
              {work.productionTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
              <Handshake size={14} />
              {work.cooperationStatus}
            </span>
          </div>
        </div>
      )}
    </Link>
  );
}
