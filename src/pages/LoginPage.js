import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [patientId, setPatientId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simple validation (replace with real API call)
    if (patientId.trim() !== "" && password.trim() !== "") {
      // Save token in localStorage
      localStorage.setItem("token", "my-login-token");

      // Redirect to HomePage
      navigate("/");
    } else {
      alert("Please enter valid Patient ID and Password.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #dbeafe, #bfdbfe, #93c5fd)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#1f2937" }}>
          🏥 Patient Portal
        </h1>
        <p style={{ color: "#4b5563", marginTop: "8px", fontSize: "1.1rem" }}>
          Secure access to your healthcare records
        </p>
      </div>

      {/* Login Card */}
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          width: "350px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px", color: "#111827" }}>🔐 Login</h2>

        <input
          type="text"
          placeholder="Patient ID"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "1rem",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "1rem",
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            background: "#ef4444",
            border: "none",
            borderRadius: "8px",
            color: "white",
            fontSize: "1rem",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#dc2626")}
          onMouseOut={(e) => (e.target.style.background = "#ef4444")}
        >
          Login
        </button>

        <p style={{ marginTop: "12px" }}>
          <a
            href="#"
            style={{
              fontSize: "0.9rem",
              color: "#2563eb",
              textDecoration: "none",
            }}
            onMouseOver={(e) => (e.target.style.textDecoration = "underline")}
            onMouseOut={(e) => (e.target.style.textDecoration = "none")}
          >
            Forgot Password?
          </a>
        </p>
      </div>
    </div>
  );
}
