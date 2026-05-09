
import "../App.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const PageLayout = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div style={{
      fontFamily:
        "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      margin: 0,
      padding: 0,
      width: "100%",
      minHeight: "100vh",
      overflowX: "hidden",
      background:
        "radial-gradient(circle at 0% 0%, #fef3c7 0, #fde68a 35%, #f97316 80%, #f97316 100%)",
    }}>
      {/* HEADER */}
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 24px" }}>
        <div
          style={{
            backgroundColor: "rgba(17,24,39,0.96)",
            color: "white",
            borderRadius: 999,
            padding: "8px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            flexWrap: "wrap",
            boxShadow: "0 18px 50px rgba(15,23,42,0.55)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: colors.dark,
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              ss
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 18 }}>StudySphere</div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>Learn • Practice • Revise</div>
            </div>
          </div>

          <nav style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={() => navigate("/")}
              style={{
                background: "transparent",
                border: "none",
                color: "#e5e7eb",
                textTransform: "uppercase",
                fontSize: 13,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Home
            </button>

            {!user ? (
              <button
                onClick={() => navigate("/login")}
                style={{
                  borderRadius: 999,
                  padding: "8px 16px",
                  background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                  color: colors.dark,
                  fontWeight: 700,
                  fontSize: 13,
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
                }}
              >
                Login / Sign up
              </button>
            ) : (
              <button
                onClick={handleLogout}
                style={{
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.8)",
                  background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                  padding: "8px 16px",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                  color: colors.dark,
                  whiteSpace: "nowrap",
                }}
              >
                Logout
              </button>
            )}
          </nav>

        </div>
      </header>

      {/* PAGE CONTENT */}
      <main style={{ maxWidth: 1180, margin: "24px auto 40px", padding: "0 24px 60px", boxSizing: "border-box" }}>{children}</main>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#020617", color: "#e5e7eb", marginTop: 0, paddingTop: 32 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px 24px", display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 32, fontSize: 12 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "radial-gradient(circle at 30% 30%,#facc15,#f97316)", display: "flex", alignItems: "center", justifyContent: "center", color: "#111827", fontWeight: 800 }}>ss</div>
              <div style={{ fontWeight: 700 }}>StudySphere</div>
            </div>
            <p style={{ margin: 0, color: "#9ca3af", lineHeight: 1.5 }}>A focused learning space for classes 10–12: videos, compilers and practice tools crafted to match your board syllabus.</p>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Company</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#9ca3af", lineHeight: 1.7 }}>
              <li>About StudySphere</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Explore</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#9ca3af", lineHeight: 1.7 }}>
              <li>Board‑wise study plans</li>
              <li>Practice sets</li>
              <li>Live classes</li>
              <li>Revision roadmaps</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Tools</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#9ca3af", lineHeight: 1.7 }}>
              <li>Multi‑language compiler</li>
              <li>MCQ &amp; quiz engine</li>
              <li>Flashcards &amp; notes</li>
              <li>Video uploader</li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #111827", marginTop: 16, padding: "10px 24px 14px", textAlign: "center", fontSize: 11, color: "#6b7280" }}>© {new Date().getFullYear()} StudySphere. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default PageLayout;
