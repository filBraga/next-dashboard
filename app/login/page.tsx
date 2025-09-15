"use client";

import React, { useState } from "react";
import styles from "./login.module.css";
import axiosClient from "../(service)/axios_client";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Por favor, preencha email e senha.");
      return;
    }
    setError("");
    try {
      const response = await axiosClient.post("/auth/login", {
        username: email,
        password: password,
      });
      // Exemplo: salvar token ou redirecionar
      // localStorage.setItem('token', response.data.token);
      alert(response.data.message);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Erro ao fazer login. Verifique suas credenciais."
      );
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <div className={styles.error}>{error}</div>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
