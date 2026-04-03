import { CheckCircle, Mail, Phone, User, X } from "lucide-react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

interface RegistrationModalProps {
  onClose: () => void;
  onRegister: (user: { name: string; email: string; phone: string }) => void;
}

export default function RegistrationModal({
  onClose,
  onRegister,
}: RegistrationModalProps) {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [backendError, setBackendError] = useState("");
  const [success, setSuccess] = useState(false);
  const [registeredUser, setRegisteredUser] = useState<{
    name: string;
    email: string;
    phone: string;
  } | null>(null);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    const cleanMobile = mobile.trim().replace(/\s+/g, "");
    if (!/^[6-9][0-9]{9}$/.test(cleanMobile)) {
      e.mobile = "Please enter a valid Indian mobile number";
    }
    if (email.trim() && !/^[^@]+@[^@]+\.[^@]+$/.test(email.trim())) {
      e.email = "Please enter a valid email address";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBackendError("");
    if (!validate()) return;
    if (!actor) {
      setBackendError("Connection error. Please try again.");
      return;
    }

    setLoading(true);
    try {
      const cleanMobile = mobile.trim().replace(/\s+/g, "");
      const cleanEmail = email.trim() || null;
      const result = await actor.registerUser(
        name.trim(),
        cleanMobile,
        cleanEmail,
      );

      if (result.__kind__ === "err") {
        setBackendError(result.err);
      } else {
        const u = {
          name: result.ok.fullName,
          email: result.ok.email ?? "",
          phone: result.ok.mobile,
        };
        setRegisteredUser(u);
        setSuccess(true);
        setTimeout(() => {
          onRegister(u);
          onClose();
        }, 2200);
      }
    } catch (_err) {
      setBackendError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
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
        data-ocid="registration.modal"
      >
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
          {/* Close button */}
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
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = "rgba(255,255,255,0.12)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = "rgba(255,255,255,0.06)";
            }}
            data-ocid="registration.close_button"
          >
            <X size={15} />
          </button>

          {success && registeredUser ? (
            /* Success state */
            <div
              style={{ textAlign: "center", padding: "24px 0" }}
              data-ocid="registration.success_state"
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "rgba(0,200,150,0.15)",
                  border: "2px solid #00C896",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 18px",
                  boxShadow: "0 0 24px rgba(0,200,150,0.4)",
                }}
              >
                <CheckCircle size={28} color="#00C896" />
              </div>
              <h2
                style={{
                  fontWeight: 800,
                  fontSize: "1.4rem",
                  color: "#E6EAF0",
                  marginBottom: 8,
                }}
              >
                Welcome,{" "}
                <span style={{ color: "#00C896" }}>
                  {registeredUser.name.split(" ")[0]}
                </span>
                ! 🎉
              </h2>
              <p style={{ fontSize: "0.9rem", color: "#6B7A96" }}>
                You're now part of Jackpot Trade. Start learning today!
              </p>
              <div
                style={{
                  marginTop: 20,
                  height: 3,
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    background: "linear-gradient(90deg, #00C896, #FFD700)",
                    borderRadius: 3,
                    animation: "loadBar 2.2s linear forwards",
                  }}
                />
              </div>
              <style>
                {"@keyframes loadBar { from { width: 0% } to { width: 100% } }"}
              </style>
            </div>
          ) : (
            <>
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
                    htmlFor="jt-reg-name"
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
                    Full Name *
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
                      id="jt-reg-name"
                      type="text"
                      className="dark-input"
                      style={{ paddingLeft: 36 }}
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      data-ocid="registration.name.input"
                    />
                  </div>
                  {errors.name && (
                    <p
                      style={{
                        fontSize: "0.78rem",
                        color: "#FF6B8A",
                        marginTop: 4,
                      }}
                      data-ocid="registration.name.error_state"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div style={{ marginBottom: 18 }}>
                  <label
                    htmlFor="jt-reg-mobile"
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
                    Mobile Number *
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
                      id="jt-reg-mobile"
                      type="tel"
                      className="dark-input"
                      style={{ paddingLeft: 36 }}
                      placeholder="10-digit mobile (6/7/8/9...)"
                      value={mobile}
                      onChange={(e) =>
                        setMobile(
                          e.target.value.replace(/[^0-9]/g, "").slice(0, 10),
                        )
                      }
                      maxLength={10}
                      data-ocid="registration.mobile.input"
                    />
                  </div>
                  {errors.mobile && (
                    <p
                      style={{
                        fontSize: "0.78rem",
                        color: "#FF6B8A",
                        marginTop: 4,
                      }}
                      data-ocid="registration.mobile.error_state"
                    >
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Email (optional) */}
                <div style={{ marginBottom: 26 }}>
                  <label
                    htmlFor="jt-reg-email"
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
                    Email{" "}
                    <span style={{ color: "#4A5568", fontWeight: 400 }}>
                      (optional)
                    </span>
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
                      id="jt-reg-email"
                      type="email"
                      className="dark-input"
                      style={{ paddingLeft: 36 }}
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      data-ocid="registration.email.input"
                    />
                  </div>
                  {errors.email && (
                    <p
                      style={{
                        fontSize: "0.78rem",
                        color: "#FF6B8A",
                        marginTop: 4,
                      }}
                      data-ocid="registration.email.error_state"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Backend error */}
                {backendError && (
                  <div
                    style={{
                      padding: "10px 14px",
                      background: "rgba(255,107,138,0.12)",
                      border: "1px solid rgba(255,107,138,0.3)",
                      borderRadius: 10,
                      marginBottom: 16,
                      fontSize: "0.85rem",
                      color: "#FF6B8A",
                    }}
                    data-ocid="registration.error_state"
                  >
                    {backendError}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-neon"
                  disabled={loading}
                  style={{
                    width: "100%",
                    textAlign: "center",
                    fontSize: "0.95rem",
                    opacity: loading ? 0.75 : 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                  data-ocid="registration.submit_button"
                >
                  {loading ? (
                    <>
                      <span
                        style={{
                          display: "inline-block",
                          width: 16,
                          height: 16,
                          border: "2px solid #0B0F1A",
                          borderTopColor: "transparent",
                          borderRadius: "50%",
                          animation: "spin 0.7s linear infinite",
                        }}
                      />
                      Registering...
                    </>
                  ) : (
                    "GET STARTED →"
                  )}
                </button>
                <style>
                  {"@keyframes spin { to { transform: rotate(360deg) } }"}
                </style>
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
                By joining, you agree that this platform is for educational
                purposes only. No financial advice is provided.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
