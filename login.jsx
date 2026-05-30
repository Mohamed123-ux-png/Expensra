import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ FIX: responsive isMobile
  const [isMobile, setIsMobile] = useState(
    window.innerWidth < 768
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "https://pickod.online/api/login",
        { email, password },
        {
          headers: {
            Accept: "application/json",
          },
        }
      );

      const token =
        res.data.access_token || res.data.token;

      const user = res.data.user;

      // ✅ safety check
      if (!token) {
        setError("Invalid login response");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      navigate("/app");
    } catch (err) {
      console.log(err);
      setError("Login Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container(isMobile)}>
      {/* LEFT SIDE */}
      {!isMobile && (
        <div style={styles.left}>
          <div style={styles.overlay}></div>
          <div style={styles.leftGlow}></div>

          <div style={styles.leftContent}>
            <div style={styles.badge}>
              ⚡ Smart Admin Dashboard
            </div>

            <h1 style={styles.bigTitle}>
              Manage Everything
              <br />
              In One Place.
            </h1>

            <p style={styles.bigText}>
              Track users, monitor transactions,
              analyze reports and control your
              platform with a modern experience.
            </p>

            <div style={styles.stats}>
              <div style={styles.statCard}>
                <h3>12K+</h3>
                <p>Transactions</p>
              </div>

              <div style={styles.statCard}>
                <h3>2.4K</h3>
                <p>Users</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RIGHT SIDE */}
      <div style={styles.right(isMobile)}>
        <div style={styles.glow1}></div>
        <div style={styles.glow2}></div>

        <form
          onSubmit={handleLogin}
          style={styles.card(isMobile)}
        >
          <div style={styles.logo}>⚡</div>

          <h2 style={styles.title}>
            Welcome Back
          </h2>

          <p style={styles.subtitle}>
            Login to continue to dashboard
          </p>

          {/* ERROR */}
          {error && (
            <p style={styles.error}>{error}</p>
          )}

          {/* EMAIL */}
          <div style={styles.inputBox}>
            <FaEnvelope style={styles.icon} />

            <input
              style={styles.input}
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          {/* PASSWORD */}
          <div style={styles.inputBox}>
            <FaLock style={styles.icon} />

            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            style={styles.button}
            disabled={loading}
          >
            {loading ? (
              "Logging in..."
            ) : (
              <>
                Login <FaArrowRight />
              </>
            )}
          </button>

          <p style={styles.footer}>
            Secure access • Pickod Dashboard
          </p>
        </form>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  container: (isMobile) => ({
    minHeight: "100vh",
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    background: "#020617",
    overflow: "hidden",
    fontFamily: "sans-serif",
  }),

  left: {
    flex: 1,
    position: "relative",
    background:
      "url('https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop') center/cover",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 50,
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to bottom right, rgba(2,6,23,.92), rgba(15,23,42,.82))",
  },

  leftGlow: {
    position: "absolute",
    width: 350,
    height: 350,
    borderRadius: "50%",
    background: "#3b82f6",
    filter: "blur(120px)",
    opacity: 0.2,
    top: -100,
    right: -100,
  },

  leftContent: {
    position: "relative",
    zIndex: 2,
    color: "#fff",
    maxWidth: 520,
  },

  badge: {
    display: "inline-block",
    padding: "8px 16px",
    borderRadius: 30,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.08)",
    marginBottom: 24,
    fontSize: 13,
    color: "#cbd5e1",
    backdropFilter: "blur(10px)",
  },

  bigTitle: {
    fontSize: 58,
    lineHeight: 1.1,
    marginBottom: 18,
    fontWeight: "800",
    color: "#fff",
  },

  bigText: {
    fontSize: 18,
    lineHeight: 1.8,
    color: "#cbd5e1",
    marginBottom: 35,
  },

  stats: {
    display: "flex",
    gap: 18,
  },

  statCard: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: "18px 24px",
    backdropFilter: "blur(10px)",
    minWidth: 130,
    color: "#fff",
  },

  right: (isMobile) => ({
    width: isMobile ? "100%" : 470,
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top right,#111827,#020617 70%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: isMobile ? 18 : 30,
    position: "relative",
  }),

  glow1: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: "50%",
    background: "#3b82f6",
    filter: "blur(120px)",
    opacity: 0.25,
    top: -80,
    right: -60,
  },

  glow2: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: "50%",
    background: "#8b5cf6",
    filter: "blur(120px)",
    opacity: 0.2,
    bottom: -70,
    left: -60,
  },

  card: (isMobile) => ({
    width: "100%",
    maxWidth: isMobile ? "100%" : 360,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    padding: isMobile ? "24px 18px" : "28px 24px",
    borderRadius: 28,
    backdropFilter: "blur(18px)",
    boxShadow: "0 20px 50px rgba(0,0,0,.45)",
    zIndex: 2,
  }),

  logo: {
    width: 64,
    height: 64,
    borderRadius: 20,
    background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    fontSize: 26,
  },

  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 14,
  },

  error: {
    color: "#ef4444",
    fontSize: 13,
  },

  inputBox: {
    height: 54,
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.03)",
    borderRadius: 16,
    padding: "0 16px",
    border: "1px solid rgba(255,255,255,0.05)",
  },

  icon: {
    color: "#94a3b8",
    marginRight: 12,
  },

  input: {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#fff",
  },

  button: {
    height: 55,
    border: "none",
    borderRadius: 16,
    background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  footer: {
    textAlign: "center",
    color: "#64748b",
    fontSize: 13,
  },
};