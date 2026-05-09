import React, { useState } from "react";
import PageLayout from "../components/PageLayout";

const Flashcard = () => {
  const [cards, setCards] = useState([]);
  const [fileText, setFileText] = useState("");
  const [flipped, setFlipped] = useState(null);
  const [count, setCount] = useState(5);

  /* -------- FILE UPLOAD -------- */
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith(".txt")) {
      alert("Only .txt files are supported");
      return;
    }

    const text = await file.text();
    setFileText(text);

    alert("File uploaded successfully");
  };

  /* -------- GENERATE FLASHCARDS -------- */
  const generateFlashcards = () => {
    if (!fileText.trim()) {
      alert("Please upload a file first");
      return;
    }

    let sentences = fileText
      .replace(/\n/g, ".")
      .split(".")
      .map((s) => s.trim())
      .filter((s) => s.length > 10);

    if (sentences.length === 0) {
      alert("No valid content found");
      return;
    }

    // mix + limit
    const shuffled = [...sentences].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);

    const generated = selected.map((line) => ({
      q: "Explain:",
      a: line,
    }));

    setCards(generated);
    setFlipped(null);
  };

  return (
    <PageLayout>
      <div
        style={{
          background: "#111827",
          borderRadius: 16,
          padding: 24,
          minHeight: "calc(100vh - 120px)",
          color: "#fef3c7",
        }}
      >
        <h1
          style={{
            color: "#f97316",
            marginBottom: 20,
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          Flashcard Generator
        </h1>

        {/* -------- CONTROLS -------- */}
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <input
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            style={{ color: "#fff" }}
          />

          <input
            type="number"
            min="1"
            max="50"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            placeholder="No of flashcards"
            style={{
              padding: "10px 12px",
              borderRadius: 6,
              border: "none",
              width: 170,
            }}
          />

          <button
            onClick={generateFlashcards}
            style={{
              padding: "10px 18px",
              borderRadius: 6,
              border: "none",
              background: "#f97316",
              color: "#111827",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            ⚡ Generate Flashcards
          </button>
        </div>

        {/* -------- FLASHCARDS GRID -------- */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {cards.map((card, index) => (
            <div
              key={index}
              style={{ perspective: "1000px" }}
              onClick={() =>
                setFlipped(flipped === index ? null : index)
              }
            >
              <div
                style={{
                  position: "relative",
                  height: 160,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.6s",
                  transform:
                    flipped === index
                      ? "rotateY(180deg)"
                      : "rotateY(0deg)",
                }}
              >
                {/* Front */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg,#3b2dbd,#4f46e5)",
                    borderRadius: 12,
                    padding: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backfaceVisibility: "hidden",
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  {card.q}
                </div>

                {/* Back */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg,#4f46e5,#3b2dbd)",
                    borderRadius: 12,
                    padding: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    textAlign: "center",
                    fontSize: 13,
                  }}
                >
                  {card.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default Flashcard;
