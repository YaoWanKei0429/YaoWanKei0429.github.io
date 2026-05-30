import { useState, useEffect, useRef, ReactNode } from "react";
import { motion } from "motion/react";
import {
  BookOpen, BarChart3, Globe, MessageCircle, Trophy, Sparkles,
  ChevronDown, Mail, Phone,
} from "lucide-react";

const IKB = "#002FA7";
const INK = "#0A0A0A";
const PAPER = "#FAFAF8";
const LIGHT = "#F5F5F3";

// ── ASCII Breathing Matrix ────────────────────────────────────────────────────
function AsciiMatrix() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const CHARS = "·×+○□△◇0123456789ABCDEF";
    const SZ = 18;
    type Cell = { ch: string; ph: number; sp: number };
    let grid: Cell[][] = [];
    let w = 0, h = 0, raf: number;

    const build = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
      const cols = Math.ceil(w / SZ) + 1;
      const rows = Math.ceil(h / SZ) + 1;
      grid = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => ({
          ch: CHARS[Math.floor(Math.random() * CHARS.length)],
          ph: Math.random() * Math.PI * 2,
          sp: 0.12 + Math.random() * 0.45,
        }))
      );
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(canvas);

    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${SZ}px "JetBrains Mono", monospace`;
      const t = frame * 0.009;
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
          const cell = grid[r][c];
          const a = ((Math.sin(t * cell.sp + cell.ph) + 1) / 2) * 0.2;
          ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
          ctx.fillText(cell.ch, c * SZ, (r + 1) * SZ);
          if (Math.random() < 0.0002) {
            cell.ch = CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
      }
      frame++;
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

// ── Section Label ─────────────────────────────────────────────────────────────
function Label({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className="text-[11px] font-mono font-medium tracking-[0.22em] uppercase"
      style={{ color: light ? "rgba(255,255,255,0.4)" : "#737373" }}
    >
      {children}
    </span>
  );
}

// ── Animated Skill Bar ────────────────────────────────────────────────────────
function SkillBar({
  name, level, accent, visible,
}: { name: string; level: number; accent: boolean; visible: boolean }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-baseline mb-2">
        <span
          className="text-[14px] font-medium"
          style={{ fontFamily: '"Inter","Noto Sans SC",system-ui' }}
        >
          {name}
        </span>
        <span className="text-[11px] font-mono" style={{ color: "#737373" }}>
          {level}%
        </span>
      </div>
      <div className="h-px relative" style={{ backgroundColor: "#D4D4D2" }}>
        <div
          className="absolute top-[-0.5px] left-0 h-[2px] ease-out"
          style={{
            width: visible ? `${level}%` : "0%",
            backgroundColor: accent ? IKB : INK,
            transition: "width 1.1s cubic-bezier(0.4,0,0.2,1) 300ms",
          }}
        />
      </div>
    </div>
  );
}

// ── Navigation ────────────────────────────────────────────────────────────────
const NAV = [
  { id: "about", num: "02" },
  { id: "education", num: "03" },
  { id: "experience", num: "04" },
  { id: "skills", num: "05" },
  { id: "life", num: "06" },
  { id: "projects", num: "07" },
  { id: "closing", num: "08" },
];

function Nav({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? PAPER : "transparent",
        borderBottom: scrolled ? `1px solid #D4D4D2` : "none",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-8 h-14 flex items-center justify-between">
        <button
          onClick={() => go("hero")}
          className="text-[11px] font-mono font-medium tracking-[0.18em] transition-colors"
          style={{ color: scrolled ? INK : "rgba(255,255,255,0.85)" }}
        >
          YAO YUNQI · 姚运祺
        </button>
        <div className="hidden md:flex items-center gap-7">
          {NAV.map((s) => (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              className="text-[11px] font-mono tracking-[0.15em] transition-colors"
              style={{
                color:
                  active === s.id
                    ? IKB
                    : scrolled
                    ? "#737373"
                    : "rgba(255,255,255,0.45)",
              }}
            >
              {s.num}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ── 01 HERO ───────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: IKB }}
    >
      <AsciiMatrix />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full pt-24 pb-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[12px] font-mono tracking-[0.28em] mb-8"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          BUSINESS ANALYTICS &amp; AI · JOHNS HOPKINS MS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22 }}
          className="leading-none mb-8 text-white"
          style={{
            fontSize: "clamp(64px, 8vw, 128px)",
            fontFamily: '"Inter","Noto Sans SC",system-ui',
            fontWeight: 200,
            letterSpacing: "-0.02em",
          }}
        >
          姚运祺
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="flex items-baseline gap-6 mb-8"
        >
          <span
            className="italic font-light text-white/85"
            style={{
              fontSize: "clamp(22px, 2.2vw, 36px)",
              fontFamily: "Inter, system-ui",
            }}
          >
            Personal Website
          </span>
          <span
            className="hidden md:inline font-light text-white/50"
            style={{ fontSize: "clamp(16px, 1.2vw, 22px)" }}
          >
            — Yao Yunqi
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-[18px] font-light max-w-[620px] leading-relaxed mb-12"
          style={{
            color: "rgba(255,255,255,0.5)",
            fontFamily: '"Inter","Noto Sans SC",system-ui',
          }}
        >
          数据驱动思维的商业分析师 · 即将入学 Johns Hopkins MSBA
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          onClick={() =>
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
          }
          className="flex items-center gap-2.5 text-[11px] font-mono tracking-[0.2em] transition-colors"
          style={{ color: "rgba(255,255,255,0.5)" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.9)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.5)")
          }
        >
          <ChevronDown size={14} />
          SCROLL TO EXPLORE
        </motion.button>
      </div>

      <div
        className="absolute bottom-8 right-10 text-[11px] font-mono tracking-widest"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        01 / 08
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
    </section>
  );
}

// ── 02 ABOUT ─────────────────────────────────────────────────────────────────
function About() {
  const TAGS = ["数据分析师", "未来商业领袖", "全球视野", "终身学习者", "Python 实践者", "金融 + AI"];
  return (
    <section id="about">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left – Ink */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-between px-12 lg:px-14 py-20"
          style={{ backgroundColor: INK }}
        >
          <div>
            <Label light>PERSONAL POSITIONING</Label>
            <div
              className="leading-[1.05] mt-10 mb-10 text-white"
              style={{
                fontSize: "clamp(40px, 4.5vw, 80px)",
                fontFamily: '"Inter","Noto Sans SC",system-ui',
                fontWeight: 200,
              }}
            >
              数据驱动
              <br />
              <span style={{ color: IKB }}>商业分析</span>
            </div>
            <p
              className="text-[18px] font-light leading-[1.8]"
              style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: '"Inter","Noto Sans SC",system-ui',
                maxWidth: "480px",
              }}
            >
              以数据分析为内核，以商业洞察为外延。跨越金融、期货、投资的多元实习背景，塑造全局视野。
            </p>
          </div>
          <div
            className="text-[12px] font-mono tracking-[0.22em] mt-12"
            style={{ color: "rgba(255,255,255,0.28)" }}
          >
            JIANGXI · DALIAN · SHANGHAI · DC
          </div>
        </motion.div>

        {/* Right – Paper */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-col justify-between px-12 lg:px-14 py-20"
          style={{ backgroundColor: PAPER }}
        >
          <div>
            <Label>TAGS &amp; IDENTITY</Label>
            <div className="flex flex-wrap gap-2 mt-8 mb-10">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="text-[14px] font-medium px-4 py-2"
                  style={{
                    border: "1px solid rgba(10,10,10,0.18)",
                    fontFamily: '"Inter","Noto Sans SC",system-ui',
                    color: INK,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="h-px mb-10" style={{ backgroundColor: "#D4D4D2" }} />
            <p
              className="text-[18px] font-light leading-[1.8]"
              style={{
                color: "rgba(10,10,10,0.72)",
                fontFamily: '"Inter","Noto Sans SC",system-ui',
              }}
            >
              我叫姚运祺，2026 年即将入学 Johns Hopkins 攻读商业分析与人工智能硕士。我热衷于用数据驱动的方式理解商业世界，从几内亚铝土矿到中国期货市场，从信用债分析到高净值客户服务——每一次实习都在拓宽我的分析维度。
            </p>
          </div>
          <div className="flex items-start gap-4 mt-12">
            <div className="w-1 h-14 flex-shrink-0" style={{ backgroundColor: IKB }} />
            <div>
              <p className="text-[14px] font-mono" style={{ color: "#737373" }}>
                yY2826126839@outlook.com
              </p>
              <p className="text-[14px] font-mono mt-0.5" style={{ color: "#737373" }}>
                18679932351
              </p>
              <p className="text-[12px] font-mono tracking-widest mt-2" style={{ color: "#D4D4D2" }}>
                02 / 08
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── 03 EDUCATION ──────────────────────────────────────────────────────────────
function Education() {
  const kpiRef = useRef<HTMLDivElement>(null);
  const [kpiVisible, setKpiVisible] = useState(false);
  useEffect(() => {
    const el = kpiRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setKpiVisible(true); },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const KPIS = [
    { label: "GPA", value: 3.84, display: "3.84", unit: "/5.00", note: "专业前 25%", accent: true },
    { label: "IELTS", value: 7.0, display: "7.0", unit: "", note: "Academic", accent: false },
    { label: "GMAT FE", value: 625, display: "625", unit: "", note: "≈ 700+ old scale", accent: false },
    { label: "Core Focus", value: null, display: "ML", unit: "& Analytics", note: "数据分析 · 机器学习", accent: false },
  ];

  return (
    <section id="education" style={{ backgroundColor: PAPER }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div
          className="flex items-baseline justify-between pb-8 mb-12"
          style={{ borderBottom: "1px solid #D4D4D2" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Label>ACADEMIC TIMELINE</Label>
            <h2
              className="leading-none mt-3"
              style={{
                fontSize: "clamp(36px, 4vw, 56px)",
                fontWeight: 200,
                letterSpacing: "-0.02em",
              }}
            >
              教育轨迹
            </h2>
          </motion.div>
          <span className="hidden md:block text-[12px] font-mono tracking-widest" style={{ color: "#D4D4D2" }}>
            03 / 08
          </span>
        </div>

        {/* Timeline */}
        <div className="relative pl-10 mb-16" style={{ borderLeft: "1px solid #D4D4D2" }}>
          {/* JHU */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-14 relative"
          >
            <div
              className="absolute w-3 h-3"
              style={{ left: "-2.65rem", top: "4px", backgroundColor: IKB }}
            />
            <div className="flex flex-col lg:flex-row lg:gap-14">
              <div className="w-28 flex-shrink-0 mb-3 lg:mb-0">
                <span className="text-[12px] font-mono" style={{ color: "#737373" }}>2026–27</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-[10px] font-mono font-medium px-2 py-0.5 text-white"
                    style={{ backgroundColor: IKB }}
                  >
                    MS
                  </span>
                  <span
                    className="text-[10px] font-mono font-medium px-2 py-0.5"
                    style={{ border: `1px solid ${IKB}`, color: IKB }}
                  >
                    JHU
                  </span>
                  <span
                    className="text-[10px] font-mono font-medium px-2 py-0.5 text-white"
                    style={{ backgroundColor: "#0A0A0A" }}
                  >
                    ADMITTED
                  </span>
                </div>
                <h3
                  className="font-light mb-1.5"
                  style={{
                    fontSize: "clamp(20px, 2.4vw, 34px)",
                    fontFamily: '"Inter","Noto Sans SC",system-ui',
                    fontWeight: 300,
                  }}
                >
                  约翰霍普金斯大学 · Carey 商学院
                </h3>
                <p
                  className="text-[17px] font-light mb-1.5"
                  style={{ color: "#737373", fontFamily: '"Inter","Noto Sans SC",system-ui' }}
                >
                  商业分析与人工智能 · 华盛顿 DC
                </p>
                <p className="text-[12px] font-mono" style={{ color: "#A0A0A0" }}>
                  聚焦数据分析、机器学习与商业决策
                </p>
              </div>
            </div>
          </motion.div>

          {/* DUFE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative"
          >
            <div
              className="absolute w-3 h-3"
              style={{
                left: "-2.65rem",
                top: "4px",
                backgroundColor: PAPER,
                border: "1px solid #D4D4D2",
              }}
            />
            <div className="flex flex-col lg:flex-row lg:gap-14">
              <div className="w-28 flex-shrink-0 mb-3 lg:mb-0">
                <span className="text-[12px] font-mono" style={{ color: "#737373" }}>2022–26</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-[10px] font-mono font-medium px-2 py-0.5"
                    style={{ border: "1px solid #D4D4D2", color: "#737373" }}
                  >
                    BS
                  </span>
                  <span
                    className="text-[10px] font-mono font-medium px-2 py-0.5"
                    style={{ border: "1px solid #D4D4D2", color: "#737373" }}
                  >
                    DUFE
                  </span>
                </div>
                <h3
                  className="font-light mb-1.5"
                  style={{
                    fontSize: "clamp(20px, 2.4vw, 34px)",
                    fontFamily: '"Inter","Noto Sans SC",system-ui',
                    fontWeight: 300,
                  }}
                >
                  东北财经大学 · 萨里国际学院
                </h3>
                <p
                  className="text-[17px] font-light mb-1.5"
                  style={{ color: "#737373", fontFamily: '"Inter","Noto Sans SC",system-ui' }}
                >
                  财务会计学 · 大连
                </p>
                <p className="text-[12px] font-mono" style={{ color: "#A0A0A0" }}>
                  GPA 3.84 / 5.00（专业前 25%）
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* KPI row */}
        <div
          ref={kpiRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-px"
          style={{ backgroundColor: "#D4D4D2", borderTop: "1px solid #D4D4D2" }}
        >
          {KPIS.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              className="px-8 py-10"
              style={{ backgroundColor: PAPER }}
            >
              <p className="text-[10px] font-mono tracking-[0.22em] mb-4" style={{ color: "#737373" }}>
                {k.label}
              </p>
              <p
                className="leading-none mb-2"
                style={{
                  fontSize: "clamp(28px, 3.5vw, 54px)",
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 200,
                  color: k.accent ? IKB : INK,
                }}
              >
                {k.display}
                {k.unit && (
                  <span
                    style={{ fontSize: "0.45em", color: "#737373", marginLeft: "4px" }}
                  >
                    {k.unit}
                  </span>
                )}
              </p>
              <p
                className="text-[14px] font-light"
                style={{ color: "#737373", fontFamily: '"Inter","Noto Sans SC",system-ui' }}
              >
                {k.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 04 EXPERIENCE ─────────────────────────────────────────────────────────────
function Experience() {
  const CARDS = [
    {
      kpi: "$500M",
      company: "申投投资",
      role: "项目经理助理",
      location: "深圳",
      period: "2026.01–04",
      highlights: [
        "主导几内亚铝土矿行业研究，独立完成 12+ 矿区全链条分析",
        "Python 海关数据模型推算竞品产量，偏差 < 15%",
        "跨国协作：俄罗斯及巴尔干 5 国政策环境扫描",
      ],
      tags: ["ALUMINA", "CROSS-BORDER", "PYTHON"],
    },
    {
      kpi: "85%+",
      company: "上海期货交易所",
      role: "商品二部 实习生",
      location: "上海",
      period: "2025.08–09",
      highlights: [
        "ARIMA 时间序列预测准确率 85%+",
        "深度参与能化期货高质量发展专项课题",
        "撰写《20号胶期货业务细则》修订草案",
      ],
      tags: ["ARIMA", "REGULATORY", "WIND"],
    },
    {
      kpi: "200+",
      company: "江西金控投资集团",
      role: "运营管理部 实习生",
      location: "南昌",
      period: "2024.07–08",
      highlights: [
        "撰写信用债一二级市场分析简报，梳理 200+ 只信用债数据",
        "系统梳理 6 大业务线投资布局与组织架构",
        "识别信息流断点 3 处并提出优化建议",
      ],
      tags: ["CREDIT BONDS", "OPTIMIZATION", "ANALYSIS"],
    },
    {
      kpi: "150+",
      company: "招商银行",
      role: "财富管理部 实习生",
      location: "上海",
      period: "2025.07–08",
      highlights: [
        "整理 150+ 条高净值客户资产配置数据",
        "识别 3 类潜在交叉销售机会",
        "参与 30+ 位客户回访，客户满意度环比提升",
      ],
      tags: ["HNWI", "CROSS-SELL", "CRM"],
    },
  ];

  return (
    <section id="experience" style={{ backgroundColor: LIGHT }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div
          className="flex items-baseline justify-between pb-8 mb-12"
          style={{ borderBottom: "1px solid #D4D4D2" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Label>FOUR INTERNSHIPS · 四段实习</Label>
            <h2
              className="leading-none mt-3"
              style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 200, letterSpacing: "-0.02em" }}
            >
              实习经历
            </h2>
          </motion.div>
          <span className="hidden md:block text-[11px] font-mono tracking-widest" style={{ color: "#D4D4D2" }}>
            04 / 08
          </span>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px"
          style={{ backgroundColor: "#D4D4D2" }}
        >
          {CARDS.map((card, i) => (
            <motion.div
              key={card.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="flex flex-col"
              style={{ backgroundColor: "#FFFFFF" }}
            >
              {/* IKB top stripe */}
              <div className="h-1 w-full" style={{ backgroundColor: IKB }} />

              <div className="p-8 flex flex-col flex-1">
                <div
                  className="leading-none mb-8"
                  style={{
                    fontSize: "clamp(40px, 4vw, 64px)",
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 200,
                    color: IKB,
                  }}
                >
                  {card.kpi}
                </div>

                <div className="pt-5 mb-5" style={{ borderTop: "1px solid #D4D4D2" }}>
                  <h3
                    className="font-medium mb-0.5 leading-snug"
                    style={{
                      fontSize: "clamp(16px, 1.4vw, 20px)",
                      fontFamily: '"Inter","Noto Sans SC",system-ui',
                      fontWeight: 500,
                    }}
                  >
                    {card.company}
                  </h3>
                  <p
                    className="text-[16px] mb-1"
                    style={{ color: "#737373", fontFamily: '"Inter","Noto Sans SC",system-ui' }}
                  >
                    {card.role}
                  </p>
                  <p className="text-[11px] font-mono" style={{ color: "#A0A0A0" }}>
                    {card.location} · {card.period}
                  </p>
                </div>

                <ul className="flex-1 space-y-2.5 mb-6">
                  {card.highlights.map((h, j) => (
                    <li key={j} className="flex gap-2 text-[15px] font-light leading-snug">
                      <span className="flex-shrink-0 mt-0.5" style={{ color: "#D4D4D2" }}>
                        —
                      </span>
                      <span
                        style={{
                          color: "rgba(10,10,10,0.65)",
                          fontFamily: '"Inter","Noto Sans SC",system-ui',
                        }}
                      >
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {card.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono font-medium tracking-wider px-2 py-1"
                      style={{ border: "1px solid #D4D4D2", color: "#737373" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 05 SKILLS ─────────────────────────────────────────────────────────────────
function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const TECHNICAL = [
    { name: "Python (Pandas / NumPy)", level: 90, accent: true },
    { name: "SQL", level: 85, accent: true },
    { name: "时间序列分析 (ARIMA)", level: 85, accent: true },
    { name: "Excel 高级 (Power Query)", level: 80, accent: true },
    { name: "Wind / iFinD", level: 75, accent: false },
    { name: "回归分析", level: 75, accent: false },
  ];
  const SOFT = [
    { name: "跨文化协作", level: 90, accent: false },
    { name: "行业研究", level: 85, accent: false },
    { name: "数据可视化", level: 85, accent: false },
    { name: "项目管理", level: 80, accent: false },
    { name: "英语沟通 (IELTS 7.0)", level: 80, accent: false },
    { name: "团队领导", level: 75, accent: false },
  ];

  return (
    <section id="skills" style={{ backgroundColor: PAPER }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div
          className="flex items-baseline justify-between pb-8 mb-12"
          style={{ borderBottom: "1px solid #D4D4D2" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Label>SKILLS &amp; COMPETENCIES</Label>
            <h2
              className="leading-none mt-3"
              style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 200, letterSpacing: "-0.02em" }}
            >
              技能矩阵
            </h2>
          </motion.div>
          <span className="hidden md:block text-[11px] font-mono tracking-widest" style={{ color: "#D4D4D2" }}>
            05 / 08
          </span>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[10px] font-mono tracking-[0.25em] mb-8 uppercase" style={{ color: "#737373" }}>
              Technical Skills
            </p>
            {TECHNICAL.map((s) => (
              <SkillBar key={s.name} name={s.name} level={s.level} accent={s.accent} visible={visible} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p className="text-[10px] font-mono tracking-[0.25em] mb-8 uppercase" style={{ color: "#737373" }}>
              Soft Skills
            </p>
            {SOFT.map((s) => (
              <SkillBar key={s.name} name={s.name} level={s.level} accent={false} visible={visible} />
            ))}
          </motion.div>
        </div>

        <div className="pt-10" style={{ borderTop: "1px solid #D4D4D2" }}>
          <p className="text-[10px] font-mono tracking-[0.25em] uppercase mb-5" style={{ color: "#737373" }}>
            Certifications &amp; Awards
          </p>
          <div className="flex flex-wrap gap-4">
            {[
              "全国计算机二级",
              "IMA 校园管理会计案例大赛 校级二等奖",
              "校级三优一红",
              "短跑队队长",
              "校团委干事",
            ].map((c) => (
              <span
                key={c}
                className="text-[15px] font-light pl-3 py-0.5"
                style={{
                  borderLeft: `2px solid ${IKB}`,
                  color: "rgba(10,10,10,0.65)",
                  fontFamily: '"Inter","Noto Sans SC",system-ui',
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 06 LIFE ───────────────────────────────────────────────────────────────────
function Life() {
  const PHOTOS = [
    {
      category: "摄影",
      tag: "NIKON Z fc",
      url: "/photos/9f9cca61828cd34343e5ddb252fc47a0.JPG",
      alt: "Photography — Nikon Z fc",
    },
    {
      category: "登山",
      tag: "OUTDOOR",
      url: "/photos/IDG_20251116_130546_454.JPG",
      alt: "Outdoor hiking adventure",
    },
    {
      category: "阅读",
      tag: "READING",
      url: "/photos/IMG_0018.JPG",
      alt: "Reading and studying",
    },
    {
      category: "探索",
      tag: "EXPLORATION",
      url: "/photos/IDG_20260125_180820_355.JPG",
      alt: "Urban exploration and travel",
    },
    {
      category: "社交",
      tag: "SOCIAL",
      url: "/photos/IMG_9918.JPG",
      alt: "Social gatherings",
    },
    {
      category: "创意",
      tag: "LIGHTROOM",
      url: "/photos/Rec709_20260517_003.JPG",
      alt: "Photography and creative work",
    },
  ];

  return (
    <section id="life" style={{ backgroundColor: LIGHT }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div
          className="flex items-baseline justify-between pb-8 mb-12"
          style={{ borderBottom: "1px solid #D4D4D2" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Label>BEYOND WORK · 爱好与探索</Label>
            <h2
              className="leading-none mt-3"
              style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 200, letterSpacing: "-0.02em" }}
            >
              生活维度
            </h2>
          </motion.div>
          <span className="hidden md:block text-[11px] font-mono tracking-widest" style={{ color: "#D4D4D2" }}>
            06 / 08
          </span>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ backgroundColor: "#D4D4D2" }}
        >
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.category + i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="relative overflow-hidden group"
              style={{ aspectRatio: "4/3", backgroundColor: "#E8E8E6" }}
            >
              <img
                src={photo.url}
                alt={photo.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-5 transition-all duration-300"
                style={{ backgroundColor: "rgba(0,0,0,0)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.52)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0)")
                }
              >
                <div className="translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[10px] font-mono tracking-[0.2em] block mb-1" style={{ color: "rgba(255,255,255,0.65)" }}>
                    {photo.tag}
                  </span>
                  <span
                    className="text-[20px] font-light text-white"
                    style={{ fontFamily: '"Inter","Noto Sans SC",system-ui' }}
                  >
                    {photo.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ── 07 PROJECTS ───────────────────────────────────────────────────────────────
const ICONS: Record<string, ReactNode> = {
  blog: <BookOpen size={18} />,
  data: <BarChart3 size={18} />,
  globe: <Globe size={18} />,
  contact: <MessageCircle size={18} />,
  trophy: <Trophy size={18} />,
  ai: <Sparkles size={18} />,
};

function Projects() {
  const [expanded, setExpanded] = useState<number | null>(null);

  const MODULES = [
    {
      name: "个人 Blog",
      icon: "blog",
      description:
        "分享数据分析见解、行业研究心得与留学经验。支持 Markdown 写作，可集成 GitHub Pages 或 Notion 发布。",
      accent: true,
    },
    {
      name: "数据作品集",
      icon: "data",
      description:
        "展示 Python 数据分析项目、Tableau 仪表板、机器学习模型。含交互式图表与案例研究。",
      accent: false,
    },
    {
      name: "全球足迹",
      icon: "globe",
      description:
        "互动地图展示求学与实习轨迹：江西 → 大连 → 上海 → 深圳 → 华盛顿 DC。可集成 Mapbox 实现。",
      accent: false,
    },
    {
      name: "联系与社交",
      icon: "contact",
      description:
        "集成 LinkedIn、GitHub、Email 等社交链接。可设计 Newsletter 订阅模块或联系表单。",
      accent: false,
    },
    {
      name: "成就墙",
      icon: "trophy",
      description:
        "IMA 案例大赛二等奖 · 校级三优一红 · 短跑队队长 · 校团委干事。可视化时间线展示成长里程碑。",
      accent: false,
    },
    {
      name: "AI 实验区",
      icon: "ai",
      description:
        "预留的创意自由区。可嵌入 AI Chatbot、动态数据可视化、生成式艺术作品或交互式简历。",
      accent: true,
    },
  ];

  return (
    <section id="projects" style={{ backgroundColor: PAPER }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div
          className="flex items-baseline justify-between pb-8 mb-12"
          style={{ borderBottom: "1px solid #D4D4D2" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Label>EXPANDABLE MODULES · 可扩展板块</Label>
            <h2
              className="leading-none mt-3"
              style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 200, letterSpacing: "-0.02em" }}
            >
              项目与愿景
            </h2>
          </motion.div>
          <span className="hidden md:block text-[11px] font-mono tracking-widest" style={{ color: "#D4D4D2" }}>
            07 / 08
          </span>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ backgroundColor: "#D4D4D2" }}
        >
          {MODULES.map((mod, i) => (
            <motion.button
              key={mod.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="text-left p-8 relative transition-colors duration-200"
              style={{
                backgroundColor: expanded === i ? "#F0F0EE" : "#FFFFFF",
              }}
              onMouseEnter={(e) => {
                if (expanded !== i)
                  (e.currentTarget as HTMLElement).style.backgroundColor = "#FAFAF8";
              }}
              onMouseLeave={(e) => {
                if (expanded !== i)
                  (e.currentTarget as HTMLElement).style.backgroundColor = "#FFFFFF";
              }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              {mod.accent && (
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ backgroundColor: IKB }}
                />
              )}

              <div
                className="mb-6 w-9 h-9 flex items-center justify-center transition-colors"
                style={{
                  border: mod.accent ? `1px solid ${IKB}` : "1px solid #D4D4D2",
                  color: mod.accent ? IKB : "#737373",
                }}
              >
                {ICONS[mod.icon]}
              </div>

              <h3
                className="font-medium mb-4"
                style={{
                  fontSize: "clamp(16px, 1.5vw, 20px)",
                  fontFamily: '"Inter","Noto Sans SC",system-ui',
                  fontWeight: 500,
                  color: INK,
                }}
              >
                {mod.name}
              </h3>

              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: expanded === i ? "200px" : "0px",
                  opacity: expanded === i ? 1 : 0,
                }}
              >
                <p
                  className="text-[16px] font-light leading-relaxed pb-2"
                  style={{
                    color: "rgba(10,10,10,0.6)",
                    fontFamily: '"Inter","Noto Sans SC",system-ui',
                  }}
                >
                  {mod.description}
                </p>
              </div>

              <p
                className="text-[10px] font-mono tracking-wider mt-4"
                style={{ color: expanded === i ? IKB : "#D4D4D2" }}
              >
                {expanded === i ? "COLLAPSE —" : "EXPAND +"}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 08 CLOSING ────────────────────────────────────────────────────────────────
function Closing() {
  const TAKEAWAYS = [
    {
      num: "01",
      title: "白 / 黑 / IKB 蓝 · 三色体系",
      description:
        "网站主色调：白色背景 + 黑色文字 + 克莱因蓝强调。拒绝渐变、阴影、圆角，保持瑞士风格直角纯色。",
      accent: false,
    },
    {
      num: "02",
      title: "网格系统 + 非对称布局",
      description:
        "12 列模块化网格，左对齐，大幅留白。Inter / Helvetica 无衬线字体，极致字号对比（≥ 8:1）。",
      accent: false,
    },
    {
      num: "03",
      title: "数据驱动 · 结果导向",
      description:
        "每一段经历都有量化指标支撑：$500M 项目、85%+ 预测准确率、200+ 债券分析。数字是最好的名片。",
      accent: true,
    },
  ];

  return (
    <section id="closing">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left – IKB */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex flex-col justify-between px-12 lg:px-14 py-20"
          style={{ backgroundColor: IKB }}
        >
          <div>
            <Label light>CONTACT · 联系方式</Label>
            <div
              className="leading-[1.05] text-white mt-14"
              style={{
                fontSize: "clamp(42px, 4.5vw, 80px)",
                fontFamily: "Inter, system-ui",
                fontWeight: 200,
                letterSpacing: "-0.02em",
              }}
            >
              Data drives
              <br />
              <em>decisions.</em>
            </div>
          </div>

          <div className="space-y-3 mt-12">
            <div
              className="flex items-center gap-3 text-[14px] font-mono"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              <Mail size={13} />
              yY2826126839@outlook.com
            </div>
            <div
              className="flex items-center gap-3 text-[14px] font-mono"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              <Phone size={13} />
              18679932351
            </div>
            <p
              className="text-[11px] font-mono tracking-[0.22em] mt-8"
              style={{ color: "rgba(255,255,255,0.22)" }}
            >
              姚运祺 · 2026
            </p>
          </div>
        </motion.div>

        {/* Right – Paper */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="flex flex-col justify-between px-12 lg:px-14 py-20"
          style={{ backgroundColor: PAPER }}
        >
          <div>
            <Label>TAKEAWAYS · 03 RULES</Label>
            <div className="mt-12 space-y-px" style={{ backgroundColor: "#D4D4D2" }}>
              {TAKEAWAYS.map((t, i) => (
                <motion.div
                  key={t.num}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="px-6 py-6"
                  style={{ backgroundColor: PAPER }}
                >
                  <div className="flex items-baseline gap-4 mb-2">
                    <span
                      className="text-[12px] font-mono font-medium"
                      style={{ color: t.accent ? IKB : "#D4D4D2" }}
                    >
                      {t.num}
                    </span>
                    <h4
                      className="text-[15px] font-medium"
                      style={{
                        fontFamily: '"Inter","Noto Sans SC",system-ui',
                        color: t.accent ? IKB : INK,
                      }}
                    >
                      {t.title}
                    </h4>
                  </div>
                  <p
                    className="text-[15px] font-light leading-relaxed pl-8"
                    style={{
                      color: "rgba(10,10,10,0.55)",
                      fontFamily: '"Inter","Noto Sans SC",system-ui',
                    }}
                  >
                    {t.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <p
            className="text-[10px] font-mono tracking-[0.22em] mt-10 text-right"
            style={{ color: "#D4D4D2" }}
          >
            08 / 08 · SWISS INTERNATIONAL STYLE
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const ids = ["hero", "about", "education", "experience", "skills", "life", "projects", "closing"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio >= 0.35) {
            setActive(e.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-background overflow-x-hidden">
      <Nav active={active} />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Life />
      <Projects />
      <Closing />
    </div>
  );
}
