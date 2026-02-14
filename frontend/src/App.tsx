import { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  if (isLoggedIn) {
    return <Dashboard onLogout={() => setIsLoggedIn(false)} />;
  }

  return showLogin ? (
    <Login
      onLogin={() => setIsLoggedIn(true)}
      onSwitch={() => setShowLogin(false)}
    />
  ) : (
    <Register onSwitch={() => setShowLogin(true)} />
  );
}

export default App;
