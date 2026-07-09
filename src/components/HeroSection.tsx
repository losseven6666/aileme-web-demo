import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./Button";

const posters = [
  { src: "/images/poster-drama-004.png", title: "一帧戏", tone: "Cinematic Romance" },
  { src: "/images/poster-drama-005.png", title: "戏台", tone: "Stage Trailer" },
  { src: "/images/poster-drama-006.png", title: "Tokyo 25", tone: "Graphic Film" },
  { src: "/images/poster-drama-007.png", title: "重返庭审现场", tone: "Vertical Story" },
  { src: "/images/poster-drama-008.png", title: "将军，你好娇啊", tone: "Short Drama" },
  { src: "/images/poster-drama-009.png", title: "夫人她专治不服", tone: "Costume Drama" },
  { src: "/images/poster-drama-010.png", title: "重返大学", tone: "Campus Series" }
];

const heroTags = ["作品展映", "创作者档案", "挑战赛投稿", "项目合作", "工作流案例"];

export function HeroSection() {
  return (
    <section className="hero-stage relative min-h-[calc(100vh-4.5rem)] overflow-hidden">
      <div className="hero-bg" />
      <div className="hero-film-beam hero-film-beam-a" />
      <div className="hero-film-beam hero-film-beam-b" />
      <div className="hero-noise" />
      <div className="soft-grid absolute inset-0 opacity-30" />

      <div className="page-shell hero-layout relative z-10 min-h-[calc(100vh-4.5rem)] pb-16 pt-12">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.86, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className="hero-kicker" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
            <Sparkles size={15} />
            AI Film Creator Community
          </motion.div>

          <motion.h1
            className="hero-title hero-title-redesign blur-hover-title"
            aria-label="AI了么"
            initial={{ opacity: 0, y: 42, scale: 0.96, filter: "blur(18px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.92, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ filter: "blur(1.3px)", scale: 1.012 }}
          >
            <span className="hero-title-ai">AI</span>
            <span className="hero-title-cn">了么</span>
          </motion.h1>

          <motion.div className="hero-subtitle-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.52 }}>
            <p>AI短剧创作者的内容社区与项目孵化平台。</p>
          </motion.div>

          <motion.div className="hero-tag-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.66 }}>
            {heroTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </motion.div>

          <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.76 }}>
            <Button to="/works" className="rounded-full">
              浏览作品
              <ArrowRight className="ml-2" size={17} />
            </Button>
            <Button to="/login" variant="secondary" className="rounded-full">
              登录 / 发布作品
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="festival-wall"
          initial={{ opacity: 0, y: 36, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="festival-wall-head">
            <span>Now Screening</span>
            <strong>07 Selected Posters</strong>
          </div>

          <motion.article className="festival-feature poster-enter" whileHover={{ y: -14, rotateZ: -1.2, scale: 1.035 }} transition={{ type: "spring", stiffness: 230, damping: 22 }}>
            <img src={posters[0].src} alt={posters[0].title} />
            <div className="festival-feature-label">
              <span>Featured Work</span>
              <strong>{posters[0].title}</strong>
            </div>
          </motion.article>

          <div className="festival-strip">
            {posters.slice(1).map((poster, index) => (
              <motion.article
                key={poster.src}
                className="festival-card poster-enter"
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.72, delay: 0.3 + index * 0.075, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -12, rotateZ: index % 2 ? 1.4 : -1.4, scale: 1.055 }}
              >
                <img src={poster.src} alt={poster.title} />
                <div className="festival-card-label">
                  <span>{String(index + 2).padStart(2, "0")}</span>
                  <strong>{poster.title}</strong>
                  <em>{poster.tone}</em>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
