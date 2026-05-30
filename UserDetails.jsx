import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useOutletContext } from "react-router-dom";

export default function UserDetails() {
  const { id } = useParams();
  const { lang } = useOutletContext() || {};

  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("all");

  const isAr = lang === "ar";
  const isMobile = window.innerWidth < 768;

  const t = {
    en: {
      income: "Income",
      expense: "Expense",
      balance: "Balance",
      transactions: "Transactions",
      all: "ALL",
      incomeBtn: "INCOME",
      expenseBtn: "EXPENSE",
      loading: "Loading...",
      incomeType: "income",
      expenseType: "expense",
    },
    ar: {
      income: "الدخل",
      expense: "المصروفات",
      balance: "الرصيد",
      transactions: "المعاملات",
      all: "الكل",
      incomeBtn: "دخل",
      expenseBtn: "مصروف",
      loading: "جاري التحميل...",
      incomeType: "دخل",
      expenseType: "مصروف",
    },
  }[lang || "en"];

  const baseUrl = "https://pickod.online";
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        };

        const userRes = await axios.get(
          `${baseUrl}/api/admin/users`,
          { headers }
        );

        const users = userRes.data?.data || userRes.data || [];

        setUser(users.find((u) => u.id == id));

        const transRes = await axios.get(
          `${baseUrl}/api/admin/users/${id}/transactions`,
          { headers }
        );

        setTransactions(transRes.data?.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [id]);

  const filtered = transactions.filter((t) => {
    if (filter === "all") return true;
    return t.transaction_type === filter;
  });

  const income = transactions
    .filter((t) => t.transaction_type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expense = transactions
    .filter((t) => t.transaction_type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  const balance = income - expense;

  const formatDate = (d) =>
    new Date(d).toLocaleString(isAr ? "ar-EG" : "en-US");

  if (!user) {
    return <div style={styles.loading}>{t.loading}</div>;
  }

  return (
    <div style={styles.page}>
      {/* USER CARD */}
      <div style={styles.userCard(isMobile)}>
        <div style={styles.avatar}>
          {user?.first_name?.[0]}
          {user?.last_name?.[0]}
        </div>

        <div>
          <h2 style={styles.userName(isMobile)}>
            👤 {user?.first_name} {user?.last_name}
          </h2>

          <p style={styles.userEmail}>📧 {user?.email}</p>
        </div>
      </div>

      {/* SUMMARY */}
      <div style={styles.summaryGrid}>
        <div style={{ ...styles.card, borderLeft: "4px solid #22c55e" }}>
          <h4>{t.income}</h4>
          <p style={{ color: "#22c55e", margin: 0 }}>
            💰 {income.toFixed(2)}
          </p>
        </div>

        <div style={{ ...styles.card, borderLeft: "4px solid #ef4444" }}>
          <h4>{t.expense}</h4>
          <p style={{ color: "#ef4444", margin: 0 }}>
            💸 {expense.toFixed(2)}
          </p>
        </div>

        <div style={{ ...styles.card, borderLeft: "4px solid #3b82f6" }}>
          <h4>{t.balance}</h4>
          <p style={{ margin: 0, color: balance >= 0 ? "#22c55e" : "#ef4444" }}>
            📊 {balance.toFixed(2)}
          </p>
        </div>
      </div>

      {/* FILTER */}
      <div style={styles.filters}>
        <button onClick={() => setFilter("all")} style={styles.btn(filter === "all", "#3b82f6")}>
          {t.all}
        </button>

        <button onClick={() => setFilter("income")} style={styles.btn(filter === "income", "#22c55e")}>
          {t.incomeBtn}
        </button>

        <button onClick={() => setFilter("expense")} style={styles.btn(filter === "expense", "#ef4444")}>
          {t.expenseBtn}
        </button>
      </div>

      {/* TRANSACTIONS */}
      <h3>{t.transactions}</h3>

      <div style={styles.list}>
        {filtered.map((tItem) => (
          <div key={tItem.id} style={styles.txCard}>
            <div style={styles.txTop}>
              <span>💵 {tItem.amount}</span>

              <span
                style={{
                  color:
                    tItem.transaction_type === "income"
                      ? "#22c55e"
                      : "#ef4444",
                  fontWeight: "bold",
                }}
              >
                {tItem.transaction_type === "income"
                  ? t.incomeType
                  : t.expenseType}
              </span>
            </div>

            <div style={styles.date}>
              🕒 {formatDate(tItem.created_at)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: 16,
    color: "var(--text-primary)",
    maxWidth: 1100,
    margin: "0 auto",
  },

  loading: {
    padding: 40,
    textAlign: "center",
  },

  userCard: (isMobile) => ({
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    alignItems: "center",
    textAlign: isMobile ? "center" : "left",
    gap: 15,
    background: "var(--bg-secondary)",
    padding: 16,
    borderRadius: 18,
    marginBottom: 18,
  }),

  avatar: {
    width: 60,
    height: 60,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#3b82f6,#6366f1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "bold",
  },

  userName: (isMobile) => ({
    margin: 0,
    fontSize: isMobile ? 18 : 24,
  }),

  userEmail: {
    opacity: 0.7,
    marginTop: 6,
    wordBreak: "break-word",
  },

  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 12,
  },

  card: {
    background: "var(--bg-secondary)",
    padding: 14,
    borderRadius: 14,
  },

  filters: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    margin: "18px 0",
  },

  btn: (active, color) => ({
    padding: "10px 14px",
    borderRadius: 10,
    border: `1px solid ${color}`,
    cursor: "pointer",
    background: active ? color : "transparent",
    color: active ? "#fff" : "inherit",
    transition: "0.2s",
  }),

  list: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  txCard: {
    background: "var(--bg-secondary)",
    padding: 14,
    borderRadius: 14,
  },

  txTop: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },

  date: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 8,
  },
}; 