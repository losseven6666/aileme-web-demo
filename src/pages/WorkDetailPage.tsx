import { Bell, Bookmark, Coins, Heart, MessageCircle, PlayCircle, Share2, ThumbsUp, Wrench } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Tag } from "../components/Tag";
import { WorkCard } from "../components/WorkCard";
import { works } from "../data/works";
import { getCreatorById, getWorkById } from "../utils/lookup";

const comments = [
  { name: "片场观察员", text: "这个封面的情绪很抓人，适合做短剧第一集的投放素材。", time: "刚刚" },
  { name: "AI分镜师阿澈", text: "如果把前3秒钩子再压强一点，完播率会更好。", time: "12分钟前" },
  { name: "品牌制片人", text: "想看完整工作流拆解，尤其是角色一致性的部分。", time: "1小时前" }
];

export function WorkDetailPage() {
  const { id } = useParams();
  const work = id ? getWorkById(id) : undefined;
  if (!work) return <Navigate to="/works" replace />;
  const creator = getCreatorById(work.creatorId);
  const related = works.filter((item) => item.id !== work.id).slice(0, 4);

  return (
    <main className="watch-page">
      <section className="page-shell watch-layout">
        <div className="watch-main">
          <div className="video-shell">
            <video src={work.video} poster={work.cover} controls playsInline className="video-player" />
          </div>

          <div className="watch-title-row">
            <div>
              <div className="flex flex-wrap gap-2">
                <Tag active>{work.category}</Tag>
                {work.tags.slice(0, 3).map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
              <h1>{work.title}</h1>
              <p>{work.description}</p>
            </div>
            <div className="watch-stats">
              <span>12.8万播放</span>
              <span>3,426弹幕</span>
            </div>
          </div>

          <div className="watch-actions">
            <Action icon={ThumbsUp} label="点赞" value="4.8k" />
            <Action icon={Coins} label="投币" value="1.2k" />
            <Action icon={Bookmark} label="收藏" value="2.1k" />
            <Action icon={Share2} label="分享" value="890" />
          </div>

          <section className="creator-strip">
            <img src={creator?.avatar} alt={creator?.name} />
            <div>
              <h2>{creator?.name}</h2>
              <p>{creator?.role}</p>
            </div>
            <Link to={`/creators/${creator?.id}`} className="creator-follow">
              <Bell size={16} />
              关注创作者
            </Link>
          </section>

          <section className="watch-panel">
            <h2>创作说明</h2>
            <p>{work.description} 该作品适合在项目前期用于验证视觉方向、受众反馈和商业包装可能性。</p>
            <div className="info-grid">
              <Info icon={PlayCircle} label="时长" value={work.duration} />
              <Info icon={Wrench} label="工具链" value={work.tools.join(" / ")} />
              <Info icon={Coins} label="制作成本" value={work.productionCost} />
            </div>
          </section>

          <section className="comment-section">
            <div className="comment-head">
              <h2>评论区</h2>
              <span>{comments.length} 条讨论</span>
            </div>
            <div className="comment-box">
              <img src={creator?.avatar} alt="" />
              <input placeholder="发表你对这个作品的看法，或留下合作建议" />
              <button>发布</button>
            </div>
            <div className="comment-list">
              {comments.map((comment) => (
                <article key={comment.name}>
                  <div className="comment-avatar">{comment.name.slice(0, 1)}</div>
                  <div>
                    <strong>{comment.name}</strong>
                    <p>{comment.text}</p>
                    <span>{comment.time}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="watch-sidebar">
          <h2>相关推荐</h2>
          {related.map((item) => (
            <WorkCard key={item.id} work={item} compact />
          ))}
        </aside>
      </section>
    </main>
  );
}

function Action({ icon: Icon, label, value }: { icon: typeof Heart; label: string; value: string }) {
  return (
    <button>
      <Icon size={19} />
      <span>{label}</span>
      <em>{value}</em>
    </button>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Wrench; label: string; value: string }) {
  return (
    <div>
      <Icon size={17} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
