import React, { useState } from "react";
import PageLayout from "../components/PageLayout";

const colors = {
  orange: "#f97316",
  yellow: "#facc15",
  dark: "#111827",
  grayText: "#4b5563",
};

const MCQ = () => {
  const [topic, setTopic] = useState("");
  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState("mixed");
  const [language, setLanguage] = useState("english");
  const [textContent, setTextContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMCQs, setGeneratedMCQs] = useState([]);

  const handleGenerateMCQs = () => {
    if (!topic && !textContent) {
      alert("Please enter a topic or paste text content");
      return;
    }

    setIsGenerating(true);

    // Simulate MCQ generation
    setTimeout(() => {
      const mockMCQs = [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["Paris", "London", "Berlin", "Madrid"],
          correctAnswer: 0,
        },
        {
          id: 2,
          question: "Which planet is known as the Red Planet?",
          options: ["Venus", "Mars", "Jupiter", "Saturn"],
          correctAnswer: 1,
        },
        {
          id: 3,
          question: "What is the largest ocean on Earth?",
          options: ["Atlantic", "Indian", "Arctic", "Pacific"],
          correctAnswer: 3,
        },
      ];

      setGeneratedMCQs(mockMCQs.slice(0, numQuestions <= 3 ? numQuestions : 3));
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <PageLayout>
      <div style={{ background: colors.dark, borderRadius: 16, padding: 0, overflow: "hidden", minHeight: "calc(100vh - 200px)" }}>
        {/* Header Banner */}
        <div
          style={{
            background: `linear-gradient(135deg, rgba(17,24,39,0.95), rgba(30,41,59,0.95))`,
            borderBottom: `2px solid ${colors.orange}`,
            padding: "40px 32px",
            textAlign: "center",
          }}
        >
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: colors.orange, marginBottom: 8 }}>
            Free AI MCQ Generator From Text
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: "#d1d5db", maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
            Generate high-quality multiple choice questions for exams and quizzes instantly from your study materials
          </p>
        </div>

        {/* Main Content */}
        <div style={{ padding: "32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            {/* Left: Input Form */}
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 20 }}>Generate MCQs</h2>

              {/* Topic Input */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: colors.orange, marginBottom: 8, textTransform: "uppercase" }}>
                  📚 Enter your Topic
                </label>
                <input
                  type="text"
                  placeholder="Enter the subject or topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: 10,
                    border: `1px solid rgba(249,115,22,0.2)`,
                    background: "rgba(255,255,255,0.05)",
                    color: "#fef3c7",
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {/* Number of Questions */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: colors.orange, marginBottom: 8, textTransform: "uppercase" }}>
                  📋 Number of Questions (Max 20)
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(Math.min(20, Math.max(1, parseInt(e.target.value) || 1)))}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: 10,
                    border: `1px solid rgba(249,115,22,0.2)`,
                    background: "rgba(255,255,255,0.05)",
                    color: "#fef3c7",
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {/* Difficulty Level */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: colors.orange, marginBottom: 8, textTransform: "uppercase" }}>
                  📊 Difficulty Level
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: 10,
                    border: `1px solid rgba(249,115,22,0.2)`,
                    background: "rgba(255,255,255,0.05)",
                    color: "#fef3c7",
                    fontSize: 13,
                  }}
                >
                  <option value="easy">Easy</option>
                  <option value="mixed">Mixed (Default)</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              {/* Language */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: colors.orange, marginBottom: 8, textTransform: "uppercase" }}>
                  🌐 Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: 10,
                    border: `1px solid rgba(249,115,22,0.2)`,
                    background: "rgba(255,255,255,0.05)",
                    color: "#fef3c7",
                    fontSize: 13,
                  }}
                >
                  <option value="english">English</option>
                  <option value="hindi">Hindi</option>
                  <option value="spanish">Spanish</option>
                  <option value="french">French</option>
                </select>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerateMCQs}
                disabled={isGenerating}
                style={{
                  width: "100%",
                  padding: "14px 20px",
                  borderRadius: 10,
                  border: "none",
                  background: isGenerating ? "rgba(249,115,22,0.5)" : colors.orange,
                  color: colors.dark,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: isGenerating ? "not-allowed" : "pointer",
                  transition: "all 0.3s",
                  boxShadow: `0 6px 20px rgba(249,115,22,0.4)`,
                }}
                onMouseEnter={(e) => {
                  if (!isGenerating) {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 10px 30px rgba(249,115,22,0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isGenerating) {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 6px 20px rgba(249,115,22,0.4)";
                  }
                }}
              >
                {isGenerating ? "⏳ Generating..." : "✨ Generate MCQs"}
              </button>
            </div>

            {/* Right: Text Content Paste */}
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 20 }}>Or Paste Your Content</h2>

              <textarea
                placeholder="Paste your notes, textbook content, or study material here..."
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                style={{
                  width: "100%",
                  height: "300px",
                  padding: 14,
                  borderRadius: 10,
                  border: `1px solid rgba(249,115,22,0.2)`,
                  background: "rgba(255,255,255,0.05)",
                  color: "#fef3c7",
                  fontSize: 13,
                  fontFamily: '"Fira Code", monospace',
                  boxSizing: "border-box",
                  resize: "vertical",
                }}
              />

              <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: "rgba(249,115,22,0.08)", borderLeft: `3px solid ${colors.orange}` }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: colors.orange, marginBottom: 6 }}>💡 Pro Tips</div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: colors.grayText, lineHeight: 1.6 }}>
                  <li>Paste chapter summaries or lecture notes</li>
                  <li>Include key concepts and definitions</li>
                  <li>MCQs will be generated based on your content</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Generated MCQs Display */}
          {generatedMCQs.length > 0 && (
            <div style={{ marginTop: 40, paddingTop: 32, borderTop: `1px solid rgba(249,115,22,0.15)` }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "white", marginBottom: 20 }}>Generated Questions</h2>

              <div style={{ display: "grid", gap: 16 }}>
                {generatedMCQs.map((mcq) => (
                  <div
                    key={mcq.id}
                    style={{
                      padding: 16,
                      borderRadius: 10,
                      border: `1px solid rgba(249,115,22,0.2)`,
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 700, color: colors.orange, marginBottom: 10 }}>
                      Q{mcq.id}: {mcq.question}
                    </div>

                    <div style={{ display: "grid", gap: 8 }}>
                      {mcq.options.map((option, idx) => (
                        <label
                          key={idx}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "8px 12px",
                            borderRadius: 6,
                            background: "rgba(255,255,255,0.03)",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(249,115,22,0.1)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                        >
                          <input
                            type="radio"
                            name={`mcq-${mcq.id}`}
                            defaultChecked={idx === mcq.correctAnswer}
                            style={{ cursor: "pointer", accentColor: colors.orange }}
                          />
                          <span style={{ fontSize: 12, color: idx === mcq.correctAnswer ? colors.orange : "#d1d5db" }}>
                            {String.fromCharCode(65 + idx)}) {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Download/Export Buttons */}
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button
                  style={{
                    flex: 1,
                    padding: "12px 16px",
                    borderRadius: 8,
                    border: "none",
                    background: colors.orange,
                    color: colors.dark,
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                  onClick={() => alert("Downloading MCQs as PDF...")}
                >
                  📥 Download PDF
                </button>
                <button
                  style={{
                    flex: 1,
                    padding: "12px 16px",
                    borderRadius: 8,
                    border: `1px solid ${colors.orange}`,
                    background: "transparent",
                    color: colors.orange,
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                  onClick={() => alert("Generating shareable link...")}
                >
                  🔗 Share Link
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default MCQ;
