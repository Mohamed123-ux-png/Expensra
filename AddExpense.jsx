import React, { useState, useContext } from "react";
import { useOutletContext } from "react-router-dom";
import { ExpenseContext } from "../context/ExpenseContext";

export default function AddExpense() {
  const { lang } = useOutletContext() || {};
  const isAr = lang === "ar";

  const { expenses = [], setExpenses } = useContext(ExpenseContext);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const t = {
    en: {
      title: "💰 Add Expense",
      amount: "Amount",
      category: "Category",
      add: "+ Add Expense",
      tip: "Tip",
      tipText: "Track your expenses daily to control your budget.",
      motivation: "Motivation",
      motivationText: "Small savings today = big money tomorrow 💸",
    },
    ar: {
      title: "💰 إضافة مصروف",
      amount: "المبلغ",
      category: "الفئة",
      add: "+ إضافة مصروف",
      tip: "💡 نصيحة",
      tipText: "تابع مصاريفك يوميًا علشان تتحكم في ميزانيتك.",
      motivation: "🔥 تحفيز",
      motivationText: "توفير بسيط النهارده = فلوس كتير بكرة 💸",
    },
  }[lang || "en"];

  const handleAdd = (e) => {
    e.preventDefault();

    if (!amount || !category || !date) return;

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      category: category.trim(),
      date,
    };

    setExpenses([...expenses, newExpense]);

    setAmount("");
    setCategory("");
    setDate("");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* LEFT */}
        <div style={styles.left}>
          <h1 style={styles.title}>{t.title}</h1>

          <div style={styles.preview}>${amount || "0.00"}</div>

          <form style={styles.form} onSubmit={handleAdd}>
            <input
              type="number"
              placeholder={t.amount}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                ...styles.input,
                textAlign: isAr ? "right" : "left",
              }}
            />

            <input
              type="text"
              placeholder={t.category}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                ...styles.input,
                textAlign: isAr ? "right" : "left",
              }}
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={styles.input}
            />

            <button type="submit" style={styles.button}>
              {t.add}
            </button>
          </form>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>
          <div style={styles.rightBox}>
            <h2>{t.tip}</h2>
            <p>{t.tipText}</p>
          </div>

          <div style={styles.rightBox}>
            <h2>{t.motivation}</h2>
            <p>{t.motivationText}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  // 🔥 ثابت 100% بدون RTL layout changes
  page: {
    minHeight: "100vh",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    padding: "25px",
    boxSizing: "border-box",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr", // 🔥 ثابت في اللغتين
    gap: "25px",
    width: "100%",
  },

  left: {
    background: "var(--bg-secondary)",
    borderRadius: "25px",
    padding: "40px",
    boxShadow: "0 25px 80px var(--shadow-color)",
    border: "1px solid var(--border-color)",
    display: "flex",
    flexDirection: "column",
  },

  right: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  rightBox: {
    background: "var(--bg-secondary)",
    padding: "22px",
    borderRadius: "18px",
    border: "1px solid var(--border-color)",
    boxShadow: "0 10px 30px var(--shadow-color)",
  },

  title: {
    fontSize: "32px",
    marginBottom: "15px",
    fontWeight: "bold",
  },

  preview: {
    fontSize: "60px",
    fontWeight: "bold",
    marginBottom: "35px",
    color: "var(--success)",
    textAlign: "center",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    width: "100%",
  },

  input: {
    padding: "15px",
    borderRadius: "14px",
    border: "1px solid var(--border-color)",
    background: "var(--bg-primary)",
    color: "var(--text-primary)",
    outline: "none",
    fontSize: "15px",
    width: "100%",
    boxSizing: "border-box",
  },

  button: {
    padding: "15px",
    borderRadius: "14px",
    border: "none",
    background: "var(--accent)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },
};