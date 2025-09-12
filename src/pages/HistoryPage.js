import React from "react";

const history = [
  {
    id: 1,
    date: "2023-03-15",
    hospital: "City Hospital",
    diagnosis: "Fever",
    medicines: "Paracetamol, ORS",
  },
  {
    id: 2,
    date: "2023-05-10",
    hospital: "Green Valley Clinic",
    diagnosis: "Fracture",
    medicines: "Painkillers, Calcium tablets",
  },
];

export default function HistoryPage() {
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
        🏥 Medical History
      </h1>

      <div
        style={{
          display: "grid",
          gap: "20px",
          maxWidth: "700px",
        }}
      >
        {history.map((visit) => (
          <div
            key={visit.id}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", marginBottom: "8px" }}>
              {visit.hospital}
            </h2>
            <p><strong>Date:</strong> {visit.date}</p>
            <p><strong>Diagnosis:</strong> {visit.diagnosis}</p>
            <p><strong>Medicines:</strong> {visit.medicines}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
