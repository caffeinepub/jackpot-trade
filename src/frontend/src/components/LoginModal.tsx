import { Mail, Phone, User, X } from "lucide-react";
import { useState } from "react";

interface LoginModalProps {
  onClose: () => void;
  onLogin: (user: { name: string; email: string; phone: string }) => void;
}

export default function LoginModal({ onClose, onLogin }: LoginModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(email))
      e.email = "Valid Gmail/email required";
    if (!phone.trim() || !/^[0-9+\-\s]{7,15}$/.test(phone))
      e.phone = "Valid phone number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const u = { name: name.trim(), email: email.trim(), phone: phone.trim() };
    localStorage.setItem("jt_user", JSON.stringify(u));
    onLogin(u);
    onClose();
  };

  return (
    <>
      {/* Overlay backdrop */}
      <div
        className="modal-overlay"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
        data-ocid="login.modal"
      >
        <div
          style={{
            background: "linear-gradient(135deg, #0E1626 0%, #111D30 100%)",
            border: "1px solid rgba(0,200,150,0.25)",
            borderRadius: 20,
            padding: "36px 32px",
            width: "min(100%, 440px)",
            position: "relative",
            boxShadow:
              "0 0 40px rgba(0,200,150,0.1), 0 24px 60px rgba(0,0,0,0.6)",
            zIndex: 201,
          }}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "50%",
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#A9B3C5",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(255,255,255,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(255,255,255,0.06)";
            }}
            data-ocid="login.close_button"
          >
            <X size={15} />
          </button>

          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, #0E1626 60%, #1E2A47 100%)",
                border: "2px solid #00C896",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 14px",
                boxShadow: "0 0 18px rgba(0,200,150,0.4)",
              }}
            >
              <span
                style={{
                  fontWeight: 800,
                  fontSize: "1.2rem",
                  color: "#00C896",
                }}
              >
                JT
              </span>
            </div>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "1.5rem",
                color: "#E6EAF0",
                marginBottom: 4,
                letterSpacing: "-0.01em",
              }}
            >
              Join Jackpot Trade
            </h2>
            <p style={{ fontSize: "0.85rem", color: "#6B7A96" }}>
              Free access to all learning resources
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* Full Name */}
            <div style={{ marginBottom: 18 }}>
              <label
                htmlFor="jt-name"
                style={{
                  display: "block",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#A9B3C5",
                  marginBottom: 6,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Full Name
              </label>
              <div style={{ position: "relative" }}>
                <User
                  size={15}
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6B7A96",
                    pointerEvents: "none",
                  }}
                />
                <input
                  id="jt-name"
                  type="text"
                  className="dark-input"
                  style={{ paddingLeft: 36 }}
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-ocid="login.name.input"
                />
              </div>
              {errors.name && (
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "#FF6B8A",
                    marginTop: 4,
                  }}
                  data-ocid="login.name.error_state"
                >
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div style={{ marginBottom: 18 }}>
              <label
                htmlFor="jt-email"
                style={{
                  display: "block",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#A9B3C5",
                  marginBottom: 6,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Gmail / Email
              </label>
              <div style={{ position: "relative" }}>
                <Mail
                  size={15}
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6B7A96",
                    pointerEvents: "none",
                  }}
                />
                <input
                  id="jt-email"
                  type="email"
                  className="dark-input"
                  style={{ paddingLeft: 36 }}
                  placeholder="you@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-ocid="login.email.input"
                />
              </div>
              {errors.email && (
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "#FF6B8A",
                    marginTop: 4,
                  }}
                  data-ocid="login.email.error_state"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div style={{ marginBottom: 26 }}>
              <label
                htmlFor="jt-phone"
                style={{
                  display: "block",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#A9B3C5",
                  marginBottom: 6,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Phone Number
              </label>
              <div style={{ position: "relative" }}>
                <Phone
                  size={15}
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6B7A96",
                    pointerEvents: "none",
                  }}
                />
                <input
                  id="jt-phone"
                  type="tel"
                  className="dark-input"
                  style={{ paddingLeft: 36 }}
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  data-ocid="login.phone.input"
                />
              </div>
              {errors.phone && (
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "#FF6B8A",
                    marginTop: 4,
                  }}
                  data-ocid="login.phone.error_state"
                >
                  {errors.phone}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn-neon"
              style={{
                width: "100%",
                textAlign: "center",
                fontSize: "0.95rem",
              }}
              data-ocid="login.submit_button"
            >
              GET STARTED →
            </button>
          </form>

          <p
            style={{
              fontSize: "0.75rem",
              color: "#4A5568",
              textAlign: "center",
              marginTop: 16,
              lineHeight: 1.5,
            }}
          >
            By joining, you agree that this platform is for educational purposes
            only. No financial advice is provided.
          </p>
        </div>

        {/* Click outside to close */}
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "transparent",
            border: "none",
            cursor: "default",
            zIndex: 200,
          }}
        />
      </div>
    </>
  );
}
