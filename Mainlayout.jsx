import React, { useEffect, useState } from "react";
import {
  Outlet,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  FaHome,
  FaSignOutAlt,
  FaBars,
  FaUsers,
  FaGlobe,
  FaMoon,
  FaSun,
  FaCog,
  FaChartBar,
  FaWallet,
  FaMoneyBillWave,
} from "react-icons/fa";

export default function MainLayout({
  theme,
  setTheme,
  lang,
  setLang,
  setToken,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isRTL = lang === "ar";
  const sidebarWidth = collapsed ? 80 : 250;

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMobileOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  };

  const navItems = [
    { title: lang === "ar" ? "الرئيسية" : "Dashboard", icon: <FaHome />, path: "/app" },
    { title: lang === "ar" ? "المستخدمين" : "Users", icon: <FaUsers />, path: "/app/users" },
    { title: lang === "ar" ? "المعاملات" : "Transactions", icon: <FaWallet />, path: "/app/transactions" },
    { title: lang === "ar" ? "المصاريف" : "Expenses", icon: <FaMoneyBillWave />, path: "/app/expenses" },
    { title: lang === "ar" ? "التحليلات" : "Analytics", icon: <FaChartBar />, path: "/app/analytics" },
    { title: lang === "ar" ? "الإعدادات" : "Settings", icon: <FaCog />, path: "/app/settings" },
  ];

  const isActive = (path) => pathname === path || pathname.startsWith(path);

  return (
    <div
      style={{
        ...styles.wrapper,
        direction: isRTL ? "rtl" : "ltr",
        background: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      {/* OVERLAY */}
      {isMobile && mobileOpen && (
        <div style={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}

      {/* SIDEBAR */}
      <aside
        style={{
          ...styles.sidebar,
          width: isMobile ? 260 : sidebarWidth,
          transform:
            isMobile && !mobileOpen
              ? isRTL
                ? "translateX(100%)"
                : "translateX(-100%)"
              : "translateX(0)",
        }}
      >
        {/* BRAND */}
        <div style={styles.brand}>
          <div style={styles.logo}>💸</div>

          {!collapsed && (
            <div>
              <h2 style={styles.brandTitle}>Expensra</h2>
              <p style={styles.brandSub}>Smart Finance Panel</p>
            </div>
          )}
        </div>

        {/* PROFILE */}
        {!collapsed && (
          <div style={styles.profile}>
            <div style={styles.avatar}>A</div>
            <h3 style={{ margin: 0 }}>ELPop</h3>
            <p style={styles.role}>Administrator</p>
          </div>
        )}

        {/* NAV */}
        <div style={styles.nav}>
          {navItems.map((item, i) => {
            const active = isActive(item.path);

            return (
              <Link
                key={i}
                to={item.path}
                style={styles.link(active)}
              >
                <span style={styles.icon(active)}>
                  {item.icon}
                </span>

                {!collapsed && (
                  <span style={styles.label}>{item.title}</span>
                )}
              </Link>
            );
          })}
        </div>

        {/* FOOTER */}
        <div style={styles.footer}>
          <button
            style={styles.actionBtn}
            onClick={() => setCollapsed(!collapsed)}
          >
            <FaBars />
          </button>

          <button
            style={styles.actionBtn}
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <button
            style={styles.actionBtn}
            onClick={() =>
              setLang(lang === "en" ? "ar" : "en")
            }
          >
            <FaGlobe />
          </button>

          <button style={styles.logout} onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div style={styles.main(isMobile, sidebarWidth, isRTL)}>
        <header style={styles.topbar}>
          <div style={{ display: "flex", gap: 12 }}>
            {isMobile && (
              <button
                style={styles.mobileBtn}
                onClick={() => setMobileOpen(true)}
              >
                <FaBars />
              </button>
            )}

            <div>
              <h2 style={{ margin: 0 }}>Expensra</h2>
              <p style={{ margin: 0, opacity: 0.6, fontSize: 12 }}>
                Control Panel
              </p>
            </div>
          </div>
        </header>

        <main style={styles.content}>
          <Outlet context={{ lang, setLang, theme, setTheme }} />
        </main>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    zIndex: 999,
  },

  sidebar: {
    position: "fixed",
    top: 0,
    bottom: 0,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 14,
    background: "linear-gradient(180deg,#0f172a,#0b1220)",
    color: "#fff",
    zIndex: 1000,
    transition: "0.3s ease",
    boxShadow: "10px 0 30px rgba(0,0,0,0.4)",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 10,
  },

  logo: {
    width: 45,
    height: 45,
    borderRadius: 14,
    background: "linear-gradient(135deg,#14D9C4,#0EA5E9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  brandTitle: { margin: 0, fontSize: 18, fontWeight: "800" },
  brandSub: { margin: 0, fontSize: 11, opacity: 0.6 },

  profile: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: 18,
    padding: 14,
    textAlign: "center",
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: "50%",
    margin: "0 auto 10px",
    background: "linear-gradient(135deg,#14D9C4,#0EA5E9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  role: { margin: 0, fontSize: 12, opacity: 0.7 },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  link: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 14px",
    borderRadius: 14,
    textDecoration: "none",
    color: active ? "#fff" : "rgba(255,255,255,0.7)",
    background: active
      ? "linear-gradient(135deg,#14D9C4,#0EA5E9)"
      : "transparent",
    transform: active ? "scale(1.02)" : "scale(1)",
    transition: "0.2s",
  }),

  icon: (active) => ({
    fontSize: 16,
    opacity: active ? 1 : 0.7,
  }),

  label: { fontSize: 14, fontWeight: 500 },

  footer: {
    marginTop: "auto",
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },

  actionBtn: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
  },

  logout: {
    width: "100%",
    height: 42,
    borderRadius: 12,
    border: "none",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },

  main: (isMobile, width, rtl) => ({
    flex: 1,
    marginLeft: !isMobile && !rtl ? width + 20 : 0,
    marginRight: !isMobile && rtl ? width + 20 : 0,
  }),

  topbar: {
    height: 70,
    display: "flex",
    alignItems: "center",
    padding: "0 20px",
    background: "var(--bg-secondary)",
  },

  mobileBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
  },

  content: {
    padding: 25,
  },
};