import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  FaUser,
  FaMoon,
  FaSun,
  FaGlobe,
  FaLock,
  FaBell,
  FaSave,
} from "react-icons/fa";

export default function Setting() {
  const { theme, setTheme, lang, setLang } = useOutletContext();

  const isDark = theme === "dark";

  const [name, setName] = useState("ELPop");
  const [email, setEmail] = useState("admin@expensra.com");

  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyPush, setNotifyPush] = useState(false);

  return (
    <div style={styles.page(isDark)}>
      {/* LEFT NAV (settings sections) */}
      <div style={styles.side}>
        <h2 style={styles.sideTitle}>Settings</h2>

        <div style={styles.sideItem}>👤 Profile</div>
        <div style={styles.sideItem}>🎨 Appearance</div>
        <div style={styles.sideItem}>🌍 Language</div>
        <div style={styles.sideItem}>🔒 Security</div>
        <div style={styles.sideItem}>🔔 Notifications</div>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.title}>Account Settings</h1>
          <p style={styles.sub}>
            Manage your profile, preferences and system behavior
          </p>
        </div>

        {/* PROFILE */}
        <div style={styles.card(isDark)}>
          <div style={styles.cardTitle}>👤 Profile</div>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            style={styles.input(isDark)}
          />

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            style={styles.input(isDark)}
          />
        </div>

        {/* APPEARANCE */}
        <div style={styles.card(isDark)}>
          <div style={styles.cardTitle}>🎨 Appearance</div>

          <div style={styles.row}>
            <button
              style={styles.toggle(isDark, theme === "dark")}
              onClick={() => setTheme("dark")}
            >
              🌙 Dark
            </button>

            <button
              style={styles.toggle(isDark, theme === "light")}
              onClick={() => setTheme("light")}
            >
              ☀️ Light
            </button>
          </div>
        </div>

        {/* LANGUAGE */}
        <div style={styles.card(isDark)}>
          <div style={styles.cardTitle}>🌍 Language</div>

          <div style={styles.row}>
            <button
              style={styles.toggle(isDark, lang === "en")}
              onClick={() => setLang("en")}
            >
              English
            </button>

            <button
              style={styles.toggle(isDark, lang === "ar")}
              onClick={() => setLang("ar")}
            >
              العربية
            </button>
          </div>
        </div>

        {/* SECURITY */}
        <div style={styles.card(isDark)}>
          <div style={styles.cardTitle}>🔒 Security</div>

          <button style={styles.dangerBtn}>
            Change Password
          </button>
        </div>

        {/* NOTIFICATIONS */}
        <div style={styles.card(isDark)}>
          <div style={styles.cardTitle}>🔔 Notifications</div>

          <div style={styles.switchRow}>
            <span>Email Notifications</span>
            <div
              onClick={() => setNotifyEmail(!notifyEmail)}
              style={styles.switch(notifyEmail)}
            />
          </div>

          <div style={styles.switchRow}>
            <span>Push Notifications</span>
            <div
              onClick={() => setNotifyPush(!notifyPush)}
              style={styles.switch(notifyPush)}
            />
          </div>
        </div>

        {/* SAVE */}
        <div style={styles.footer}>
          <button style={styles.saveBtn}>
            <FaSave /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: (dark) => ({
    minHeight: "100vh",
    display: "flex",
    background: dark ? "#0b1220" : "#f6f7fb",
    color: dark ? "#fff" : "#111",
  }),

  /* SIDE NAV INSIDE PAGE */
  side: {
    width: 240,
    padding: 20,
    borderRight: "1px solid rgba(255,255,255,0.06)",
  },

  sideTitle: {
    fontSize: 18,
    marginBottom: 20,
    opacity: 0.8,
  },

  sideItem: {
    padding: "10px 12px",
    borderRadius: 10,
    cursor: "pointer",
    marginBottom: 8,
    opacity: 0.8,
  },

  main: {
    flex: 1,
    padding: 30,
  },

  header: {
    marginBottom: 25,
  },

  title: {
    fontSize: 28,
    margin: 0,
  },

  sub: {
    opacity: 0.6,
    fontSize: 14,
  },

  card: (dark) => ({
    background: dark ? "#111827" : "#fff",
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    boxShadow: dark
      ? "0 10px 30px rgba(0,0,0,0.3)"
      : "0 10px 25px rgba(0,0,0,0.05)",
  }),

  cardTitle: {
    marginBottom: 15,
    fontWeight: "600",
  },

  input: (dark) => ({
    width: "100%",
    padding: 12,
    marginBottom: 10,
    borderRadius: 12,
    border: "none",
    outline: "none",
    background: dark ? "#0f172a" : "#f1f5f9",
    color: dark ? "#fff" : "#111",
  }),

  row: {
    display: "flex",
    gap: 10,
  },

  toggle: (dark, active) => ({
    flex: 1,
    padding: 10,
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    background: active
      ? "linear-gradient(135deg,#14D9C4,#0EA5E9)"
      : dark
      ? "#0f172a"
      : "#f1f5f9",
    color: active ? "#fff" : dark ? "#fff" : "#111",
  }),

  dangerBtn: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: "none",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },

  switchRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 12,
    alignItems: "center",
  },

  switch: (active) => ({
    width: 45,
    height: 24,
    borderRadius: 20,
    background: active ? "#14D9C4" : "#94a3b8",
    cursor: "pointer",
    position: "relative",
  }),

  footer: {
    marginTop: 20,
    display: "flex",
    justifyContent: "flex-end",
  },

  saveBtn: {
    padding: "12px 18px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
};