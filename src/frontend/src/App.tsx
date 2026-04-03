import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection";
import AdminPage from "./components/AdminPage";
import DashboardBanner from "./components/DashboardBanner";
import DisclaimerBar from "./components/DisclaimerBar";
import EdgeSection from "./components/EdgeSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LearnSection from "./components/LearnSection";
import LoadingScreen from "./components/LoadingScreen";
import RegistrationModal from "./components/RegistrationModal";
import StatsSection from "./components/StatsSection";

interface User {
  name: string;
  email: string;
  phone: string;
}

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const handler = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const isAdmin = hash === "#/admin";

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("jt_user");
      if (stored) {
        const parsed = JSON.parse(stored) as User;
        setUser(parsed);
        setShowDashboard(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // Scroll reveal: observe all .reveal elements after loading
  useEffect(() => {
    if (loading || isAdmin) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12 },
    );

    const elements = document.querySelectorAll(".reveal");
    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [loading, isAdmin]);

  const handleRegister = (u: User) => {
    localStorage.setItem("jt_user", JSON.stringify(u));
    setUser(u);
    setShowDashboard(true);
  };

  const handleLogout = () => {
    setShowDashboard(false);
  };

  // Show admin page without loading screen
  if (isAdmin) {
    return <AdminPage />;
  }

  return (
    <div
      className="page-bg"
      style={{ fontFamily: "'Satoshi', 'GeneralSans', system-ui, sans-serif" }}
    >
      {/* Loading screen */}
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      {!loading && (
        <>
          {/* Dashboard welcome banner (post-registration) */}
          {user && showDashboard && (
            <div style={{ position: "sticky", top: 0, zIndex: 99 }}>
              <DashboardBanner user={user} onClose={handleLogout} />
            </div>
          )}

          {/* Sticky header */}
          <Header user={user} onLoginClick={() => setLoginOpen(true)} />

          <main>
            <HeroSection onLoginClick={() => setLoginOpen(true)} />
            <StatsSection />
            <AboutSection />
            <LearnSection />
            <EdgeSection />
            <DisclaimerBar />
          </main>

          <Footer />

          {/* Registration modal */}
          {loginOpen && (
            <RegistrationModal
              onClose={() => setLoginOpen(false)}
              onRegister={handleRegister}
            />
          )}
        </>
      )}
    </div>
  );
}
