import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import User from "./pages/User";
import UserDetails from "./pages/UserDetails";
import Login from "./pages/Login";
import Settings from "./pages/Setting"; // ✅ ADD THIS
import MainLayout from "./layouts/Mainlayout.jsx";

import { ExpenseProvider } from "./context/ExpenseContext";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  const [lang, setLang] = useState(
    localStorage.getItem("lang") || "en"
  );

  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("lang", lang);

    document.documentElement.dir =
      lang === "ar" ? "rtl" : "ltr";

    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <ExpenseProvider>
      <Router>
        <Routes>

          {/* ROOT */}
          <Route
            path="/"
            element={
              <Navigate
                to={token ? "/app" : "/login"}
                replace
              />
            }
          />

          {/* LOGIN */}
          <Route
            path="/login"
            element={
              token ? (
                <Navigate to="/app" replace />
              ) : (
                <Login setToken={setToken} />
              )
            }
          />

          {/* APP */}
          <Route
            path="/app"
            element={
              token ? (
                <MainLayout
                  theme={theme}
                  setTheme={setTheme}
                  lang={lang}
                  setLang={setLang}
                  setToken={setToken}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          >
            <Route index element={<Dashboard />} />

            <Route path="users" element={<User />} />
            <Route path="users/:id" element={<UserDetails />} />

            {/* ✅ SETTINGS ROUTE */}
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* FALLBACK */}
          <Route
            path="*"
            element={
              <Navigate
                to={token ? "/app" : "/login"}
                replace
              />
            }
          />

        </Routes>
      </Router>
    </ExpenseProvider>
  );
}

export default App;