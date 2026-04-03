export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "rgba(7,10,18,0.98)",
        borderTop: "1px solid rgba(0,200,150,0.1)",
        padding: "52px 24px 28px",
      }}
      data-ocid="footer.panel"
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Main row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 40,
            alignItems: "start",
            marginBottom: 40,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div style={{ maxWidth: 340 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #0E1626 60%, #1E2A47 100%)",
                  border: "1.5px solid #00C896",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 10px rgba(0,200,150,0.3)",
                }}
              >
                <span
                  style={{
                    fontWeight: 800,
                    fontSize: "0.9rem",
                    color: "#00C896",
                  }}
                >
                  JT
                </span>
              </div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: "1rem",
                  color: "#E6EAF0",
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                }}
              >
                Jackpot Trade
              </div>
            </div>
            <p
              style={{
                fontSize: "0.9rem",
                color: "#00C896",
                fontWeight: 600,
                letterSpacing: "0.06em",
                marginBottom: 10,
              }}
            >
              Learn Before You Earn
            </p>
            <p
              style={{
                fontSize: "0.82rem",
                color: "#4A5568",
                lineHeight: 1.6,
              }}
            >
              A trading education platform focused on discipline, consistency,
              and responsible market participation.
            </p>
          </div>

          {/* Nav links */}
          <nav
            style={{
              display: "flex",
              gap: 32,
              paddingTop: 4,
            }}
          >
            {[
              { label: "Home", id: "hero" },
              { label: "About", id: "about" },
              { label: "Learn", id: "learn" },
            ].map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => scrollTo(item.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.88rem",
                  color: "#6B7A96",
                  fontWeight: 500,
                  fontFamily: "inherit",
                  transition: "color 0.2s ease",
                  letterSpacing: "0.04em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#E6EAF0";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#6B7A96";
                }}
                data-ocid={`footer.${item.label.toLowerCase()}.link`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            paddingTop: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <p style={{ fontSize: "0.78rem", color: "#353F52" }}>
            © {year} Jackpot Trade. All rights reserved. · Educational purposes
            only.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "0.75rem",
                color: "#353F52",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#6B7A96";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#353F52";
              }}
            >
              Built with ❤️ using caffeine.ai
            </a>
            {/* Subtle admin link */}
            <a
              href="#/admin"
              style={{
                fontSize: "0.68rem",
                color: "#252D3E",
                textDecoration: "none",
                transition: "color 0.2s ease",
                letterSpacing: "0.05em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#4A5568";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#252D3E";
              }}
              data-ocid="footer.admin.link"
            >
              Admin
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
