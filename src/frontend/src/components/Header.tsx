import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface HeaderProps {
  user: { name: string } | null;
  onLoginClick: () => void;
}

export default function Header({ user, onLoginClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? "10px 24px" : "18px 24px",
        transition: "padding 0.35s ease",
        display: "flex",
        justifyContent: "center",
      }}
      data-ocid="header.panel"
    >
      <div
        className={`header-pill ${scrolled ? "scrolled" : ""}`}
        style={{
          width: "min(82%, 1100px)",
          padding: scrolled ? "10px 24px" : "14px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "padding 0.35s ease",
        }}
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
          data-ocid="header.link"
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0E1626 60%, #1E2A47 100%)",
              border: "1.5px solid #00C896",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 10px rgba(0,200,150,0.35)",
            }}
          >
            <span
              style={{
                fontWeight: 800,
                fontSize: "0.9rem",
                color: "#00C896",
                letterSpacing: "-0.02em",
              }}
            >
              JT
            </span>
          </div>
          <div style={{ lineHeight: 1.1 }}>
            <div
              style={{
                fontWeight: 800,
                fontSize: "1rem",
                color: "#E6EAF0",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              <span
                style={{
                  color: "#00C896",
                  textShadow: "0 0 12px rgba(0,200,150,0.6)",
                }}
              >
                J
              </span>
              ACKPOT
            </div>
            <div
              style={{
                fontWeight: 600,
                fontSize: "0.65rem",
                color: "#A9B3C5",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              TRADE
            </div>
          </div>
        </button>

        {/* Center nav — desktop */}
        <nav
          style={{ display: "flex", gap: 32, alignItems: "center" }}
          className="hidden md:flex"
        >
          {["Home", "About", "Learn"].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() =>
                scrollTo(item === "Home" ? "hero" : item.toLowerCase())
              }
              className="nav-link"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
              data-ocid={`header.${item.toLowerCase()}.link`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {user ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                background: "rgba(0,200,150,0.1)",
                border: "1px solid rgba(0,200,150,0.3)",
                borderRadius: 9999,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #00C896, #1E2A47)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#0B0F1A",
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "#E6EAF0",
                  maxWidth: 90,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {user.name.split(" ")[0]}
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onLoginClick}
              style={{
                background: "transparent",
                border: "1.5px solid rgba(0,200,150,0.5)",
                borderRadius: 9999,
                padding: "7px 18px",
                color: "#00C896",
                fontWeight: 600,
                fontSize: "0.85rem",
                letterSpacing: "0.07em",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(0,200,150,0.1)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 14px rgba(0,200,150,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "transparent";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
              data-ocid="header.login.button"
            >
              LOGIN
            </button>
          )}

          {/* Hamburger — mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex md:hidden"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
              color: "#E6EAF0",
            }}
            data-ocid="header.hamburger.button"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% - 8px)",
            left: "50%",
            transform: "translateX(-50%)",
            width: "min(82%, 420px)",
            background: "rgba(11,15,26,0.97)",
            border: "1px solid rgba(0,200,150,0.2)",
            borderRadius: 16,
            backdropFilter: "blur(16px)",
            padding: "12px 0",
            display: "flex",
            flexDirection: "column",
          }}
          data-ocid="header.dropdown_menu"
        >
          {["Home", "About", "Learn"].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() =>
                scrollTo(item === "Home" ? "hero" : item.toLowerCase())
              }
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "12px 24px",
                color: "#A9B3C5",
                fontWeight: 500,
                fontSize: "0.95rem",
                letterSpacing: "0.05em",
                textAlign: "left",
                fontFamily: "inherit",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#E6EAF0";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#A9B3C5";
              }}
              data-ocid={`header.mobile.${item.toLowerCase()}.link`}
            >
              {item}
            </button>
          ))}
          {!user && (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onLoginClick();
              }}
              className="btn-neon"
              style={{ margin: "8px 16px 4px", textAlign: "center" }}
              data-ocid="header.mobile.login.button"
            >
              LOGIN
            </button>
          )}
        </div>
      )}
    </header>
  );
}
