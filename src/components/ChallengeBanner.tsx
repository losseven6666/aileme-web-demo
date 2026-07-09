import { ArrowRight, Clapperboard, Sparkles, Trophy } from "lucide-react";
import { Button } from "./Button";

const awards = [
  { no: "01", title: "最佳 AI 导演奖", note: "叙事、镜头与完成度" },
  { no: "02", title: "最佳视觉风格奖", note: "美术、角色与影像质感" },
  { no: "03", title: "最佳商业潜力奖", note: "IP开发与品牌合作空间" },
  { no: "04", title: "最佳工作流奖", note: "可复用、可协作、可扩展" }
];

export function ChallengeBanner() {
  return (
    <section className="challenge-panel">
      <div className="challenge-glow" />
      <div className="challenge-inner">
        <div className="challenge-copy">
          <div className="challenge-icon">
            <Trophy size={22} />
          </div>
          <p className="challenge-eyebrow">AI Film Challenge</p>
          <h2>3分钟精品短剧挑战</h2>
          <p className="challenge-lead">
            面向 AI短剧、AI漫剧、AI广告与角色视觉创作者。提交一支 3 分钟左右的精品短剧样片，让好作品进入下一轮孵化、展映和合作推荐。
          </p>
          <div className="challenge-meta">
            <span>
              <Clapperboard size={15} />
              3分钟左右
            </span>
            <span>
              <Sparkles size={15} />
              竖屏优先
            </span>
          </div>
          <div className="challenge-actions">
            <Button to="/challenge" className="rounded-full">
              查看赛制
              <ArrowRight className="ml-2" size={17} />
            </Button>
            <Button to="/cooperation" variant="secondary" className="rounded-full">
              投稿入口
            </Button>
          </div>
        </div>

        <div className="challenge-awards">
          {awards.map((award) => (
            <article key={award.no} className="challenge-award-card">
              <span>{award.no}</span>
              <strong>{award.title}</strong>
              <em>{award.note}</em>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
