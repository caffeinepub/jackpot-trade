import {
  BarChart2,
  BookOpen,
  Brain,
  Shield,
  Target,
  TrendingUp,
} from "lucide-react";

const courses = [
  {
    icon: <BarChart2 size={24} />,
    title: "Options Trading Basics",
    description:
      "Learn the fundamentals of options contracts, calls, puts, and premium pricing strategies.",
    tag: "Beginner",
  },
  {
    icon: <Shield size={24} />,
    title: "Risk Management",
    description:
      "Protect your capital with proven position sizing, stop-loss strategies, and portfolio hedging.",
    tag: "Essential",
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Chart Analysis",
    description:
      "Read candlestick patterns, identify support/resistance levels, and master technical indicators.",
    tag: "Intermediate",
  },
  {
    icon: <Target size={24} />,
    title: "Strategy Building",
    description:
      "Develop systematic trading plans with entry/exit rules, backtesting, and performance tracking.",
    tag: "Advanced",
  },
  {
    icon: <Brain size={24} />,
    title: "Trading Psychology",
    description:
      "Master emotional discipline, overcome fear and greed, and build the mindset of a consistent trader.",
    tag: "Mindset",
  },
  {
    icon: <BookOpen size={24} />,
    title: "Market Fundamentals",
    description:
      "Understand macroeconomic indicators, earnings cycles, and how global events move markets.",
    tag: "Foundation",
  },
];

const tagColors: Record<string, string> = {
  Beginner: "#00C896",
  Essential: "#FFD700",
  Intermediate: "#4FA8FF",
  Advanced: "#FF6B8A",
  Mindset: "#C47BFF",
  Foundation: "#78C8FF",
};

export default function LearnSection() {
  return (
    <section
      id="learn"
      style={{
        padding: "100px 24px",
        position: "relative",
        overflow: "hidden",
      }}
      data-ocid="learn.section"
    >
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,200,150,0.05) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          className="reveal"
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "4px 16px",
              background: "rgba(0,200,150,0.1)",
              border: "1px solid rgba(0,200,150,0.25)",
              borderRadius: 9999,
              fontSize: "0.75rem",
              color: "#00C896",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Curriculum
          </span>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 800,
              color: "#E6EAF0",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}
          >
            Master the{" "}
            <span
              style={{
                color: "#00C896",
                textShadow: "0 0 20px rgba(0,200,150,0.4)",
              }}
            >
              Markets
            </span>
          </h2>
          <p
            style={{
              fontSize: "0.97rem",
              color: "#6B7A96",
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Six structured modules — from trading foundations to advanced
            strategy execution.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 22,
          }}
          className="learn-grid"
        >
          {courses.map((course, i) => (
            <div
              key={course.title}
              className={`glass-card learn-card reveal reveal-delay-${(i % 3) + 1}`}
              style={{ padding: "24px", cursor: "pointer" }}
              data-ocid={`learn.item.${i + 1}`}
            >
              {/* Icon + tag row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    background: "rgba(0,200,150,0.1)",
                    border: "1px solid rgba(0,200,150,0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#00C896",
                  }}
                >
                  {course.icon}
                </div>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "3px 10px",
                    borderRadius: 9999,
                    background: `${tagColors[course.tag]}18`,
                    border: `1px solid ${tagColors[course.tag]}44`,
                    color: tagColors[course.tag],
                  }}
                >
                  {course.tag}
                </span>
              </div>

              <h3
                style={{
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  color: "#E6EAF0",
                  marginBottom: 8,
                  lineHeight: 1.3,
                }}
              >
                {course.title}
              </h3>

              <p
                style={{
                  fontSize: "0.86rem",
                  color: "#6B7A96",
                  lineHeight: 1.65,
                  marginBottom: 18,
                }}
              >
                {course.description}
              </p>

              <button
                type="button"
                style={{
                  background: "none",
                  border: "none",
                  color: "#00C896",
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  letterSpacing: "0.08em",
                  cursor: "pointer",
                  padding: 0,
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
                data-ocid={`learn.${i + 1}.button`}
              >
                LEARN MORE →
              </button>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .learn-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .learn-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
