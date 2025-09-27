"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      router("/login");
    } else {
      setError(data.error || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className={`auth-container ${loaded ? "fade-in" : ""}`}>
      <h2 className="title">Create an Account 📝</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
        <p className="redirect-text">
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>

      <style jsx>{`
        .auth-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #000, #111);
          color: #fff;
          font-family: 'Segoe UI', sans-serif;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .fade-in {
          opacity: 1;
          transform: translateY(0);
        }

        .title {
          font-size: 2.5rem;
          color: #32CD32;
          margin-bottom: 30px;
          text-shadow: 0 0 10px #32CD32aa;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 300px;
          background-color: #1a1a1a;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 255, 128, 0.1);
        }

        input {
          padding: 12px;
          font-size: 1rem;
          border-radius: 8px;
          border: none;
          background-color: #333;
          color: #fff;
          outline: none;
          transition: all 0.3s ease;
        }

        input:focus {
          background-color: #444;
          box-shadow: 0 0 0 2px #32CD32aa;
        }

        button {
          padding: 12px;
          font-size: 1rem;
          background-color: #32CD32;
          color: #fff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.2s ease;
        }

        button:hover {
          background-color: #28a428;
          transform: scale(1.03);
        }

        .redirect-text {
          margin-top: 10px;
          text-align: center;
          color: #aaa;
        }

        a {
          color: #32CD32;
          text-decoration: underline;
          transition: color 0.3s ease;
        }

        a:hover {
          color: #48ff48;
        }

        .error {
          color: red;
          font-size: 1rem;
          margin-bottom: 15px;
        }
      `}</style>
    </div>
  );
}
