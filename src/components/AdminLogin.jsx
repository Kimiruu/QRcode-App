import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import './AdminLogin.scss';

export default function AdminLogin() {
  const [email, setEmail] = useState("admin@admin.com");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem("isAdmin", "true");

      const from = location.state?.from || "/dashboard";
      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
      alert("Mot de passe ou email incorrect !");
      localStorage.removeItem("isAdmin");
    }
  };

  return (
    <div className="admin-login-container">
      <h2>Connexion Admin</h2>
      <form onSubmit={handleLogin} className="admin-login-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "0.5rem", marginBottom: "1rem" }}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "0.5rem", marginBottom: "1rem" }}
        />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}