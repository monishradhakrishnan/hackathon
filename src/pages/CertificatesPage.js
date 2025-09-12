import React from "react";

const certificates = [
  { id: 1, name: "COVID-19 Test", date: "2023-01-12" },
  { id: 2, name: "Blood Test", date: "2023-02-05" },
  { id: 3, name: "X-Ray Report", date: "2023-04-20" },
];

export default function CertificatesPage() {
  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f9fafb",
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
        📜 Certificates
      </h1>

      <div
        style={{
          display: "grid",
          gap: "20px",
          maxWidth: "600px",
        }}
      >
        {certificates.map((cert) => (
          <div
            key={cert.id}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", marginBottom: "8px" }}>
              {cert.name}
            </h2>
            <p><strong>Date:</strong> {cert.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
