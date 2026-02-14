import { useState } from "react";
import { api } from "../api";

interface Props {
  onLogin: () => void;
  onSwitch: () => void;
}

export default function Login({ onLogin, onSwitch }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await api.login(email, password);
      localStorage.setItem("token", data.token);
      onLogin();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p onClick={onSwitch} style={{ cursor: "pointer", color: "blue" }}>
        Don't have an account? Register
      </p>
    </div>
  );
}
