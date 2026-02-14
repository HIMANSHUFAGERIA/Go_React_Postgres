import { useEffect, useState } from "react";
import { api } from "../api";

interface Props {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: Props) {
  const [data, setData] = useState("");

  useEffect(() => {
    api.getProtectedData()
      .then(setData)
      .catch(() => {
        alert("Unauthorized");
        onLogout();
      });
  }, []);

  return (
    <div>
      <h2>Dashboard (Protected)</h2>

      <p>{data}</p>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          onLogout();
        }}
      >
        Logout
      </button>
    </div>
  );
}
