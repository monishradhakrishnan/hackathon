import React from "react";
import PatientCard from "../components/PatientCard";
import patient from "../data/patient";

export default function HomePage() {
  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f9fafb", // light gray background
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "1.75rem",
          fontWeight: "bold",
          color: "#1f2937",
          marginBottom: "20px",
        }}
      >
        🏠 Dashboard
      </h1>

      {/* Patient Info Card */}
      <PatientCard patient={patient} />
    </div>
  );
}
