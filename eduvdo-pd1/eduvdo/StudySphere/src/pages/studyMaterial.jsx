import React from "react";
import PageLayout from "../components/PageLayout";
import {useNavigate} from "react-router-dom";

const StudyMaterial = () => {
  const navigate=useNavigate();
  return (
    <PageLayout>
      <section>
        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 18 }}>
          <div style={{ fontSize: 22, fontWeight: 800 }}>Study Material</div>
          <div style={{ color: "#6b7280" }}>Board‑oriented topic lists, quick notes and worked examples.</div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: 16,
          }}
        >
          <div
            onClick={() => navigate("/boards")}
            style={{
              borderRadius: 14,
              padding: 14,
              background: "white",
              boxShadow: "0 10px 30px rgba(15,23,42,0.08)",
              cursor: "pointer",        // only addition
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: 6 }}>
              Topics by board
            </div>
            <div style={{ color: "#6b7280" }}>
              CBSE / ICSE / State boards — curated content for classes 10–12.
            </div>
          </div>


          <div style={{ borderRadius: 14, padding: 14, background: "white", boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Key points</div>
            <div style={{ color: "#6b7280" }}>Concise summaries for last‑minute revision.</div>
          </div>

          <div style={{ borderRadius: 14, padding: 14, background: "white", boxShadow: "0 10px 30px rgba(15,23,42,0.08)" }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Worked examples</div>
            <div style={{ color: "#6b7280" }}>Step‑by‑step solutions for typical exam questions.</div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default StudyMaterial;
