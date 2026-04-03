import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onDone: () => void;
}

export default function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1800);
    const doneTimer = setTimeout(() => onDone(), 2400);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#0B0F1A",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        opacity: fading ? 0 : 1,
        transition: "opacity 0.6s ease",
        pointerEvents: fading ? "none" : "all",
      }}
    >
      {/* Logo mark */}
      <div
        className="pulse-glow"
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #0E1626 60%, #1E2A47 100%)",
          border: "2px solid #00C896",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "Satoshi, sans-serif",
            fontWeight: 800,
            fontSize: "2rem",
            color: "#00C896",
            letterSpacing: "-0.02em",
            textShadow: "0 0 16px rgba(0,200,150,0.8)",
          }}
        >
          JT
        </span>
      </div>

      <div
        style={{
          fontFamily: "Satoshi, sans-serif",
          fontWeight: 700,
          fontSize: "1.35rem",
          color: "#E6EAF0",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: "0.4rem",
        }}
      >
        Jackpot Trade
      </div>

      <div
        style={{
          fontFamily: "Satoshi, sans-serif",
          fontWeight: 400,
          fontSize: "0.85rem",
          color: "#A9B3C5",
          letterSpacing: "0.12em",
        }}
      >
        Learn Before You Earn
      </div>

      {/* Loading bar */}
      <div
        style={{
          marginTop: "2.5rem",
          width: 160,
          height: 3,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #00C896, #00E6A8)",
            borderRadius: 3,
            animation: "loadBar 1.8s ease-in-out forwards",
          }}
        />
      </div>

      <style>{`
        @keyframes loadBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
