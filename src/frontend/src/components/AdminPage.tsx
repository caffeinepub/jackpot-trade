import {
  Calendar,
  Download,
  Filter,
  LogOut,
  Search,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { User, backendInterface } from "../backend.d";

type ExtendedActor = backendInterface & {
  hasAnyAdmin(): Promise<boolean>;
  claimFirstAdmin(): Promise<
    { __kind__: "ok" } | { __kind__: "err"; err: string }
  >;
};
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

type FilterType = "today" | "week" | "all" | "custom";

function formatTime(ns: bigint): string {
  return new Date(Number(ns / 1_000_000n)).toLocaleString("en-IN");
}

function toNs(date: Date): bigint {
  return BigInt(date.getTime()) * 1_000_000n;
}

function downloadCSV(users: User[], filename: string) {
  const header = "Name,Phone,Email,Date & Time";
  const rows = users.map((u) => {
    const name = `"${u.fullName.replace(/"/g, '""')}"`;
    const phone = u.mobile;
    const email = u.email ?? "";
    const dt = formatTime(u.registrationTime);
    return `${name},${phone},${email},"${dt}"`;
  });
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const spinStyle = "@keyframes spin { to { transform: rotate(360deg) } }";

const spinnerEl = (
  <>
    <div
      style={{
        width: 36,
        height: 36,
        border: "3px solid rgba(0,200,150,0.2)",
        borderTopColor: "#00C896",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
        margin: "0 auto 12px",
      }}
    />
    <style>{spinStyle}</style>
  </>
);

export default function AdminPage() {
  const { actor: _rawActor } = useActor();
  const actor = _rawActor as ExtendedActor | null;
  const { login, clear, loginStatus, identity, isInitializing } =
    useInternetIdentity();

  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [noAdminExists, setNoAdminExists] = useState<boolean | null>(null);
  const [claimingAdmin, setClaimingAdmin] = useState(false);
  const [claimError, setClaimError] = useState("");
  const [claimSuccess, setClaimSuccess] = useState(false);
  const [totalUsers, setTotalUsers] = useState<bigint | null>(null);
  const [todayCount, setTodayCount] = useState<bigint | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [searchText, setSearchText] = useState("");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingStats, setLoadingStats] = useState(false);

  const isLoggedIn = loginStatus === "success" && !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  // Check if any admin exists (before login, to show the right message)
  useEffect(() => {
    if (!actor) return;
    actor
      .hasAnyAdmin()
      .then((has) => setNoAdminExists(!has))
      .catch(() => setNoAdminExists(null));
  }, [actor]);

  // Check admin after identity is available
  useEffect(() => {
    if (!isLoggedIn || !actor) return;
    setCheckingAdmin(true);
    actor
      .isCallerAdmin()
      .then((result) => setIsAdmin(result))
      .catch(() => setIsAdmin(false))
      .finally(() => setCheckingAdmin(false));
  }, [isLoggedIn, actor]);

  // Load stats + users once admin confirmed
  useEffect(() => {
    if (!isAdmin || !actor) return;
    setLoadingStats(true);
    Promise.all([actor.totalUsers(), actor.getTodaysUserCount()])
      .then(([total, today]) => {
        setTotalUsers(total);
        setTodayCount(today);
      })
      .catch(() => {})
      .finally(() => setLoadingStats(false));
    loadUsersInner("all");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, actor]);

  const loadUsersInner = async (
    type: FilterType,
    start?: string,
    end?: string,
  ) => {
    if (!actor) return;
    setLoadingUsers(true);
    try {
      let data: User[] = [];
      if (type === "today") {
        data = await actor.getTodaysUsers();
      } else if (type === "week") {
        const now = new Date();
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        data = await actor.usersByDateRange(toNs(weekAgo), toNs(now));
      } else if (type === "custom" && start && end) {
        const startDate = new Date(start);
        const endDate = new Date(end);
        endDate.setHours(23, 59, 59, 999);
        data = await actor.usersByDateRange(toNs(startDate), toNs(endDate));
      } else {
        data = await actor.getAllUsers();
      }
      setAllUsers(data);
      setUsers(data);
    } catch (_err) {
      // silent
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleFilter = (type: FilterType) => {
    setFilterType(type);
    setSearchText("");
    if (type !== "custom") {
      loadUsersInner(type);
    }
  };

  const handleCustomApply = () => {
    if (customStart && customEnd) {
      loadUsersInner("custom", customStart, customEnd);
    }
  };

  const handleSearch = async (text: string) => {
    setSearchText(text);
    if (!actor) return;
    if (text.trim() === "") {
      setUsers(allUsers);
      return;
    }
    setLoadingUsers(true);
    try {
      const results = await actor.searchUsers(text.trim());
      setUsers(results);
    } catch (_err) {
      // silent
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleClaimAdmin = async () => {
    if (!actor) return;
    setClaimingAdmin(true);
    setClaimError("");
    try {
      const result = await actor.claimFirstAdmin();
      if (result.__kind__ === "ok") {
        setClaimSuccess(true);
        setIsAdmin(true);
        setNoAdminExists(false);
      } else {
        setClaimError(result.err);
      }
    } catch (_e) {
      setClaimError("Something went wrong. Please try again.");
    } finally {
      setClaimingAdmin(false);
    }
  };

  const handleLogout = () => {
    clear();
    setIsAdmin(null);
    setUsers([]);
    setAllUsers([]);
    setTotalUsers(null);
    setTodayCount(null);
    setClaimSuccess(false);
    setClaimError("");
  };

  const goBack = () => {
    window.location.hash = "";
  };

  /* ---- Shared styles ---- */
  const pageStyle: React.CSSProperties = {
    minHeight: "100vh",
    background:
      "linear-gradient(160deg, #070a12 0%, #0b1020 50%, #070a12 100%)",
    color: "#E6EAF0",
    fontFamily: "'Satoshi', 'GeneralSans', system-ui, sans-serif",
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "0 20px",
  };

  const cardStyle: React.CSSProperties = {
    background: "rgba(14,22,38,0.8)",
    backdropFilter: "blur(14px)",
    border: "1px solid rgba(0,200,150,0.18)",
    borderRadius: 16,
    padding: 24,
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "#A9B3C5",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };

  /* ---- Initializing ---- */
  if (isInitializing) {
    return (
      <div
        style={{
          ...pageStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }} data-ocid="admin.loading_state">
          {spinnerEl}
          <p style={{ color: "#6B7A96" }}>Loading...</p>
        </div>
      </div>
    );
  }

  /* ---- Not logged in ---- */
  if (!isLoggedIn) {
    return (
      <div
        style={{
          ...pageStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div
          style={{
            ...cardStyle,
            width: "min(100%, 420px)",
            textAlign: "center",
            boxShadow:
              "0 0 40px rgba(0,200,150,0.08), 0 24px 60px rgba(0,0,0,0.6)",
          }}
          data-ocid="admin.dialog"
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0E1626 60%, #1E2A47 100%)",
              border: `2px solid ${noAdminExists ? "#FFD700" : "#00C896"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              boxShadow: `0 0 20px ${noAdminExists ? "rgba(255,215,0,0.35)" : "rgba(0,200,150,0.35)"}`,
            }}
          >
            {noAdminExists ? (
              <Star size={26} color="#FFD700" />
            ) : (
              <Shield size={26} color="#00C896" />
            )}
          </div>

          {noAdminExists ? (
            <>
              <h1
                style={{
                  fontWeight: 800,
                  fontSize: "1.6rem",
                  marginBottom: 8,
                  letterSpacing: "-0.01em",
                  color: "#FFD700",
                }}
              >
                First-Time Setup
              </h1>
              <p
                style={{
                  fontSize: "0.88rem",
                  color: "#A9B3C5",
                  marginBottom: 6,
                  lineHeight: 1.6,
                }}
              >
                No admin has been set up yet.
              </p>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#6B7A96",
                  marginBottom: 28,
                  lineHeight: 1.6,
                }}
              >
                Log in with Internet Identity and you'll automatically become
                the admin.
              </p>
            </>
          ) : (
            <>
              <h1
                style={{
                  fontWeight: 800,
                  fontSize: "1.6rem",
                  marginBottom: 8,
                  letterSpacing: "-0.01em",
                }}
              >
                Admin Access
              </h1>
              <p
                style={{
                  fontSize: "0.88rem",
                  color: "#6B7A96",
                  marginBottom: 28,
                }}
              >
                Sign in with Internet Identity to access the Jackpot Trade admin
                dashboard.
              </p>
            </>
          )}

          <button
            type="button"
            className={noAdminExists ? "btn-gold" : "btn-neon"}
            style={{
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              margin: "0 auto",
              opacity: isLoggingIn ? 0.75 : 1,
            }}
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="admin.login.primary_button"
          >
            {isLoggingIn ? (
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
                Connecting...
              </>
            ) : (
              <>
                {noAdminExists ? <Star size={16} /> : <Shield size={16} />}
                {noAdminExists
                  ? "Login & Claim Admin"
                  : "Login with Internet Identity"}
              </>
            )}
          </button>
          <style>{spinStyle}</style>

          <button
            type="button"
            onClick={goBack}
            style={{
              display: "block",
              marginTop: 20,
              fontSize: "0.82rem",
              color: "#4A5568",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.color = "#6B7A96";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.color = "#4A5568";
            }}
            data-ocid="admin.back.button"
          >
            ← Back to site
          </button>
        </div>
      </div>
    );
  }

  /* ---- Checking admin ---- */
  if (checkingAdmin) {
    return (
      <div
        style={{
          ...pageStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{ textAlign: "center" }}
          data-ocid="admin.checking.loading_state"
        >
          {spinnerEl}
          <p style={{ color: "#6B7A96" }}>Verifying admin access...</p>
        </div>
      </div>
    );
  }

  /* ---- First-time admin claim (logged in but no admin yet) ---- */
  if (isAdmin === false && noAdminExists) {
    return (
      <div
        style={{
          ...pageStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div
          style={{
            ...cardStyle,
            width: "min(100%, 440px)",
            textAlign: "center",
            border: "1px solid rgba(255,215,0,0.3)",
            boxShadow:
              "0 0 40px rgba(255,215,0,0.06), 0 24px 60px rgba(0,0,0,0.6)",
          }}
          data-ocid="admin.first_setup.dialog"
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1a1500 60%, #2a2000 100%)",
              border: "2px solid #FFD700",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              boxShadow: "0 0 24px rgba(255,215,0,0.4)",
            }}
          >
            <Star size={28} color="#FFD700" />
          </div>

          <h2
            style={{
              fontWeight: 800,
              fontSize: "1.5rem",
              marginBottom: 8,
              color: "#FFD700",
              letterSpacing: "-0.01em",
            }}
          >
            Claim Admin Access
          </h2>
          <p
            style={{
              fontSize: "0.88rem",
              color: "#A9B3C5",
              marginBottom: 6,
              lineHeight: 1.65,
            }}
          >
            You're the first person here. Click below to set yourself as the
            admin for Jackpot Trade.
          </p>
          <p
            style={{
              fontSize: "0.8rem",
              color: "#6B7A96",
              marginBottom: 28,
              lineHeight: 1.6,
            }}
          >
            This can only be done once — after this, no one else can claim admin
            this way.
          </p>

          {claimError && (
            <div
              style={{
                background: "rgba(255,107,138,0.08)",
                border: "1px solid rgba(255,107,138,0.25)",
                borderRadius: 10,
                padding: "10px 16px",
                color: "#FF6B8A",
                fontSize: "0.84rem",
                marginBottom: 18,
              }}
            >
              {claimError}
            </div>
          )}

          <button
            type="button"
            className="btn-gold"
            style={{
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              margin: "0 auto",
              opacity: claimingAdmin ? 0.75 : 1,
            }}
            onClick={handleClaimAdmin}
            disabled={claimingAdmin}
            data-ocid="admin.claim.primary_button"
          >
            {claimingAdmin ? (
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
                Claiming...
              </>
            ) : (
              <>
                <Star size={16} />
                Claim Admin Access
              </>
            )}
          </button>
          <style>{spinStyle}</style>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              display: "block",
              marginTop: 16,
              fontSize: "0.82rem",
              color: "#4A5568",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
            data-ocid="admin.logout.button"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  /* ---- Access denied ---- */
  if (isAdmin === false) {
    return (
      <div
        style={{
          ...pageStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div
          style={{
            ...cardStyle,
            width: "min(100%, 420px)",
            textAlign: "center",
            border: "1px solid rgba(255,107,138,0.25)",
          }}
          data-ocid="admin.access_denied.error_state"
        >
          <div style={{ fontSize: "3rem", marginBottom: 16 }}>🚫</div>
          <h2
            style={{
              fontWeight: 800,
              fontSize: "1.4rem",
              color: "#FF6B8A",
              marginBottom: 8,
            }}
          >
            Access Denied
          </h2>
          <p
            style={{ fontSize: "0.88rem", color: "#6B7A96", marginBottom: 24 }}
          >
            Your account does not have admin privileges.
          </p>
          <button
            type="button"
            onClick={handleLogout}
            style={{
              background: "rgba(255,107,138,0.1)",
              border: "1px solid rgba(255,107,138,0.3)",
              color: "#FF6B8A",
              padding: "8px 20px",
              borderRadius: 9999,
              cursor: "pointer",
              fontFamily: "inherit",
              fontWeight: 600,
              fontSize: "0.88rem",
            }}
            data-ocid="admin.logout.button"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  /* ---- Admin Dashboard ---- */
  return (
    <div style={pageStyle} data-ocid="admin.page">
      {/* Header */}
      <header
        style={{
          background: "rgba(7,10,18,0.95)",
          borderBottom: "1px solid rgba(0,200,150,0.15)",
          padding: "14px 20px",
          position: "sticky",
          top: 0,
          zIndex: 50,
          backdropFilter: "blur(20px)",
        }}
      >
        <div
          style={{
            ...containerStyle,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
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
                  fontSize: "0.85rem",
                  color: "#00C896",
                }}
              >
                JT
              </span>
            </div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: "1rem",
                  letterSpacing: "0.04em",
                }}
              >
                Admin Dashboard
              </div>
              <div style={{ fontSize: "0.72rem", color: "#6B7A96" }}>
                Jackpot Trade
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              type="button"
              onClick={goBack}
              style={{
                fontSize: "0.82rem",
                color: "#6B7A96",
                background: "none",
                padding: "6px 12px",
                borderRadius: 9999,
                border: "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "rgba(255,255,255,0.08)";
              }}
              data-ocid="admin.site.button"
            >
              ← Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 14px",
                background: "rgba(255,107,138,0.08)",
                border: "1px solid rgba(255,107,138,0.2)",
                borderRadius: 9999,
                color: "#FF6B8A",
                fontWeight: 600,
                fontSize: "0.82rem",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "rgba(255,107,138,0.15)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "rgba(255,107,138,0.08)";
              }}
              data-ocid="admin.logout.button"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main style={{ ...containerStyle, paddingTop: 32, paddingBottom: 60 }}>
        {/* Success claim banner */}
        {claimSuccess && (
          <div
            style={{
              background: "rgba(255,215,0,0.08)",
              border: "1px solid rgba(255,215,0,0.3)",
              borderRadius: 12,
              padding: "12px 20px",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#FFD700",
              fontSize: "0.88rem",
              fontWeight: 600,
            }}
          >
            <Star size={16} />
            You are now the admin. Welcome to the Jackpot Trade dashboard!
          </div>
        )}

        {/* Stats Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
            marginBottom: 28,
          }}
          data-ocid="admin.stats.section"
        >
          <div
            style={{
              ...cardStyle,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
            data-ocid="admin.total_users.card"
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "rgba(0,200,150,0.12)",
                border: "1px solid rgba(0,200,150,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Users size={22} color="#00C896" />
            </div>
            <div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6B7A96",
                  marginBottom: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Total Users
              </div>
              <div
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "#00C896",
                }}
              >
                {loadingStats
                  ? "—"
                  : totalUsers !== null
                    ? Number(totalUsers).toLocaleString("en-IN")
                    : "—"}
              </div>
            </div>
          </div>

          <div
            style={{
              ...cardStyle,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
            data-ocid="admin.today_registrations.card"
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "rgba(255,215,0,0.1)",
                border: "1px solid rgba(255,215,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Calendar size={22} color="#FFD700" />
            </div>
            <div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6B7A96",
                  marginBottom: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Today's Registrations
              </div>
              <div
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "#FFD700",
                }}
              >
                {loadingStats
                  ? "—"
                  : todayCount !== null
                    ? Number(todayCount).toLocaleString("en-IN")
                    : "—"}
              </div>
            </div>
          </div>
        </div>

        {/* Search + Filter Row */}
        <div
          style={{
            ...cardStyle,
            marginBottom: 20,
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
            alignItems: "flex-end",
          }}
        >
          {/* Search */}
          <div style={{ flex: "1 1 260px" }}>
            <label htmlFor="admin-search" style={labelStyle}>
              Search
            </label>
            <div style={{ position: "relative" }}>
              <Search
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
                id="admin-search"
                type="text"
                className="dark-input"
                style={{ paddingLeft: 36 }}
                placeholder="Search by name or mobile..."
                value={searchText}
                onChange={(e) => handleSearch(e.target.value)}
                data-ocid="admin.search.input"
              />
            </div>
          </div>

          {/* Filter buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(
              [
                { key: "today" as FilterType, label: "Today" },
                { key: "week" as FilterType, label: "Last 7 Days" },
                { key: "all" as FilterType, label: "All Users" },
                { key: "custom" as FilterType, label: "Custom" },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => handleFilter(f.key)}
                style={{
                  padding: "7px 14px",
                  borderRadius: 9999,
                  border:
                    filterType === f.key
                      ? "1px solid rgba(0,200,150,0.6)"
                      : "1px solid rgba(255,255,255,0.1)",
                  background:
                    filterType === f.key
                      ? "rgba(0,200,150,0.15)"
                      : "transparent",
                  color: filterType === f.key ? "#00C896" : "#6B7A96",
                  fontWeight: 600,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
                data-ocid={`admin.filter.${f.key}.tab`}
              >
                <Filter size={12} />
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Date Range */}
        {filterType === "custom" && (
          <div
            style={{
              ...cardStyle,
              marginBottom: 20,
              display: "flex",
              flexWrap: "wrap",
              gap: 14,
              alignItems: "flex-end",
            }}
            data-ocid="admin.custom_range.panel"
          >
            <div style={{ flex: "1 1 160px" }}>
              <label htmlFor="admin-date-start" style={labelStyle}>
                Start Date
              </label>
              <input
                id="admin-date-start"
                type="date"
                className="dark-input"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                data-ocid="admin.date_start.input"
              />
            </div>
            <div style={{ flex: "1 1 160px" }}>
              <label htmlFor="admin-date-end" style={labelStyle}>
                End Date
              </label>
              <input
                id="admin-date-end"
                type="date"
                className="dark-input"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                data-ocid="admin.date_end.input"
              />
            </div>
            <button
              type="button"
              className="btn-neon"
              style={{ fontSize: "0.88rem" }}
              onClick={handleCustomApply}
              disabled={!customStart || !customEnd}
              data-ocid="admin.apply_range.primary_button"
            >
              Apply
            </button>
          </div>
        )}

        {/* Download Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            marginBottom: 20,
          }}
        >
          <button
            type="button"
            className="btn-neon"
            style={{
              fontSize: "0.85rem",
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}
            onClick={async () => {
              if (!actor) return;
              const data = await actor.getAllUsers();
              downloadCSV(data, "jackpot-trade-all-users.csv");
            }}
            data-ocid="admin.download_all.button"
          >
            <Download size={14} />
            Download All Users (CSV)
          </button>
          <button
            type="button"
            className="btn-gold"
            style={{
              fontSize: "0.85rem",
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}
            onClick={() => {
              downloadCSV(
                users,
                `jackpot-trade-filtered-${new Date().toISOString().slice(0, 10)}.csv`,
              );
            }}
            data-ocid="admin.download_filtered.button"
          >
            <Download size={14} />
            Download Filtered (CSV)
          </button>
        </div>

        {/* Users Table */}
        <div
          style={{ ...cardStyle, padding: 0, overflow: "hidden" }}
          data-ocid="admin.users.table"
        >
          {/* Table top bar */}
          <div
            style={{
              padding: "14px 20px",
              borderBottom: "1px solid rgba(0,200,150,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>
              Registered Users
            </div>
            <div
              style={{
                fontSize: "0.8rem",
                color: "#6B7A96",
                background: "rgba(0,200,150,0.08)",
                border: "1px solid rgba(0,200,150,0.18)",
                padding: "3px 10px",
                borderRadius: 9999,
              }}
            >
              {users.length} records
            </div>
          </div>

          {loadingUsers ? (
            <div
              style={{ padding: 48, textAlign: "center" }}
              data-ocid="admin.users.loading_state"
            >
              {spinnerEl}
              <p style={{ color: "#6B7A96", fontSize: "0.88rem" }}>
                Loading users...
              </p>
            </div>
          ) : users.length === 0 ? (
            <div
              style={{ padding: 60, textAlign: "center" }}
              data-ocid="admin.users.empty_state"
            >
              <Users
                size={40}
                color="rgba(107,122,150,0.4)"
                style={{ margin: "0 auto 14px" }}
              />
              <p style={{ color: "#4A5568", fontSize: "0.9rem" }}>
                No users found
              </p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "0.88rem",
                }}
              >
                <thead>
                  <tr
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    {["#", "Name", "Phone", "Email", "Registered At"].map(
                      (h) => (
                        <th
                          key={h}
                          style={{
                            padding: "11px 20px",
                            textAlign: "left",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            color: "#6B7A96",
                            textTransform: "uppercase",
                            letterSpacing: "0.07em",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <UserRow key={String(u.id)} user={u} index={i} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      <style>
        {
          "@media (max-width: 640px) { input[type='date'].dark-input { color-scheme: dark; } }"
        }
      </style>
    </div>
  );
}

function UserRow({ user, index }: { user: User; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <tr
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        background: hovered ? "rgba(0,200,150,0.04)" : "transparent",
        transition: "background 0.15s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-ocid={`admin.users.item.${index + 1}`}
    >
      <td
        style={{
          padding: "12px 20px",
          color: "#4A5568",
          fontWeight: 600,
          fontSize: "0.8rem",
        }}
      >
        {index + 1}
      </td>
      <td style={{ padding: "12px 20px", fontWeight: 600, color: "#E6EAF0" }}>
        {user.fullName}
      </td>
      <td
        style={{
          padding: "12px 20px",
          color: "#00C896",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.84rem",
        }}
      >
        {user.mobile}
      </td>
      <td style={{ padding: "12px 20px", color: "#A9B3C5" }}>
        {user.email ? user.email : <span style={{ color: "#353F52" }}>—</span>}
      </td>
      <td
        style={{
          padding: "12px 20px",
          color: "#6B7A96",
          fontSize: "0.82rem",
          whiteSpace: "nowrap",
        }}
      >
        {formatTime(user.registrationTime)}
      </td>
    </tr>
  );
}
