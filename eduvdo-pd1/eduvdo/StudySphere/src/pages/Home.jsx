import React, { useEffect, useState } from "react";
import "../index.css";
import "../App.css";
import { useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";



const basePage = {
  fontFamily:
    "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  margin: 0,
  padding: 0,
  width: "100%",
  minHeight: "100vh",
  overflowX: "hidden",
  background:
    "radial-gradient(circle at 0% 0%, #fef3c7 0, #fde68a 35%, #f97316 80%, #f97316 100%)",
};
const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const featureCardsData = [
  {
    title: "Multi‑Compiler",
    desc: "One browser‑based IDE that runs C, C++, Java, Python and more in separate tabs, with instant output and saved snippets for later revision.",
    route: "compiler",
  },
  {
    title: "MCQ Generator",
    desc: "Paste your notes or textbook content and auto‑generate chapter‑wise MCQs with options and answers, perfect for quick self‑tests and quizzes.",
    route: "mcq",
  },
  {
    title: "Flashcards",
    desc: "Create and shuffle flashcards for formulas, definitions and diagrams so you can revise concepts in spaced, bite‑sized sessions.",
    route: "flashcard",
  },
  {
    title: "Study Material (Boards)",
    desc: "Board‑oriented explanations similar to quickref / GeeksforGeeks but focused only on classes 10–12, with topic lists, key points and examples.",
    route: "study",
  },
  {
    title: "Notes Section",
    desc: "Organise your personal notes subject‑wise, pin important questions, add tags like ‘revision’ or ‘doubt’, and access them from any device.",
    route: "notepad",
  },
  {
    title: "Upload Short & Long Videos",
    desc: "Upload short concept clips and full‑length lectures, group them into playlists per subject, and watch at variable speed with timestamps.",
    route: "videos",
  },
  {
    title: "Educational Videos",
    desc: "Browse curated educational videos from YouTube - NCERT, CBSE, ICSE aligned content across Physics, Chemistry, Mathematics, Biology, and more.",
    route: "youtube-videos",
  },
  {
    title: "Built‑in Calculator",
    desc: "Use a clean, exam‑style scientific calculator for quick arithmetic, trigonometry and statistics without leaving the StudySphere workspace.",
    route: "calculator",
  },
];

const Card = ({ title, desc, gradient }) => {
  const base = {
    borderRadius: 20,
    padding: 14,
    position: "relative",
    overflow: "hidden",
    background: "rgba(15,23,42,0.02)",
    boxShadow: "0 10px 30px rgba(15,23,42,0.18)",
    transition:
      "transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",
    boxSizing: "border-box",
  };

  const overlay = {
    position: "absolute",
    inset: 0,
    background: gradient,
    opacity: 0.18,
    transition: "opacity 0.25s ease",
  };

  const dot = {
    width: 18,
    height: 18,
    borderRadius: "999px",
    background: `radial-gradient(circle at 30% 30%, #fefce8, ${colors.orange})`,
    boxShadow: "0 0 0 4px rgba(248,250,252,0.85)",
    marginBottom: 8,
  };

  const titleStyle = {
    fontWeight: 700,
    marginBottom: 4,
    color: colors.dark,
  };

  const descStyle = {
    color: colors.grayText,
  };

  const onEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 26px 60px rgba(15,23,42,0.35)";
    const overlayDiv = e.currentTarget.querySelector(".overlay");
    if (overlayDiv) overlayDiv.style.opacity = 0.35;
  };

  const onLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 10px 30px rgba(15,23,42,0.18)";
    const overlayDiv = e.currentTarget.querySelector(".overlay");
    if (overlayDiv) overlayDiv.style.opacity = 0.18;
  };

  return (
    <div style={base} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <div className="overlay" style={overlay} />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "flex-start",
          gap: 10,
        }}
      >
        <div style={dot} />
        <div>
          <div style={titleStyle}>{title}</div>
          <div style={descStyle}>{desc}</div>
        </div>
      </div>
    </div>
  );
};

// Pass route when rendering cards

const Home = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // null if logged out, user object if logged in
    });

    return () => unsubscribe(); // cleanup listener
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/"); // optional: redirect to login page
    } catch (err) {
      console.error("Error logging out:", err);
    }
  };

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;

  const heroGridStyle = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "minmax(0,1.1fr) minmax(0,1fr)",
    gap: isMobile ? 20 : 28,
    alignItems: "center",
  };

  const smartToolsGrid = {
    display: "grid",
    gridTemplateColumns: isMobile
      ? "1fr"
      : isTablet
        ? "repeat(2,minmax(0,1fr))"
        : "repeat(3,minmax(0,1fr))",
    gap: 18,
    fontSize: 12,
  };

  const pageStyle = { ...basePage };

  const container = {
    maxWidth: 1180,
    margin: "0 auto",
    padding: isMobile ? "0 12px" : "0 24px",
    boxSizing: "border-box",
  };

  const mainWrapper = {
    maxWidth: 1180,
    margin: "24px auto 40px",
    padding: isMobile ? "0 12px 32px" : "0 24px 60px",
    boxSizing: "border-box",
  };

  return (
    <div style={pageStyle}>
      {/* HEADER */}
      <header style={{ ...container, paddingTop: isMobile ? 12 : 14 }}>
        <div
          style={{
            backgroundColor: "rgba(17,24,39,0.96)",
            color: "white",
            borderRadius: 999,
            padding: isMobile ? "8px 12px" : "8px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            flexWrap: "wrap",
            boxShadow: "0 18px 50px rgba(15,23,42,0.55)",
          }}
        >
          {/* brand */}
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
              <div style={{ fontSize: 11, color: "#9ca3af" }}>
                Learn • Practice • Revise
              </div>
            </div>
          </div>

          {/* nav + login */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              style={{
                border: "none",
                background: "transparent",
                color: "#e5e7eb",
                cursor: "pointer",
                padding: "4px 0",
                textTransform: "uppercase",
                letterSpacing: 0.3,
                fontSize: 13,
              }}
            >
              Home
            </button>

            {user ? (
              <button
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
                onClick={handleLogout}
              >
                Logout
              </button>
            ) : (
              <button
                style={{
                  border: "none",
                  borderRadius: 999,
                  padding: "8px 16px",
                  background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                  color: colors.dark,
                  fontWeight: 700,
                  fontSize: 13,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
                onClick={() => navigate("/login")}
              >
                Login / Sign up
              </button>
            )}

          </div>
        </div>
      </header>

      {/* MAIN */}
      <main style={mainWrapper}>
        {/* HERO */}
        <section style={heroGridStyle}>
          {/* left */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "4px 10px",
                borderRadius: 999,
                border: "1px solid rgba(254,243,199,0.8)",
                background: "rgba(17,24,39,0.75)",
                color: "#fef3c7",
                fontSize: 11,
                marginBottom: 10,
              }}
            >
              5+ Smart tools — Free for students
            </div>

            <h1
              style={{
                fontSize: isMobile ? 26 : 34,
                lineHeight: 1.15,
                fontWeight: 800,
                color: "white",
                margin: 0,
                textShadow: "0 16px 40px rgba(15,23,42,0.55)",
              }}
            >
              One{" "}
              <span style={{ color: colors.yellow }}>Education Studio</span> for
              boards, compilers &amp; smart practice.
            </h1>

            <p
              style={{
                fontSize: 14,
                color: "#fef9c3",
                maxWidth: 480,
                marginTop: 10,
                marginBottom: 18,
              }}
            >
              StudySphere brings your compiler, videos, MCQ tests, flashcards
              and notes together in one clean dashboard so you can focus on
              learning instead of switching between tabs.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                marginBottom: 12,
                flexWrap: "wrap",
              }}
            >
              <button
                style={{
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 20px",
                  background: "white",
                  color: colors.dark,
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                  boxShadow: "0 14px 35px rgba(0,0,0,0.4)",
                }}
              >
                Explore demo workspace
              </button>
              <button
                style={{
                  borderRadius: 999,
                  border: "1px solid rgba(254,243,199,0.9)",
                  padding: "9px 18px",
                  background: "transparent",
                  color: "white",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Watch how it works
              </button>
            </div>

            <div
              style={{
                display: "flex",
                gap: 20,
                fontSize: 11,
                color: "#fefce8",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>Upload videos</div>
                <div>Short &amp; long lectures by subject</div>
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>Boards only</div>
                <div>Content designed for 10th–12th</div>
              </div>
            </div>
          </div>

          {/* right cards */}
          <div
            style={{
              position: "relative",
              height: isMobile ? 220 : 260,
              maxWidth: "100%",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "55%",
                maxWidth: 190,
                minWidth: 150,
                height: 120,
                borderRadius: 18,
                backgroundColor: "white",
                top: 0,
                left: 0,
                boxShadow: "0 18px 50px rgba(15,23,42,0.5)",
                padding: 12,
                boxSizing: "border-box",
                transform: "rotate(-6deg)",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  marginBottom: 4,
                  color: colors.dark,
                }}
              >
                Video library
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: colors.grayText,
                  marginBottom: 6,
                }}
              >
                Short &amp; long topic‑wise lectures.
              </div>
              <div
                style={{
                  borderRadius: 10,
                  background:
                    "linear-gradient(135deg,#fee2e2,#fed7aa,#fef9c3)",
                  height: 60,
                }}
              />
            </div>

            <div
              style={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                top: 26,
                width: "70%",
                maxWidth: 260,
                minWidth: 200,
                height: 170,
                borderRadius: 18,
                backgroundColor: "white",
                boxShadow: "0 24px 70px rgba(15,23,42,0.75)",
                padding: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: colors.dark,
                  }}
                >
                  Study toolkit
                </span>
                <span
                  style={{
                    fontSize: 10,
                    padding: "3px 8px",
                    borderRadius: 999,
                    background: "rgba(248,250,252,1)",
                    color: colors.orange,
                    fontWeight: 600,
                  }}
                >
                  boards 10–12
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2,minmax(0,1fr))",
                  gap: 8,
                  fontSize: 11,
                }}
              >
                {[
                  "Multi‑language compiler",
                  "MCQ generator",
                  "Flashcards",
                  "Notes + calculator",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      borderRadius: 10,
                      padding: "6px 8px",
                      background: "rgba(249,250,251,1)",
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "999px",
                        background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
                        marginBottom: 4,
                      }}
                    />
                    <div style={{ color: "#111827" }}>{item}</div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                width: "55%",
                maxWidth: 190,
                minWidth: 150,
                height: 120,
                borderRadius: 18,
                backgroundColor: "white",
                bottom: 0,
                right: 0,
                boxShadow: "0 18px 50px rgba(15,23,42,0.5)",
                padding: 12,
                boxSizing: "border-box",
                transform: "rotate(5deg)",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  marginBottom: 4,
                  color: colors.dark,
                }}
              >
                Quick practice
              </div>
              <ul
                style={{
                  paddingLeft: 16,
                  margin: 0,
                  fontSize: 10,
                  color: colors.grayText,
                }}
              >
                <li>Instant compiler output</li>
                <li>Auto‑generated MCQ sets</li>
                <li>Flashcard revision mode</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SMART TOOLS */}
        <section
          style={{
            marginTop: 36,
            background:
              "linear-gradient(135deg,rgba(255,255,255,0.9),rgba(248,250,252,0.95))",
            borderRadius: 24,
            boxShadow: "0 20px 60px rgba(15,23,42,0.55)",
            padding: isMobile ? 16 : 20,
            backdropFilter: "blur(18px)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "center",
              gap: 12,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  color: "#9ca3af",
                  marginBottom: 2,
                }}
              >
                Smart tools
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 700,
                  color: colors.dark,
                }}
              >
                Everything you need on one dashboard.
              </h2>
            </div>
            <button
              style={{
                borderRadius: 999,
                border: "1px solid rgba(148,163,184,0.8)",
                background: "white",
                padding: "7px 14px",
                fontSize: 11,
                cursor: "pointer",
                color: colors.grayText,
                whiteSpace: "nowrap",
              }}
            >
              View full feature list
            </button>
          </div>

          <div style={smartToolsGrid}>
            {featureCardsData.map((card, idx) => {
              const gradient =
                idx % 3 === 0
                  ? "linear-gradient(135deg,#fef9c3,#fed7aa,#f97316)"
                  : idx % 3 === 1
                    ? "linear-gradient(135deg,#e0f2fe,#fee2e2,#fed7aa)"
                    : "linear-gradient(135deg,#fef3c7,#fde68a,#f97316)";

              return (
                <div
                  key={card.title}
                  onClick={() => navigate(`/${card.route}`)}
                  style={{ cursor: "pointer" }}
                >
                  <Card title={card.title} desc={card.desc} gradient={gradient} />
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* RUNNING WORD MARQUEE */}
      <div
        style={{
          overflow: "hidden",
          backgroundColor: "rgba(17,24,39,0.97)",
          borderTop: "1px solid rgba(15,23,42,0.8)",
          borderBottom: "1px solid rgba(15,23,42,0.8)",
        }}
      >
        <div
          className="studysphere-marquee"
          style={{
            whiteSpace: "nowrap",
            display: "inline-block",
            padding: "8px 0",
            fontSize: 12,
            color: "#e5e7eb",
          }}
        >
          {[
            "Multi‑Compiler",
            "MCQ Generator",
            "Flashcards",
            "Boards 10–12 Study Material",
            "Notes Section",
            "Upload Short & Long Videos",
            "Built‑in Calculator",
            "Smart Dashboard",
          ]
            .concat([
              "Multi‑Compiler",
              "MCQ Generator",
              "Flashcards",
              "Boards 10–12 Study Material",
              "Notes Section",
              "Upload Short & Long Videos",
              "Built‑in Calculator",
              "Smart Dashboard",
            ])
            .map((word, idx) => (
              <span
                key={idx}
                style={{
                  marginRight: 32,
                  textTransform: "uppercase",
                  letterSpacing: 1.5,
                  color: idx % 2 === 0 ? "#fef9c3" : "#f97316",
                  fontWeight: 600,
                }}
              >
                {word}
              </span>
            ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          backgroundColor: "#020617",
          color: "#e5e7eb",
          marginTop: 0,
          paddingTop: 32,
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0 24px 24px",
            boxSizing: "border-box",
            display: "grid",
            gridTemplateColumns: "repeat(4,minmax(0,1fr))",
            gap: 32,
            fontSize: 12,
          }}
        >
          {/* column 1 */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle at 30% 30%,#facc15,#f97316)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#111827",
                  fontWeight: 800,
                }}
              >
                ss
              </div>
              <div style={{ fontWeight: 700 }}>StudySphere</div>
            </div>
            <p style={{ margin: 0, color: "#9ca3af", lineHeight: 1.5 }}>
              A focused learning space for classes 10–12: videos, compilers and
              practice tools crafted to match your board syllabus.
            </p>
          </div>

          {/* column 2 */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              Company
            </h4>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                color: "#9ca3af",
                lineHeight: 1.7,
              }}
            >
              <li>About StudySphere</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
            </ul>
          </div>

          {/* column 3 */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              Explore
            </h4>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                color: "#9ca3af",
                lineHeight: 1.7,
              }}
            >
              <li>Board‑wise study plans</li>
              <li>Practice sets</li>
              <li>Live classes</li>
              <li>Revision roadmaps</li>
            </ul>
          </div>

          {/* column 4 */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              Tools
            </h4>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                color: "#9ca3af",
                lineHeight: 1.7,
              }}
            >
              <li>Multi‑language compiler</li>
              <li>MCQ &amp; quiz engine</li>
              <li>Flashcards &amp; notes</li>
              <li>Video uploader</li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #111827",
            marginTop: 16,
            padding: "10px 24px 14px",
            textAlign: "center",
            fontSize: 11,
            color: "#6b7280",
          }}
        >
          © {new Date().getFullYear()} StudySphere. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
export default Home;
