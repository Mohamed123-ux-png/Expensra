import React, { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext, useNavigate } from "react-router-dom";

export default function User() {
  const { lang } = useOutletContext() || {};
  const navigate = useNavigate();

  /* RESPONSIVE */
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [users, setUsers] = useState([]);
  const [type, setType] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const baseUrl = "https://pickod.online";
  const token = localStorage.getItem("token");

  const t = {
    en: {
      title: "Users",
      search: "Search users...",
      all: "All",
      normal: "Normal",
      premium: "Premium",
      admin: "Admin",
      loading: "Loading...",
      empty: "No users found 😢",
      error: "Failed to load users",
    },
    ar: {
      title: "المستخدمين",
      search: "ابحث عن مستخدم...",
      all: "الكل",
      normal: "عادي",
      premium: "مميز",
      admin: "أدمن",
      loading: "جاري التحميل...",
      empty: "مفيش مستخدمين 😢",
      error: "حصل خطأ في تحميل المستخدمين",
    },
  }[lang || "en"];

  /* FETCH USERS */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        let url = `${baseUrl}/api/admin/users`;

        if (type !== "all") {
          url = `${baseUrl}/api/admin/users/${type}`;
        }

        const res = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        const data = Array.isArray(res.data)
          ? res.data
          : res.data?.users || res.data?.data || [];

        setUsers(data);
      } catch (err) {
        console.log(err);
        setError(t.error);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [type, token]);

  /* SEARCH FILTER */
  const filtered = users.filter((u) => {
    const fullName = `${u.first_name || ""} ${u.last_name || ""}`.toLowerCase();
    const email = (u.email || "").toLowerCase();
    const q = search.toLowerCase();

    return fullName.includes(q) || email.includes(q);
  });

  /* GET NAME */
  const getFullName = (u) => {
    const name = `${u.first_name || ""} ${u.last_name || ""}`.trim();
    return name || u.email || "User";
  };

  /* ROLE FORMAT */
  const formatRole = (u) => {
    const role = u.system_role || u.role || u.type || u.user_type;

    if (!role) return "🧾 Normal";

    const r = role.toLowerCase();

    if (r.includes("admin")) return "🧑‍💼 Admin";
    if (r.includes("premium")) return "⭐ Premium";

    return "🧾 Normal";
  };

  return (
    <div style={styles.page(isMobile)}>
      {/* HEADER */}
      <div style={styles.header(isMobile)}>
        <h1 style={styles.title(isMobile)}>{t.title}</h1>

        <div style={styles.countBox}>
          👥 {filtered.length}
        </div>
      </div>

      {/* SEARCH */}
      <input
        placeholder={t.search}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input(isMobile)}
      />

      {/* FILTERS */}
      <div style={styles.filters(isMobile)}>
        <button onClick={() => setType("all")} style={{ ...styles.btn(isMobile), ...(type === "all" ? styles.activeBtn : {}) }}>
          {t.all}
        </button>

        <button onClick={() => setType("normal")} style={{ ...styles.btn(isMobile), ...(type === "normal" ? styles.activeBtn : {}) }}>
          {t.normal}
        </button>

        <button onClick={() => setType("premium")} style={{ ...styles.btn(isMobile), ...(type === "premium" ? styles.activeBtn : {}) }}>
          {t.premium}
        </button>

        <button onClick={() => setType("admin")} style={{ ...styles.btn(isMobile), ...(type === "admin" ? styles.activeBtn : {}) }}>
          {t.admin}
        </button>
      </div>

      {/* STATUS */}
      {loading && <p style={styles.loading}>{t.loading}</p>}
      {error && <p style={styles.error}>{error}</p>}
      {!loading && filtered.length === 0 && <p style={styles.empty}>{t.empty}</p>}

      {/* USERS */}
      <div style={styles.grid(isMobile)}>
        {filtered.map((u) => (
          <div
            key={u.id}
            style={styles.card(isMobile)}
            onClick={() => navigate(`/app/users/${u.id}`)}
          >
            <div style={styles.top}>
              <div style={styles.avatar(isMobile)}>
                {getFullName(u)[0]?.toUpperCase()}
              </div>

              <div style={{ minWidth: 0, flex: 1 }}>
                <h3 style={styles.line(isMobile)}>
                  👤 {getFullName(u)}
                </h3>

                <p style={styles.email(isMobile)}>
                  📧 {u.email || "No email"}
                </p>
              </div>
            </div>

            <div style={styles.roleBox}>
              {formatRole(u)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: (isMobile) => ({
    padding: isMobile ? 10 : 20,
    color: "var(--text-primary)",
    overflowX: "hidden",
  }),

  header: (isMobile) => ({
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    justifyContent: "space-between",
    alignItems: isMobile ? "flex-start" : "center",
    gap: 12,
    marginBottom: 20,
  }),

  title: (isMobile) => ({
    fontSize: isMobile ? 24 : 30,
    fontWeight: "bold",
    margin: 0,
  }),

  countBox: {
    background: "linear-gradient(135deg,#3b82f6,#6366f1)",
    padding: "10px 16px",
    borderRadius: 12,
    color: "#fff",
    fontWeight: "bold",
  },

  input: (isMobile) => ({
    width: "100%",
    padding: isMobile ? 12 : 14,
    marginBottom: 15,
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "var(--bg-secondary)",
    color: "var(--text-primary)",
    outline: "none",
  }),

  filters: (isMobile) => ({
    display: "flex",
    gap: 10,
    marginBottom: 25,
    flexWrap: "wrap",
  }),

  btn: (isMobile) => ({
    padding: isMobile ? "8px 14px" : "9px 16px",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "var(--bg-secondary)",
    cursor: "pointer",
    color: "var(--text-primary)",
    fontWeight: "bold",
  }),

  activeBtn: {
    background: "#3b82f6",
    color: "#fff",
  },

  loading: { color: "#60a5fa", fontWeight: "bold" },
  error: { color: "#ef4444", fontWeight: "bold" },
  empty: { color: "#aaa" },

  grid: (isMobile) => ({
    display: "grid",
    gridTemplateColumns: isMobile
      ? "1fr"
      : "repeat(auto-fit,minmax(260px,1fr))",
    gap: 18,
  }),

  card: (isMobile) => ({
    padding: isMobile ? 15 : 18,
    borderRadius: 18,
    background: "var(--bg-secondary)",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.05)",
  }),

  top: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  avatar: (isMobile) => ({
    width: isMobile ? 46 : 52,
    height: isMobile ? 46 : 52,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#3b82f6,#6366f1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "bold",
  }),

  line: (isMobile) => ({
    margin: 0,
    fontSize: isMobile ? 14 : 15,
    fontWeight: "bold",
  }),

  email: (isMobile) => ({
    marginTop: 5,
    opacity: 0.7,
    fontSize: isMobile ? 12 : 13,
  }),

  roleBox: {
    marginTop: 10,
    background: "rgba(59,130,246,0.1)",
    color: "#60a5fa",
    padding: "8px 12px",
    borderRadius: 10,
    display: "inline-block",
    fontWeight: "bold",
    fontSize: 13,
  },
}; 