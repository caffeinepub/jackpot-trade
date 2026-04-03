import CandlestickChart from "./CandlestickChart";
import ParticleBackground from "./ParticleBackground";

interface HeroSectionProps {
  onLoginClick: () => void;
}

export default function HeroSection({
  onLoginClick: _onLoginClick,
}: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 100,
        paddingBottom: 60,
        background:
          "linear-gradient(160deg, #070A12 0%, #0B1020 55%, #070A12 100%)",
      }}
    >
      {/* Particle background */}
      <ParticleBackground />

      {/* Radial glow blobs */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,200,150,0.06) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "30%",
          right: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,215,0,0.04) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
        className="hero-grid"
      >
        {/* Left — Text */}
        <div className="reveal" style={{ maxWidth: 580 }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 14px",
              background: "rgba(0,200,150,0.1)",
              border: "1px solid rgba(0,200,150,0.3)",
              borderRadius: 9999,
              marginBottom: 28,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#00C896",
                boxShadow: "0 0 6px #00C896",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "#00C896",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Trading Education Platform
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 12,
              fontSize: "clamp(2.4rem, 5vw, 3.6rem)",
              letterSpacing: "-0.025em",
            }}
          >
            <span style={{ color: "#E6EAF0", display: "block" }}>
              UNLOCK YOUR
            </span>
            <span
              style={{
                color: "#00C896",
                textShadow: "0 0 30px rgba(0,200,150,0.45)",
                display: "block",
              }}
            >
              TRADING POTENTIAL
            </span>
          </h1>

          <p
            style={{
              fontSize: "1.1rem",
              fontWeight: 500,
              color: "#A9B3C5",
              marginBottom: 8,
              lineHeight: 1.5,
            }}
          >
            Learn Smart. Trade Smart. Build Your Jackpot.
          </p>

          <p
            style={{
              fontSize: "0.95rem",
              color: "#6B7A96",
              marginBottom: 36,
              lineHeight: 1.6,
              maxWidth: 460,
            }}
          >
            Master trading with disciplined strategies, real analysis, and risk
            management. Build consistent habits — not gambles.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn-neon"
              onClick={() => scrollTo("learn")}
              data-ocid="hero.primary_button"
            >
              START LEARNING
            </button>
            <button
              type="button"
              className="btn-gold"
              onClick={() => scrollTo("edge")}
              data-ocid="hero.secondary_button"
            >
              VIEW STRATEGIES
            </button>
          </div>

          {/* Stats strip below CTAs */}
          <div
            style={{
              display: "flex",
              gap: 28,
              marginTop: 44,
              flexWrap: "wrap",
            }}
          >
            {[
              { value: "10K+", label: "Active Traders" },
              { value: "150K+", label: "Trades Analyzed" },
              { value: "500+", label: "Daily Learners" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 800,
                    color: "#00C896",
                    lineHeight: 1.1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "#6B7A96",
                    marginTop: 2,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Chart */}
        <div
          className="reveal reveal-delay-2"
          style={{ height: "clamp(260px, 40vw, 420px)" }}
        >
          <CandlestickChart />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
