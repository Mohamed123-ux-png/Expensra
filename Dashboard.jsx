import React, { useState, useEffect } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import {
  FiUsers,
  FiUserCheck,
  FiStar,
  FiShield,
  FiBell,
  FiSearch,
  FiFilter,
} from "react-icons/fi";

function Dashboard() {
  let lang = "en";
  let theme = "light";

  try {
    const context = useOutletContext();
    lang = context?.lang || "en";
    theme = context?.theme || "light";
  } catch {}

  const isDark = theme === "dark";
  const isMobile = window.innerWidth < 768;

  /* ================= STATES ================= */

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [adminCount, setAdminCount] = useState(0);

  const [counts, setCounts] = useState({
    normal: 0,
    premium: 0,
  });

  const baseUrl = "https://pickod.online";

  /* ================= API ================= */

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const headers = {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        };

        /* GET USERS */
        const usersRes = await axios.get(
          `${baseUrl}/api/admin/users`,
          { headers }
        );

        const data = Array.isArray(usersRes.data)
          ? usersRes.data
          : usersRes.data?.users ||
            usersRes.data?.data ||
            [];

        setUsers(data);
        setFilteredUsers(data);

        /* GET ADMINS COUNT */
        const adminRes = await axios.get(
          `${baseUrl}/api/admin/users/admin/count`,
          { headers }
        );

        setAdminCount(
          adminRes.data?.count ||
            adminRes.data?.data ||
            adminRes.data ||
            0
        );

        /* COUNT PREMIUM + NORMAL */
        let normal = 0;
        let premium = 0;

        data.forEach((u) => {
          const raw = String(
            u.type ||
              u.role ||
              u.user_type ||
              u.account_type ||
              ""
          ).toLowerCase();

          if (
            raw.includes("premium") ||
            u.is_premium === 1 ||
            u.is_premium === true
          ) {
            premium++;
          } else {
            normal++;
          }
        });

        setCounts({
          normal,
          premium,
        });
      } catch (err) {
        console.log("API ERROR => ", err);
      }
    };

    fetchData();
  }, []);

  /* ================= SEARCH ================= */

  useEffect(() => {
    const searchUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const headers = {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        };

        /* لو السيرش فاضي */
        if (!search.trim()) {
          setFilteredUsers(users);
          return;
        }

        /* SEARCH API */
        const res = await axios.get(
          `${baseUrl}/api/admin/users/search/${search}`,
          { headers }
        );

        const data = Array.isArray(res.data)
          ? res.data
          : res.data?.users ||
            res.data?.data ||
            [];

        setFilteredUsers(data);
      } catch (err) {
        console.log("SEARCH ERROR => ", err);
      }
    };

    const delay = setTimeout(() => {
      searchUsers();
    }, 400);

    return () => clearTimeout(delay);
  }, [search, users]);

  /* ================= TOTAL ================= */

  const total = users.length || 1;

  /* ================= PERCENTAGES ================= */

  const premiumPercent = (
    (counts.premium / total) *
    100
  ).toFixed(1);

  const normalPercent = (
    (counts.normal / total) *
    100
  ).toFixed(1);

  const adminPercent = (
    (adminCount / total) *
    100
  ).toFixed(1);

  /* ================= STATS ================= */

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: <FiUsers />,
      growth: "100%",
    },
    {
      title: "Premium Users",
      value: counts.premium,
      icon: <FiStar />,
      growth: `${premiumPercent}%`,
    },
    {
      title: "Normal Users",
      value: counts.normal,
      icon: <FiUserCheck />,
      growth: `${normalPercent}%`,
    },
    {
      title: "Admins",
      value: adminCount,
      icon: <FiShield />,
      growth: `${adminPercent}%`,
    },
  ];

  const growthData = [
    { name: "JUN 23", users: 120 },
    { name: "AUG 23", users: 200 },
    { name: "OCT 23", users: 300 },
    { name: "DEC 23", users: 380 },
    { name: "FEB 24", users: 470 },
    { name: "APR 24", users: 620 },
    { name: "MAY 24", users: 780 },
  ];

  return (
    <div
      style={{
        ...styles.page,
        background: isDark ? "#0b1220" : "#F4F7FA",
        color: isDark ? "#fff" : "#111",
      }}
    >
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.mainTitle}>
            hello,
            <span style={{ color: "#14D9C4" }}> ELPop</span>
          </h2>

          <p style={styles.subTitle}>
            Welcome back, system operations look healthy today.
          </p>
        </div>

        <div style={styles.headerActions}>
          <div style={styles.notify}>
            <FiBell />
            <span style={styles.dot}>2</span>
          </div>

          <button style={styles.registerBtn}>
            + Register Admin
          </button>
        </div>
      </div>

      {/* STATS */}
      <div style={styles.statsGrid}>
        {stats.map((item, i) => (
          <div key={i} style={styles.card(isDark)}>
            <div>
              <span style={styles.cardLabel}>
                {item.title}
              </span>

              <h2 style={styles.cardValue}>
                {item.value}

                <span style={styles.growth}>
                  {item.growth}
                </span>
              </h2>
            </div>

            <div style={styles.iconBox}>
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* CHART */}
      <div style={styles.chartCard(isDark)}>
        <div style={styles.chartTop}>
          <div>
            <h3 style={{ margin: 0 }}>
              User Growth
            </h3>

            <p style={styles.chartDesc}>
              Tracing the pulse of platform growth
              and user adoption.
            </p>
          </div>
        </div>

        <ResponsiveContainer
          width="100%"
          height={isMobile ? 250 : 380}
        >
          <AreaChart data={growthData}>
            <defs>
              <linearGradient
                id="colorUsers"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#14D9C4"
                  stopOpacity={0.5}
                />

                <stop
                  offset="100%"
                  stopColor="#14D9C4"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              opacity={0.1}
            />

            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="users"
              stroke="#14D9C4"
              strokeWidth={4}
              fill="url(#colorUsers)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* BOTTOM GRID */}
      <div style={styles.bottomGrid}>
        {/* USERS */}
        <div style={styles.usersCard(isDark)}>
          <div style={styles.usersTop}>
            <h3 style={{ margin: 0 }}>
              User Management
            </h3>

            <button style={styles.filterBtn}>
              <FiFilter /> Filters
            </button>
          </div>

          {/* SEARCH */}
          <div style={styles.searchBox(isDark)}>
            <FiSearch style={{ opacity: 0.6 }} />

            <input
              placeholder="Search users..."
              style={styles.searchInput(isDark)}
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          {/* TABLE */}
          <div style={styles.table}>
            <div style={styles.tableHeader}>
              <span>USER NAME</span>
              <span>EMAIL</span>
              <span>STATUS</span>
            </div>

            {filteredUsers
              .slice(0, 4)
              .map((u, i) => (
                <div
                  key={i}
                  style={styles.row(isDark)}
                >
                  <div style={styles.userCell}>
                    <div style={styles.avatar}>
                      {u.name?.charAt(0) || "U"}
                    </div>

                    <span>
                      {u.name || "User"}
                    </span>
                  </div>

                  <span style={{ opacity: 0.8 }}>
                    {u.email ||
                      "example@mail.com"}
                  </span>

                  <span
                    style={styles.activeBadge}
                  >
                    {u.is_premium
                      ? "Premium"
                      : "Normal"}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* SPENDING */}
        <div style={styles.spendingCard(isDark)}>
          <h3 style={{ marginBottom: 25 }}>
            Top Spending Categories
          </h3>

          {[
            ["🍔 Food & Dining", "$1,240.5"],
            ["🚘 Transport", "$856.20"],
            ["🏠 Rent & Utilities", "$712.40"],
            ["🎮 Entertainment", "$420.00"],
          ].map((item, i) => (
            <div key={i} style={styles.spendRow}>
              <span>{item[0]}</span>
              <strong>{item[1]}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

/* ================= STYLES ================= */

const styles = {
  page: {
    display: "flex",
    flexDirection: "column",
    gap: 22,
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 20,
  },

  mainTitle: {
    margin: 0,
    fontSize: 34,
    fontWeight: "700",
  },

  subTitle: {
    marginTop: 6,
    fontSize: 15,
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: 15,
  },

  notify: {
    width: 45,
    height: 45,
    borderRadius: "50%",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  dot: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 18,
    height: 18,
    borderRadius: "50%",
    background: "#EF4444",
    color: "#fff",
    fontSize: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  registerBtn: {
    border: "none",
    background:
      "linear-gradient(135deg,#14D9C4,#0EA5E9)",
    color: "#fff",
    padding: "13px 20px",
    borderRadius: 14,
    cursor: "pointer",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(240px,1fr))",
    gap: 18,
  },

  card: (isDark) => ({
    background: isDark ? "#111827" : "#fff",
    color: isDark ? "#fff" : "#111",
    borderRadius: 24,
    padding: 25,
    display: "flex",
    justifyContent: "space-between",
  }),

  cardLabel: {
    fontSize: 14,
    opacity: 0.7,
  },

  cardValue: {
    fontSize: 30,
    marginTop: 10,
    display: "flex",
    alignItems: "center",
    gap: 10,
  },

  growth: {
    fontSize: 14,
    color: "#22C55E",
  },

  iconBox: {
    width: 55,
    height: 55,
    borderRadius: 16,
    background: "rgba(20,217,196,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  chartCard: (isDark) => ({
    background: isDark ? "#111827" : "#fff",
    borderRadius: 28,
    padding: 25,
  }),

  chartTop: {
    marginBottom: 20,
  },

  chartDesc: {
    opacity: 0.7,
  },

  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: 20,
  },

  usersCard: (isDark) => ({
    background: isDark
      ? "linear-gradient(145deg,#111827,#0f172a)"
      : "#fff",
    borderRadius: 28,
    padding: 25,
  }),

  usersTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  filterBtn: {
    border: "none",
    padding: "10px 15px",
    borderRadius: 12,
    cursor: "pointer",
  },

  searchBox: (isDark) => ({
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "0 15px",
    height: 50,
    borderRadius: 14,
    border: "1px solid #E2E8F0",
    background: isDark ? "#0f172a" : "#f8fafc",
    marginBottom: 20,
  }),

  searchInput: (isDark) => ({
    border: "none",
    outline: "none",
    width: "100%",
    background: "transparent",
    color: isDark ? "#fff" : "#111",
  }),

  table: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },

  tableHeader: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 120px",
    fontSize: 12,
    color: "#94a3b8",
    fontWeight: "600",
    paddingBottom: 10,
    borderBottom:
      "1px solid rgba(148,163,184,0.2)",
  },

  row: (isDark) => ({
    display: "grid",
    gridTemplateColumns: "1fr 1fr 120px",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: isDark
      ? "1px solid rgba(255,255,255,0.05)"
      : "1px solid #f1f5f9",
  }),

  userCell: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    background:
      "linear-gradient(135deg,#14D9C4,#0EA5E9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "bold",
  },

  activeBadge: {
    background: "rgba(34,197,94,0.15)",
    color: "#22C55E",
    padding: "6px 12px",
    borderRadius: 20,
    width: "fit-content",
    fontSize: 12,
  },

  spendingCard: (isDark) => ({
    background: isDark ? "#111827" : "#fff",
    borderRadius: 28,
    padding: 25,
  }),

  spendRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "16px 0",
    borderBottom: "1px solid #f1f5f9",
  },
};