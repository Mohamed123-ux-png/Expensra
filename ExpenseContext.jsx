import { createContext, useState, useEffect } from "react";

export const ExpenseContext = createContext();

const defaultExpenses = [
  { id: 1, amount: 200, category: "Food", date: "2026-02-19" },
  { id: 2, amount: 100, category: "Transport", date: "2026-02-18" },
];

export function ExpenseProvider({ children }) {
  // 🔥 initialize from localStorage OR default
  const [expenses, setExpenses] = useState(() => {
    const stored = localStorage.getItem("expenses");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : defaultExpenses;
      } catch (e) {
        return defaultExpenses;
      }
    }

    return defaultExpenses;
  });

  // 💾 save every change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <ExpenseContext.Provider value={{ expenses, setExpenses }}>
      {children}
    </ExpenseContext.Provider>
  );
}