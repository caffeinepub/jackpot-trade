import { BarChart2, Users, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface StatCardProps {
  icon: React.ReactNode;
  target: number;
  label: string;
  delay: number;
  active: boolean;
}

function StatCard({ icon, target, label, delay, active }: StatCardProps) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;

    const duration = 1800;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <div
      className="glass-card stat-card"
      style={{
        flex: "1 1 220px",
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        transition: `all 0.3s ease ${delay}ms`,
      }}
      data-ocid="stats.card"
    >
      <div
        className="stat-icon"
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          background: "rgba(0,200,150,0.12)",
          border: "1px solid rgba(0,200,150,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
          color: "#00C896",
          transition: "filter 0.3s ease",
        }}
      >
        {icon}
      </div>
      <div
        style={{
          fontSize: "2.2rem",
          fontWeight: 800,
          color: "#00C896",
          lineHeight: 1,
          marginBottom: 6,
          textShadow: "0 0 20px rgba(0,200,150,0.4)",
        }}
      >
        {target >= 100000
          ? `${Math.floor(count / 1000)}K+`
          : target >= 10000
            ? `${(count / 1000).toFixed(1)}K+`
            : `${count}+`}
      </div>
      <div
        style={{
          fontSize: "0.88rem",
          color: "#A9B3C5",
          fontWeight: 500,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      icon: <Users size={24} />,
      target: 10000,
      label: "Traders Learning",
      delay: 0,
    },
    {
      icon: <BarChart2 size={24} />,
      target: 150000,
      label: "Trades Analyzed",
      delay: 120,
    },
    {
      icon: <Zap size={24} />,
      target: 500,
      label: "Daily Active Learners",
      delay: 240,
    },
  ];

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "80px 24px",
        maxWidth: 1100,
        margin: "0 auto",
      }}
      data-ocid="stats.section"
    >
      <div
        className="reveal"
        style={{
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {stats.map((s) => (
          <StatCard key={s.label} {...s} active={active} />
        ))}
      </div>
    </section>
  );
}
