import React from "react";

export default function PatientCard({ patient }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
        maxWidth: "400px",
      }}
    >
      <h2
        style={{
          fontSize: "1.25rem",
          fontWeight: "bold",
          color: "#111827",
          marginBottom: "10px",
        }}
      >
        Patient Details
      </h2>
      <p><strong>ID:</strong> {patient.id}</p>
      <p><strong>Name:</strong> {patient.name}</p>
      <p><strong>Contact:</strong> {patient.contact}</p>
      <p><strong>Address:</strong> {patient.address}</p>
      <p><strong>Relative:</strong> {patient.relative}</p>
    </div>
  );
}
