import { BarChart3, Edit3, Eye, Plus, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import { works } from "../data/works";

export function StudioPage() {
  const myWorks = works.slice(0, 6);

  return (
    <main className="page-shell studio-page">
      <section className="studio-hero">
        <div>
          <p>Creator Studio</p>
          <h1>个人作品后台</h1>
          <span>管理你的AI短剧作品、数据表现和合作入口。</span>
        </div>
        <Link to="/works/work-001">
          <Upload size={17} />
          发布新作品
        </Link>
      </section>

      <section className="studio-stats">
        <Stat icon={Eye} label="总播放" value="28.6万" />
        <Stat icon={BarChart3} label="合作线索" value="36" />
        <Stat icon={Plus} label="已发布作品" value={`${myWorks.length}`} />
      </section>

      <section className="studio-table">
        <div className="studio-table-head">
          <h2>我的作品</h2>
          <button><Plus size={16} /> 添加作品</button>
        </div>
        {myWorks.map((work) => (
          <article key={work.id}>
            <img src={work.cover} alt={work.title} />
            <div>
              <strong>{work.title}</strong>
              <span>{work.category} · {work.duration}</span>
            </div>
            <p>{work.cooperationStatus}</p>
            <Link to={`/works/${work.id}`}><Eye size={16} /> 预览</Link>
            <button><Edit3 size={16} /> 编辑</button>
          </article>
        ))}
      </section>
    </main>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Eye; label: string; value: string }) {
  return (
    <div>
      <Icon size={20} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
