import { AlertTriangle, BookOpen, Target, TrendingUp } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        padding: "100px 24px",
        maxWidth: 1100,
        margin: "0 auto",
        position: "relative",
      }}
      data-ocid="about.section"
    >
      {/* Section label */}
      <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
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
          About Us
        </span>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
            fontWeight: 800,
            color: "#E6EAF0",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          What is{" "}
          <span
            style={{
              color: "#00C896",
              textShadow: "0 0 20px rgba(0,200,150,0.4)",
            }}
          >
            Jackpot Trade
          </span>
          ?
        </h2>
      </div>

      {/* Content grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          marginBottom: 40,
        }}
        className="about-grid"
      >
        {/* Left text block */}
        <div className="reveal">
          <p
            style={{
              fontSize: "1.02rem",
              color: "#A9B3C5",
              lineHeight: 1.75,
              marginBottom: 20,
            }}
          >
            Jackpot Trade is a trading education platform built to share
            knowledge, strategies, and personal market analysis. We believe
            every trader deserves access to the same quality of education that
            professional traders rely on.
          </p>
          <p
            style={{
              fontSize: "1.02rem",
              color: "#A9B3C5",
              lineHeight: 1.75,
            }}
          >
            Our focus is on{" "}
            <strong style={{ color: "#E6EAF0" }}>learning</strong>,{" "}
            <strong style={{ color: "#E6EAF0" }}>discipline</strong>, and{" "}
            <strong style={{ color: "#E6EAF0" }}>consistency</strong> — the
            three pillars of every successful trader. We never promise quick
            riches; we teach the process.
          </p>
        </div>

        {/* Right — pillars */}
        <div
          className="reveal reveal-delay-2"
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          {[
            {
              icon: <BookOpen size={20} />,
              title: "Education First",
              desc: "Comprehensive resources for beginners and advanced traders.",
            },
            {
              icon: <Target size={20} />,
              title: "Discipline & Process",
              desc: "Build systematic habits that compound over time.",
            },
            {
              icon: <TrendingUp size={20} />,
              title: "Real Analysis",
              desc: "Practical market insights based on actual chart reading.",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                display: "flex",
                gap: 14,
                padding: "16px 18px",
                background: "rgba(14,22,38,0.6)",
                border: "1px solid rgba(0,200,150,0.12)",
                borderRadius: 12,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  color: "#00C896",
                  marginTop: 1,
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    color: "#E6EAF0",
                    fontSize: "0.95rem",
                    marginBottom: 3,
                  }}
                >
                  {item.title}
                </div>
                <div style={{ fontSize: "0.85rem", color: "#6B7A96" }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer box */}
      <div
        className="reveal"
        style={{
          background: "rgba(20, 12, 4, 0.6)",
          border: "1px solid rgba(255, 170, 0, 0.4)",
          borderRadius: 14,
          padding: "22px 24px",
          display: "flex",
          gap: 16,
          alignItems: "flex-start",
          boxShadow: "0 0 20px rgba(255,150,0,0.08)",
        }}
        data-ocid="about.disclaimer.panel"
      >
        <AlertTriangle
          size={22}
          style={{ color: "#FFD700", flexShrink: 0, marginTop: 1 }}
        />
        <div>
          <div
            style={{
              fontWeight: 700,
              color: "#FFD700",
              fontSize: "0.95rem",
              marginBottom: 6,
              letterSpacing: "0.04em",
            }}
          >
            Important Disclaimer
          </div>
          <p
            style={{ fontSize: "0.88rem", color: "#C4A85A", lineHeight: 1.65 }}
          >
            This is not financial advice. All content is based on personal
            analysis and is for educational purposes only. Trading involves
            significant risk of loss. Past performance does not guarantee future
            results. Please do your own research before making any investment
            decisions.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
