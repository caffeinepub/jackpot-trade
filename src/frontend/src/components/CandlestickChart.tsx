import { useEffect, useRef } from "react";

interface Candle {
  open: number;
  close: number;
  high: number;
  low: number;
  x: number;
}

export default function CandlestickChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const CANDLE_W = 16;
    const CANDLE_GAP = 8;
    const CANDLE_STEP = CANDLE_W + CANDLE_GAP;
    const PADDING = { top: 30, bottom: 30, left: 14, right: 14 };
    let offset = 0;

    const candles: Candle[] = [];
    let lastClose = 160;

    const addCandle = (x: number) => {
      const move = (Math.random() - 0.48) * 22;
      const open = lastClose;
      const close = Math.max(40, Math.min(320, open + move));
      const wickUp = Math.random() * 12;
      const wickDown = Math.random() * 12;
      const high = Math.max(open, close) + wickUp;
      const low = Math.min(open, close) - wickDown;
      lastClose = close;
      candles.push({ open, close, high, low, x });
    };

    // Pre-fill candles
    const initCount = 28;
    for (let i = 0; i < initCount; i++) {
      addCandle(i * CANDLE_STEP);
    }

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      const chartH = H - PADDING.top - PADDING.bottom;
      const chartW = W - PADDING.left - PADDING.right;

      ctx.clearRect(0, 0, W, H);

      // Grid background
      ctx.fillStyle = "rgba(14,22,38,0.0)";
      ctx.fillRect(0, 0, W, H);

      // Grid lines
      const gridLines = 6;
      for (let i = 0; i <= gridLines; i++) {
        const y = PADDING.top + (chartH / gridLines) * i;
        ctx.beginPath();
        ctx.moveTo(PADDING.left, y);
        ctx.lineTo(W - PADDING.right, y);
        ctx.strokeStyle = "rgba(255,255,255,0.04)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const gridCols = 8;
      for (let i = 0; i <= gridCols; i++) {
        const x = PADDING.left + (chartW / gridCols) * i;
        ctx.beginPath();
        ctx.moveTo(x, PADDING.top);
        ctx.lineTo(x, H - PADDING.bottom);
        ctx.strokeStyle = "rgba(255,255,255,0.04)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Get visible candles
      const visible = candles.filter(
        (c) => c.x - offset > -CANDLE_STEP && c.x - offset < W + CANDLE_STEP,
      );

      if (visible.length === 0) return;

      // Scale
      const allHigh = Math.max(...visible.map((c) => c.high));
      const allLow = Math.min(...visible.map((c) => c.low));
      const priceRange = allHigh - allLow || 1;

      const toY = (price: number) =>
        PADDING.top + chartH - ((price - allLow) / priceRange) * chartH;

      for (const c of visible) {
        const cx = PADDING.left + c.x - offset;
        const isGreen = c.close >= c.open;
        const bodyColor = isGreen ? "#00C896" : "#FF4B6A";
        const glowColor = isGreen
          ? "rgba(0,200,150,0.5)"
          : "rgba(255,75,106,0.5)";

        const bodyTop = toY(Math.max(c.open, c.close));
        const bodyBot = toY(Math.min(c.open, c.close));
        const bodyH = Math.max(bodyBot - bodyTop, 2);

        // Glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = glowColor;

        // Wick
        ctx.beginPath();
        ctx.moveTo(cx + CANDLE_W / 2, toY(c.high));
        ctx.lineTo(cx + CANDLE_W / 2, toY(c.low));
        ctx.strokeStyle = bodyColor;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Body
        ctx.fillStyle = bodyColor;
        ctx.fillRect(cx, bodyTop, CANDLE_W, bodyH);

        ctx.shadowBlur = 0;
      }

      // Advance offset
      offset += 0.6;

      // When first candle is off-screen left, remove it and add new one
      if (candles.length > 0 && candles[0].x - offset < -CANDLE_STEP * 2) {
        candles.shift();
      }

      // Add new candle when needed
      const lastCandle = candles[candles.length - 1];
      if (
        lastCandle &&
        lastCandle.x - offset < W - PADDING.right - CANDLE_STEP
      ) {
        addCandle(lastCandle.x + CANDLE_STEP);
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 16,
        overflow: "hidden",
        background: "rgba(10,16,30,0.85)",
        border: "1px solid rgba(0,200,150,0.2)",
        boxShadow: "0 0 32px rgba(0,200,150,0.08), 0 8px 40px rgba(0,0,0,0.5)",
      }}
    >
      {/* Label chips */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 12,
          display: "flex",
          gap: 8,
          zIndex: 2,
        }}
      >
        <span
          style={{
            background: "rgba(0,200,150,0.15)",
            border: "1px solid rgba(0,200,150,0.35)",
            borderRadius: 6,
            padding: "2px 8px",
            fontSize: "0.7rem",
            color: "#00C896",
            fontWeight: 600,
            letterSpacing: "0.05em",
          }}
        >
          LIVE CHART
        </span>
        <span
          style={{
            background: "rgba(255,215,0,0.1)",
            border: "1px solid rgba(255,215,0,0.3)",
            borderRadius: 6,
            padding: "2px 8px",
            fontSize: "0.7rem",
            color: "#FFD700",
            fontWeight: 600,
            letterSpacing: "0.05em",
          }}
        >
          DEMO
        </span>
      </div>

      {/* Price indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          right: 12,
          fontSize: "0.72rem",
          color: "rgba(169,179,197,0.7)",
          fontWeight: 500,
          zIndex: 2,
        }}
      >
        Jackpot Trade · Educational Demo
      </div>

      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
