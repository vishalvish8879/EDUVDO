import React, { useState } from "react";
import PageLayout from "../components/PageLayout";
import { ncertData } from "../data/ncertData";
import { stateBoardData } from "../data/stateBoardData";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
  lightBg: "#f5f3ff",
};

const SubjectCard = ({ subject, link }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      style={{
        textDecoration: "none",
        display: "block",
      }}
    >
      <div
        style={{
          padding: "16px 20px",
          borderRadius: 12,
          background: isHovered
            ? `linear-gradient(135deg, ${colors.orange}15, ${colors.yellow}15)`
            : "rgba(255,255,255,0.05)",
          border: `2px solid ${isHovered ? colors.orange : "rgba(249,115,22,0.2)"}`,
          cursor: "pointer",
          transition: "all 0.3s ease",
          transform: isHovered ? "translateX(8px)" : "translateX(0)",
          boxShadow: isHovered
            ? `0 8px 20px rgba(249,115,22,0.2)`
            : "none",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          style={{
            color: "white",
            fontSize: 15,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 18 }}>📖</span>
          {subject}
          <span
            style={{
              marginLeft: "auto",
              opacity: isHovered ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          >
            →
          </span>
        </div>
      </div>
    </a>
  );
};

const ClassSection = ({ classNumber, subjects, boardName }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const totalSubjects = Object.keys(subjects).length;

  return (
    <div
      style={{
        marginBottom: 28,
        borderRadius: 16,
        overflow: "hidden",
        background: colors.dark,
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
      }}
    >
      {/* Header */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          padding: "20px 24px",
          background: `linear-gradient(135deg, ${colors.orange}20, ${colors.yellow}20)`,
          borderLeft: `5px solid ${colors.orange}`,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.3s ease",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 12,
              color: colors.grayText,
              textTransform: "uppercase",
              letterSpacing: 0.5,
              marginBottom: 6,
              fontWeight: 700,
            }}
          >
            {boardName}
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Class {classNumber}
          </div>
          <div
            style={{
              fontSize: 12,
              color: colors.grayText,
              marginTop: 4,
            }}
          >
            {totalSubjects} Subject{totalSubjects !== 1 ? "s" : ""}
          </div>
        </div>
        <div
          style={{
            fontSize: 28,
            transition: "transform 0.3s ease",
            transform: isExpanded ? "rotate(0deg)" : "rotate(-90deg)",
          }}
        >
          ▼
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div
          style={{
            padding: "24px",
            display: "grid",
            gridTemplateColumns:
              window.innerWidth < 640
                ? "1fr"
                : window.innerWidth < 1024
                  ? "repeat(2, 1fr)"
                  : "repeat(2, 1fr)",
            gap: 12,
          }}
        >
          {Object.entries(subjects).map(([subject, link]) => (
            <SubjectCard key={subject} subject={subject} link={link} />
          ))}
        </div>
      )}
    </div>
  );
};

const BoardSection = ({ title, data }) => {
  const classNumbers = Object.keys(data).sort((a, b) => a - b);

  return (
    <div style={{ marginBottom: 40 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            width: 6,
            height: 40,
            borderRadius: 3,
            background: `linear-gradient(135deg, ${colors.orange}, ${colors.yellow})`,
          }}
        />
        <div>
          <div
            style={{
              fontSize: 12,
              color: colors.grayText,
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 4,
              fontWeight: 700,
            }}
          >
            Study Material
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: "white",
            }}
          >
            {title}
          </div>
        </div>
      </div>

      <div>
        {classNumbers.map((cls) => (
          <ClassSection
            key={cls}
            classNumber={cls}
            subjects={data[cls]}
            boardName={title}
          />
        ))}
      </div>
    </div>
  );
};

export default function TopicsByBoard() {
  const pageStyle = {
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    background: `radial-gradient(circle at 0% 0%, #fef3c7 0, #fde68a 35%, #f97316 80%, #f97316 100%)`,
    minHeight: "100vh",
    margin: 0,
    padding: 0,
    width: "100%",
  };

  const containerStyle = {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "40px 24px",
    boxSizing: "border-box",
  };

  return (
    <PageLayout>
      <div style={pageStyle}>
        <div style={containerStyle}>
          {/* Header */}
          <div
            style={{
              textAlign: "center",
              marginBottom: 48,
            }}
          >
            <div
              style={{
                fontSize: 40,
                fontWeight: 800,
                color: colors.orange,
                marginBottom: 12,
              }}
            >
              Study Materials & Curricular
            </div>
            <div
              style={{
                fontSize: 16,
                color: colors.grayText,
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              Access comprehensive study materials from NCERT and State Boards for Classes 9-12. Choose your class and subject to explore detailed content.
            </div>
          </div>

          {/* NCERT Section */}
          <BoardSection title="NCERT" data={ncertData} />

          {/* State Board Section */}
          {Object.keys(stateBoardData).length > 0 && (
            <>
              {Object.entries(stateBoardData).map(([board, data]) => (
                <BoardSection key={board} title={board} data={data} />
              ))}
            </>
          )}

          {/* Footer Info */}
          <div
            style={{
              marginTop: 60,
              padding: 24,
              background: colors.dark,
              borderRadius: 16,
              border: `1px solid ${colors.orange}20`,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 14, color: colors.grayText }}>
              All study materials are directly linked to official{" "}
              <span style={{ fontWeight: 700, color: "white" }}>NCERT</span> and{" "}
              <span style={{ fontWeight: 700, color: "white" }}>State Board</span>{" "}
              websites. Click on any subject to access the full curriculum.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        * {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
      `}</style>
    </PageLayout>
  );
}

