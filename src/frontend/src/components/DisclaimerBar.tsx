import { AlertTriangle } from "lucide-react";

export default function DisclaimerBar() {
  return (
    <section
      style={{
        padding: "20px 24px",
        display: "flex",
        justifyContent: "center",
      }}
      data-ocid="disclaimer.panel"
    >
      <div
        style={{
          maxWidth: 900,
          width: "100%",
          background: "rgba(20,12,4,0.55)",
          border: "1px solid rgba(255,170,0,0.38)",
          borderRadius: 14,
          padding: "14px 22px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          boxShadow: "0 0 18px rgba(255,150,0,0.06)",
        }}
      >
        <AlertTriangle size={18} style={{ color: "#FFD700", flexShrink: 0 }} />
        <p
          style={{
            fontSize: "0.83rem",
            color: "#B8924A",
            lineHeight: 1.5,
          }}
        >
          <strong style={{ color: "#FFD700", marginRight: 4 }}>
            Disclaimer:
          </strong>
          This platform is for educational purposes only. Trading involves
          significant risk of loss. Past performance does not guarantee future
          results. Always consult a qualified financial advisor before
          investing.
        </p>
      </div>
    </section>
  );
}
