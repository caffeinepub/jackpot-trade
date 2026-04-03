import { BookOpen, X } from "lucide-react";

interface DashboardBannerProps {
  user: { name: string };
  onClose: () => void;
}

export default function DashboardBanner({
  user,
  onClose,
}: DashboardBannerProps) {
  const firstName = user.name.split(" ")[0];

  return (
    <div
      className="dashboard-banner"
      style={{
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        flexWrap: "wrap",
      }}
      data-ocid="dashboard.panel"
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #00C896, #1E2A47)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.85rem",
          fontWeight: 800,
          color: "#0B0F1A",
          flexShrink: 0,
        }}
      >
        {firstName.charAt(0).toUpperCase()}
      </div>

      <div style={{ flex: 1, minWidth: 200 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: "0.9rem",
            color: "#E6EAF0",
            marginBottom: 2,
          }}
        >
          Welcome back, <span style={{ color: "#00C896" }}>{firstName}!</span>{" "}
          👋
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "0.78rem", color: "#6B7A96" }}>
            Learning progress:
          </span>
          <div
            style={{
              flex: 1,
              minWidth: 100,
              maxWidth: 160,
              height: 5,
              background: "rgba(255,255,255,0.08)",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "0%",
                height: "100%",
                background: "linear-gradient(90deg, #00C896, #00E6A8)",
                borderRadius: 3,
              }}
            />
          </div>
          <span style={{ fontSize: "0.78rem", color: "#6B7A96" }}>
            0 / 5 modules
          </span>
        </div>
      </div>

      <button
        type="button"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "6px 14px",
          background: "rgba(0,200,150,0.12)",
          border: "1px solid rgba(0,200,150,0.3)",
          borderRadius: 9999,
          color: "#00C896",
          fontWeight: 600,
          fontSize: "0.8rem",
          cursor: "pointer",
          fontFamily: "inherit",
          letterSpacing: "0.05em",
          transition: "all 0.2s ease",
          flexShrink: 0,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background =
            "rgba(0,200,150,0.22)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background =
            "rgba(0,200,150,0.12)";
        }}
        onClick={() => {
          const el = document.getElementById("learn");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        data-ocid="dashboard.continue.button"
      >
        <BookOpen size={14} />
        Continue Learning
      </button>

      <button
        type="button"
        onClick={onClose}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#4A5568",
          padding: 4,
          flexShrink: 0,
        }}
        data-ocid="dashboard.close_button"
        aria-label="Dismiss banner"
      >
        <X size={16} />
      </button>
    </div>
  );
}
