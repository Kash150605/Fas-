import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import OutfitFlow from "./pages/OutfitFlow";
import PairOutfit from "./pages/PairOutfit";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("fashintel_user");
    if (stored) {
      setUser(JSON.parse(stored));
      setPage("dashboard");
    }
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem("fashintel_user", JSON.stringify(userData));
    setUser(userData);
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("fashintel_user");
    setUser(null);
    setPage("login");
  };

  const updateUser = (updatedData) => {
    const merged = { ...user, ...updatedData };
    localStorage.setItem("fashintel_user", JSON.stringify(merged));
    setUser(merged);
  };

  return (
    <div className="app">
      {page === "login" && (
        <Login onLogin={handleLogin} onSwitch={() => setPage("register")} />
      )}
      {page === "register" && (
        <Register onRegister={handleLogin} onSwitch={() => setPage("login")} />
      )}
      {page === "dashboard" && user && (
        <Dashboard
          user={user}
          onLogout={handleLogout}
          onStartOutfit={() => setPage("outfit")}
          onPairOutfit={() => setPage("pair")}
        />
      )}
      {page === "outfit" && user && (
        <OutfitFlow
          user={user}
          updateUser={updateUser}
          onBack={() => setPage("dashboard")}
        />
      )}
      {page === "pair" && user && (
        <PairOutfit user={user} onBack={() => setPage("dashboard")} />
      )}
    </div>
  );
}
