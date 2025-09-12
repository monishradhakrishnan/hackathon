import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function BottomNavbar() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "🏠 Home" },
    { path: "/certificates", label: "📜 Certificates" },
    { path: "/history", label: "📖 History" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        background: "#ffffff",
        boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
        display: "flex",
        justifyContent: "space-around",
        padding: "12px 0",
        fontFamily: "Arial, sans-serif",
        zIndex: 1000,
      }}
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: isActive ? "bold" : "normal",
              color: isActive ? "#ef4444" : "#374151",
              transition: "0.3s",
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
