import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "./Button";

const selectedPosters = [
  { src: "/images/poster-drama-004.png", title: "浮光之间", en: "Between Fading Lights" },
  { src: "/images/poster-drama-005.png", title: "无人之境", en: "No Man's Land" },
  { src: "/images/poster-drama-006.png", title: "回声岛", en: "Echo Island" },
  { src: "/images/poster-drama-007.png", title: "重塑日常", en: "Re:Day" },
  { src: "/images/poster-drama-010.png", title: "第七帧", en: "The Seventh Frame" }
];

export function HeroSection() {
  return (
    <section className="brand-hero brand-hero-dark">
      <div className="brand-geometry-circle" />
      <div className="brand-geometry-square" />

      <div className="brand-hero-grid">
        <motion.div
          className="brand-hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-eyebrow">
            <Play size={13} fill="currentColor" />
            AI Film Creator Community
          </p>
          <h1 className="aiu-hero-wordmark" aria-label="AIU">
            <span className="aiu-hero-a">A</span>
            <span className="aiu-hero-i">I</span>
            <span className="aiu-hero-u">U</span>
            <span className="aiu-hero-dot" />
          </h1>
          <p className="aiu-hero-subtitle">AI短剧创作者的内容社区与项目孵化平台。</p>
          <p className="brand-hero-signal">被看见 · 被连接 · 被成就</p>
          <div className="brand-hero-actions">
            <Button to="/works" className="brand-primary-action">
              <Play size={16} fill="currentColor" />
              浏览作品
            </Button>
            <Button to="/login" variant="secondary" className="brand-secondary-action">
              提交作品
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="brand-hero-visual"
          initial={{ opacity: 0, scale: 0.98, x: 28 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src="/images/aileme-hero-signal-2026.png" alt="AI影像创作者走向放映入口" />
        </motion.div>
      </div>

      <div className="selected-works-band">
        <div className="selected-feature">
          <p className="section-kicker">精选放映&nbsp;&nbsp;Selected Works</p>
          <h2>浮光之间</h2>
          <span>Between Fading Lights</span>
          <dl>
            <div>
              <dt>导演</dt>
              <dd>LIN_黑白</dd>
            </div>
            <div>
              <dt>类型</dt>
              <dd>AI短片 / 剧情</dd>
            </div>
            <div>
              <dt>时长</dt>
              <dd>12:34</dd>
            </div>
          </dl>
          <a href="/works/work-001" className="watch-now">
            <Play size={18} fill="currentColor" />
            立即观看
          </a>
        </div>

        <a className="featured-poster" href="/works/work-001">
          <img src={selectedPosters[0].src} alt={selectedPosters[0].title} />
        </a>

        <div className="selected-poster-strip">
          {selectedPosters.slice(1).map((poster, index) => (
            <a href="/works" key={poster.title} className="mini-poster">
              <img src={poster.src} alt={poster.title} />
              <b>{String(index + 1).padStart(2, "0")}</b>
              <span>{poster.title}</span>
              <em>{poster.en}</em>
            </a>
          ))}
        </div>
      </div>

      <div className="brand-stat-bar">
        <div>
          <strong>12,861</strong>
          <span>活跃创作者</span>
          <em>Active Creators</em>
        </div>
        <div>
          <strong>4,372</strong>
          <span>入选作品</span>
          <em>Selected Works</em>
        </div>
        <div>
          <strong>286</strong>
          <span>合作项目进行中</span>
          <em>Projects In Progress</em>
        </div>
        <a href="/creators">
          <span>
            发现优秀创作者
            <br />
            发现下一个好故事
          </span>
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}
