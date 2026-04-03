import { CheckCircle2, Star } from "lucide-react";

const benefits = [
  "Real market analysis, not hypothetical setups",
  "Risk-first approach to every trade setup",
  "Learn at your own pace, free resources",
  "Community-driven knowledge sharing",
  "Transparent track record, no fake profits",
];

export default function EdgeSection() {
  return (
    <section
      id="edge"
      style={{
        padding: "100px 24px",
        background:
          "linear-gradient(180deg, transparent 0%, rgba(30,42,71,0.12) 50%, transparent 100%)",
        position: "relative",
        overflow: "hidden",
      }}
      data-ocid="edge.section"
    >
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,215,0,0.04) 0%, transparent 65%)",
          pointerEvents: "none",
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
        {/* Section label */}
        <div
          className="reveal"
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "4px 16px",
              background: "rgba(255,215,0,0.08)",
              border: "1px solid rgba(255,215,0,0.25)",
              borderRadius: 9999,
              fontSize: "0.75rem",
              color: "#FFD700",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Why Choose Us
          </span>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 800,
              color: "#E6EAF0",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            THE{" "}
            <span
              style={{
                color: "#00C896",
                textShadow: "0 0 20px rgba(0,200,150,0.4)",
              }}
            >
              JACKPOT TRADE
            </span>{" "}
            EDGE
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "center",
          }}
          className="edge-grid"
        >
          {/* Left — checklist */}
          <div className="reveal">
            <p
              style={{
                fontSize: "1rem",
                color: "#6B7A96",
                lineHeight: 1.6,
                marginBottom: 32,
              }}
            >
              We stand apart by focusing on what actually matters — your
              long-term success as a disciplined, informed trader.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {benefits.map((b, i) => (
                <div
                  key={b}
                  className={`reveal reveal-delay-${i + 1}`}
                  style={{ display: "flex", alignItems: "flex-start", gap: 12 }}
                >
                  <CheckCircle2
                    size={20}
                    style={{
                      color: "#00C896",
                      flexShrink: 0,
                      marginTop: 1,
                      filter: "drop-shadow(0 0 4px rgba(0,200,150,0.5))",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.95rem",
                      color: "#A9B3C5",
                      lineHeight: 1.5,
                    }}
                  >
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — featured card */}
          <div className="reveal reveal-delay-2">
            <div
              className="glass-card"
              style={{
                padding: "32px",
                position: "relative",
                overflow: "hidden",
                background:
                  "linear-gradient(135deg, rgba(14,22,38,0.9) 0%, rgba(30,42,71,0.5) 100%)",
              }}
              data-ocid="edge.featured.card"
            >
              {/* Shimmer glow top-right */}
              <div
                style={{
                  position: "absolute",
                  top: -30,
                  right: -30,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(0,200,150,0.15) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />

              {/* Badge */}
              <span
                style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  background: "rgba(255,215,0,0.12)",
                  border: "1px solid rgba(255,215,0,0.35)",
                  borderRadius: 9999,
                  fontSize: "0.68rem",
                  color: "#FFD700",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                }}
              >
                ★ Featured Course
              </span>

              <h3
                style={{
                  fontWeight: 800,
                  fontSize: "1.35rem",
                  color: "#E6EAF0",
                  lineHeight: 1.25,
                  marginBottom: 12,
                }}
              >
                Complete Options Trading Masterclass
              </h3>

              <p
                style={{
                  fontSize: "0.88rem",
                  color: "#6B7A96",
                  lineHeight: 1.65,
                  marginBottom: 22,
                }}
              >
                From zero to confident options trader. Master calls, puts,
                spreads, and advanced strategies with real market examples and
                live chart walkthroughs.
              </p>

              {/* Stars */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  marginBottom: 22,
                }}
              >
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={16}
                    fill="#FFD700"
                    style={{ color: "#FFD700" }}
                  />
                ))}
                <span
                  style={{
                    fontSize: "0.8rem",
                    color: "#A9B3C5",
                    marginLeft: 6,
                  }}
                >
                  5.0 · 2,400 students
                </span>
              </div>

              {/* Meta */}
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  marginBottom: 26,
                  flexWrap: "wrap",
                }}
              >
                {["12 Modules", "6+ Hours", "Free Access"].map((m) => (
                  <span
                    key={m}
                    style={{
                      fontSize: "0.78rem",
                      color: "#A9B3C5",
                      padding: "3px 10px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 6,
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn-neon"
                style={{ width: "100%", textAlign: "center" }}
                data-ocid="edge.course.button"
              >
                VIEW COURSE →
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .edge-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
